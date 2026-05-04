import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Difficulty, NumberSkin } from '../types';
import { Timer, Trophy, Check, X, RefreshCw, LogOut } from 'lucide-react';

interface MathCrosswordProps {
  onGameOver: (score: number, currentStreak?: number) => void;
  difficulty: Difficulty;
  activeSkin?: NumberSkin;
}

type Operator = '+' | '-' | '*' | '÷' | '^';
const OPS: Operator[] = ['+', '-', '*', '÷', '^'];

function compute(a: number, op: Operator, b: number) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '÷') return a / b;
  if (op === '^') return Math.pow(a, b);
  return 0;
}

interface PuzzleData {
  grid: (string | number)[][];
  hiddenCells: {r: number, c: number, answer: number}[];
}

function buildRandomGrid(ops: Operator[], maxNum: number, numEqs: number) {
  const GRID_SIZE = 15;
  const grid: (string|number)[][] = Array(GRID_SIZE).fill(0).map(() => Array(GRID_SIZE).fill(' '));
  const numberPositions: {r: number, c: number, val: number}[] = [];
  
  let a = Math.floor(Math.random() * maxNum) + 1;
  let b = Math.floor(Math.random() * maxNum) + 1;
  let op = ops[Math.floor(Math.random() * ops.length)];
  if (op === '-') a = b + Math.floor(Math.random() * maxNum) + 1;
  let res = compute(a, op, b);
  
  let r = 7;
  let c = 5;
  grid[r][c] = a; grid[r][c+1] = op; grid[r][c+2] = b; grid[r][c+3] = '='; grid[r][c+4] = res;
  numberPositions.push({r, c, val: a}, {r, c: c+2, val: b}, {r, c: c+4, val: res});
  
  let eqsPlaced = 1;
  let attempts = 0;
  
  while(eqsPlaced < numEqs && attempts < 100) {
     attempts++;
     const pos = numberPositions[Math.floor(Math.random() * numberPositions.length)];
     
     let dirs: ('H'|'V')[] = (['H', 'V'] as ('H'|'V')[]).sort(() => Math.random() - 0.5);
     
     let placed = false;
     for (const dir of dirs) {
        const intersectIdxs = [0, 2, 4].sort(() => Math.random() - 0.5);
        for (const idx of intersectIdxs) {
           const eq = generateEq([{idx, val: pos.val}], ops, maxNum);
           if (!eq) continue;
           
           let canPlace = true;
           let dr = dir === 'V' ? 1 : 0;
           let dc = dir === 'H' ? 1 : 0;
           
           let startR = pos.r - idx * dr;
           let startC = pos.c - idx * dc;
           
           if (startR < 0 || startR + 4 >= GRID_SIZE || startC < 0 || startC + 4 >= GRID_SIZE) {
             continue;
           }
           
           for (let i=0; i<5; i++) {
              if (i === idx) continue;
              
              let currR = startR + i*dr;
              let currC = startC + i*dc;
              
              if (grid[currR][currC] !== ' ') { canPlace = false; break; }
              
              let neighbors = [
                [currR-1, currC], [currR+1, currC], [currR, currC-1], [currR, currC+1]
              ];
              for (const [nr, nc] of neighbors) {
                 if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
                    if (dir === 'H' && nr !== currR && grid[nr][nc] !== ' ') { canPlace = false; break; }
                    if (dir === 'V' && nc !== currC && grid[nr][nc] !== ' ') { canPlace = false; break; }
                 }
              }
              if (!canPlace) break;
           }
           
           if (canPlace) {
              for (let i=0; i<5; i++) {
                 let currR = startR + i*dr;
                 let currC = startC + i*dc;
                 grid[currR][currC] = eq[i] === ' ' ? '\u00A0' : eq[i];
                 if (i === 0 || i === 2 || i === 4) {
                    if (i !== idx && typeof eq[i] === 'number') {
                       numberPositions.push({r: currR, c: currC, val: eq[i] as number});
                    }
                 }
              }
              placed = true;
              eqsPlaced++;
              break;
           }
        }
        if (placed) break;
     }
  }
  
  let minR = GRID_SIZE, maxR = -1, minC = GRID_SIZE, maxC = -1;
  for (let i=0; i<GRID_SIZE; i++) {
     for (let j=0; j<GRID_SIZE; j++) {
        if (grid[i][j] !== ' ') {
           if (i < minR) minR = i;
           if (i > maxR) maxR = i;
           if (j < minC) minC = j;
           if (j > maxC) maxC = j;
        }
     }
  }
  
  const finalGrid = [];
  for (let i=minR; i<=maxR; i++) {
     finalGrid.push(grid[i].slice(minC, maxC + 1));
  }
  
  const finalNumberPositions = numberPositions.map(p => ({
     r: p.r - minR,
     c: p.c - minC,
     val: p.val,
     answer: p.val
  }));
  
  const uniquePositionsMap = new Map();
  for (const pos of finalNumberPositions) {
     uniquePositionsMap.set(`${pos.r},${pos.c}`, pos);
  }
  
  return { grid: finalGrid, numberPositions: Array.from(uniquePositionsMap.values()), eqsPlaced };
}

function generateEq(locks: {idx: number, val: number}[], ops: Operator[], maxNum: number): (number|string)[] | null {
  for (let i=0; i<150; i++) { // Increased iterations since some ops are constrained
    let a: any, op, b: any, res: any;
    op = ops[Math.floor(Math.random() * ops.length)];
    
    // Default equation array
    let eq: (number|string)[] = [];

    if (op === '!') {
      // Format: [a, '!', ' ', '=', res]
      if (locks.length > 0) {
        const lock = locks[0];
        if (lock.idx === 2) continue; // Cannot lock index 2 for !
        if (lock.idx === 0) {
          a = lock.val;
          if (a < 2 || a > 7) continue;
        } else if (lock.idx === 4) {
          res = lock.val;
          let foundA = -1;
          let fact = 1;
          for (let k = 2; k <= 7; k++) {
            fact *= k;
            if (fact === res) { foundA = k; break; }
          }
          if (foundA === -1) continue;
          a = foundA;
        } else continue;
      } else {
        a = Math.floor(Math.random() * 5) + 3; // 3 to 7
      }
      res = 1; for(let j=2; j<=a; j++) res *= j;
      b = ' ';
      eq = [a, '!', b, '=', res];

    } else if (op === '√') {
      // Format: ['√', ' ', a, '=', res]
      if (locks.length > 0) {
        const lock = locks[0];
        if (lock.idx === 0) continue; // Cannot lock index 0 for √
        if (lock.idx === 2) {
          a = lock.val;
          res = Math.sqrt(a);
          if (res % 1 !== 0) continue;
        } else if (lock.idx === 4) {
          res = lock.val;
          if (res < 2 || res > 15) continue;
          a = res * res;
        } else continue;
      } else {
        res = Math.floor(Math.random() * 14) + 2; // 2 to 15
        a = res * res;
      }
      eq = ['√', ' ', a, '=', res];

    } else if (op === '^') {
      if (locks.length > 0) {
        const lock = locks[0];
        if (lock.idx === 0) {
          a = lock.val;
          if (a <= 1) continue;
          b = Math.floor(Math.random() * 3) + 2; // 2 to 4
        } else if (lock.idx === 2) {
          b = lock.val;
          if (b < 2 || b > 4) continue;
          a = Math.floor(Math.random() * 8) + 2; // 2 to 9
        } else if (lock.idx === 4) {
          res = lock.val;
          let found = false;
          for (let ta = 2; ta <= 15; ta++) {
            for (let tb = 2; tb <= 4; tb++) {
              if (Math.pow(ta, tb) === res) { a = ta; b = tb; found = true; break; }
            }
            if (found) break;
          }
          if (!found) continue;
        } else continue;
      } else {
        a = Math.floor(Math.random() * 8) + 2; // 2 to 9
        b = Math.floor(Math.random() * 3) + 2; // 2 to 4
      }
      res = Math.pow(a, b);
      eq = [a, '^', b, '=', res];

    } else if (op === '÷') {
      if (locks.length > 0) {
        const lock = locks[0];
        if (lock.idx === 0) {
          a = lock.val;
          const factors = [];
          for (let k = 1; k <= a; k++) if (a % k === 0) factors.push(k);
          b = factors[Math.floor(Math.random() * factors.length)];
        } else if (lock.idx === 2) {
          b = lock.val;
          res = Math.floor(Math.random() * 12) + 1;
          a = b * res;
        } else if (lock.idx === 4) {
          res = lock.val;
          b = Math.floor(Math.random() * 12) + 1;
          a = b * res;
        } else continue;
      } else {
        b = Math.floor(Math.random() * 12) + 1;
        res = Math.floor(Math.random() * 12) + 1;
        a = b * res;
      }
      if (!res) res = Math.floor(a / b);
      eq = [a, '÷', b, '=', res];

    } else {
      // '+', '-', '*'
      if (locks.length === 0) {
        a = Math.floor(Math.random() * maxNum) + 1;
        b = Math.floor(Math.random() * maxNum) + 1;
        if (op === '-') a = b + Math.floor(Math.random() * maxNum) + 1;
      } else {
        const lock = locks[0];
        if (lock.idx === 0) {
          a = lock.val;
          let validOps = [op];
          if (a <= 1 && op === '-') {
             // force change op
             op = '+';
          }
          if (op === '-') b = Math.floor(Math.random() * (a - 1)) + 1;
          else b = Math.floor(Math.random() * maxNum) + 1;
        } else if (lock.idx === 2) {
          b = lock.val;
          if (op === '-') a = b + Math.floor(Math.random() * maxNum) + 1;
          else a = Math.floor(Math.random() * maxNum) + 1;
        } else if (lock.idx === 4) {
          res = lock.val;
          let found = false;
          for(let j=0; j<20; j++) {
             let tryA = Math.floor(Math.random() * maxNum) + 1;
             let tryB = Math.floor(Math.random() * maxNum) + 1;
             if (op === '-') tryA = tryB + Math.floor(Math.random() * maxNum) + 1;
             if (compute(tryA, op, tryB) === res) {
               a = tryA; b = tryB; found = true; break;
             }
          }
          if (!found) continue;
        } else continue;
      }
      res = compute(a, op, b);
      eq = [a, op, b, '=', res];
    }
    
    if (res > 0 && res % 1 === 0 && res <= 2000) {
       return eq;
    }
  }
  return null;
}

function generatePuzzle(difficulty: Difficulty, level: number = 1): PuzzleData {
  let ops = ['+', '-'] as Operator[];
  if (difficulty === 'MEDIUM') ops = ['+', '-', '*', '÷'];
  if (difficulty === 'HARD') ops = ['+', '-', '*', '÷', '^', '√', '!'];

  let maxNum = 10;
  let numEqs = 2;
  let minEqs = 2;

  if (difficulty === 'EASY') {
    maxNum = 5 + (level * 2);
    numEqs = 2 + Math.floor(level / 3);
    minEqs = 2;
  } else if (difficulty === 'MEDIUM') {
    maxNum = 12 + (level * 3);
    numEqs = 3 + Math.floor(level / 2);
    minEqs = 3;
  } else if (difficulty === 'HARD') {
    maxNum = 20 + (level * 5);
    numEqs = 4 + Math.floor(level / 1.5);
    minEqs = 4;
  }
  
  numEqs = Math.min(numEqs, 7);
  
  for (let attempt = 0; attempt < 50; attempt++) {
     const result = buildRandomGrid(ops, maxNum, numEqs);
     if (result.eqsPlaced >= Math.min(numEqs, minEqs)) {
        let hideRatio = difficulty === 'HARD' ? 0.7 
                      : difficulty === 'MEDIUM' ? 0.5 
                      : 0.35;
        
        let hideCount = Math.floor(result.numberPositions.length * hideRatio) + Math.floor(level / 4);
        hideCount = Math.max(1, Math.min(hideCount, result.numberPositions.length - 1));
        
        const shuffled = [...result.numberPositions].sort(() => Math.random() - 0.5);
        const hiddenCells = shuffled.slice(0, hideCount).map(pos => ({
          r: pos.r,
          c: pos.c,
          answer: pos.answer
        }));
        
        return { grid: result.grid, hiddenCells };
     }
  }
  
  return {
    grid: [
      [5, '+', 3, '=', 8]
    ],
    hiddenCells: [
      {r: 0, c: 0, answer: 5}
    ]
  };
}

const TIMER_START = 60;

export function MathCrossword({ onGameOver, difficulty, activeSkin }: MathCrosswordProps) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_START);
  const [level, setLevel] = useState(1);
  const [puzzle, setPuzzle] = useState<PuzzleData>(() => generatePuzzle(difficulty, 1));
  
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => {
    if (timeLeft <= 0) {
      onGameOver(score);
      return;
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onGameOver, score]);

  const handleCellClick = (r: number, c: number) => {
    const isHidden = puzzle.hiddenCells.find(hc => hc.r === r && hc.c === c);
    if (isHidden) {
      setSelectedCell(`${r},${c}`);
    }
  };

  const handleNumpadClick = (num: string) => {
    if (!selectedCell) return;
    setUserInputs(prev => {
      const current = prev[selectedCell] || '';
      if (num === '-' && current.includes('-')) return prev;
      if (num === '-' && current.length > 0) return { ...prev, [selectedCell]: '-' + current }; // if they type 5 then -, make it -5
      if (current.length < 4) {
        return { ...prev, [selectedCell]: current + num };
      }
      return prev;
    });
  };

  const handleDelete = () => {
    if (!selectedCell) return;
    setUserInputs(prev => {
      const current = prev[selectedCell] || '';
      return { ...prev, [selectedCell]: current.slice(0, -1) };
    });
  };

  const checkSolution = () => {
    let allCorrect = true;
    for (const hc of puzzle.hiddenCells) {
      const key = `${hc.r},${hc.c}`;
      if (userInputs[key] !== hc.answer.toString()) {
        allCorrect = false;
        break;
      }
    }

    if (allCorrect) {
      setFeedback('correct');
      setScore(prev => prev + (difficulty === 'HARD' ? 30 : 20));
      setTimeout(() => {
        setLevel(prev => prev + 1);
        setPuzzle(generatePuzzle(difficulty, level + 1));
        setUserInputs({});
        setSelectedCell(null);
        setFeedback(null);
        setTimeLeft(prev => Math.min(prev + 10, TIMER_START));
      }, 1000);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6">
      <div className="w-full flex justify-between items-center bg-zinc-900/50 p-4 rounded-3xl border border-white/5">
        <div className="flex flex-col gap-2">
           <div className="flex flex-col">
             <span className="text-[10px] text-white/40 uppercase font-black tracking-widest">المستوى</span>
             <span className="text-3xl font-black text-white italic leading-none">{level}</span>
           </div>
           <button
             onClick={() => onGameOver(score)}
             className="px-3 py-1.5 bg-red-500/20 text-red-400 rounded-lg font-bold text-xs flex items-center gap-1.5 hover:bg-red-500/30 transition-colors border border-red-500/20"
           >
             <LogOut className="w-3 h-3" />
             انسحاب
           </button>
        </div>

        <div className={`flex flex-col items-center px-6 py-2 rounded-2xl border-2 transition-colors ${timeLeft <= 10 ? 'bg-red-500/20 border-red-500' : 'bg-zinc-800 border-white/5'}`}>
          <Timer className={`w-5 h-5 mb-1 ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-yellow-400'}`} />
          <span className={`text-2xl font-black italic tabular-nums leading-none ${timeLeft <= 10 ? 'text-red-500' : 'text-white'}`}>
            {timeLeft}s
          </span>
        </div>

        <div className="flex flex-col items-end">
           <span className="text-[10px] text-white/40 uppercase font-black tracking-widest">الرصيد</span>
           <span className="text-3xl font-black text-yellow-400 italic leading-none tabular-nums">{score}</span>
        </div>
      </div>

      <div 
        className={`bg-zinc-900/60 backdrop-blur-xl p-2 sm:p-4 rounded-[2rem] border-4 transition-colors duration-500 shadow-2xl relative overflow-x-auto min-h-[300px] flex items-center justify-center
          ${feedback === 'correct' ? 'border-green-500 bg-green-500/10' : 
            feedback === 'wrong' ? 'border-red-500 bg-red-500/10' : 
            'border-purple-500/30'}`}
      >
        <div 
          className="grid gap-1 sm:gap-1.5" 
          dir="ltr"
          style={{ gridTemplateColumns: `repeat(${puzzle.grid[0]?.length || 5}, minmax(0, 1fr))` }}
        >
          {puzzle.grid.map((row, r) => (
            row.map((cell, c) => {
              const isHidden = puzzle.hiddenCells.find(hc => hc.r === r && hc.c === c);
              const key = `${r},${c}`;
              const isSelected = selectedCell === key;

              let cellClasses = puzzle.grid[0]?.length > 7 
                ? "w-8 h-8 sm:w-10 sm:h-10 text-lg sm:text-lg rounded-lg" 
                : "w-10 h-10 sm:w-12 sm:h-12 text-xl sm:text-2xl rounded-xl";
              
              if (activeSkin && activeSkin.cellStyle) {
                cellClasses += ` ${activeSkin.cellStyle}`;
              } else {
                cellClasses += ` bg-[#b68c5b]`;
              }

              if (cell === ' ') {
                return <div key={key} className={cellClasses} />;
              }

              if (cell === '=' || ['+', '-', '*', '÷', '^', '√', '!', '\u00A0'].includes(cell as string)) {
                return (
                  <div key={key} className={`${cellClasses} flex items-center justify-center font-black ${cell === '\u00A0' ? '' : 'text-white/40 bg-white/5'}`}>
                    {cell === '*' ? '×' : cell}
                  </div>
                );
              }

              return (
                <button
                  key={key}
                  disabled={!isHidden}
                  onClick={() => handleCellClick(r, c)}
                  className={`${cellClasses} flex items-center justify-center font-black border-2 transition-all 
                    ${isHidden 
                      ? isSelected 
                        ? 'border-purple-400 bg-purple-500/20 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] scale-110 z-10' 
                        : userInputs[key] 
                          ? 'border-purple-500/50 bg-purple-500/10 text-white' 
                          : 'border-white/10 bg-black/50 text-transparent hover:border-purple-500/30'
                      : 'border-transparent bg-white/10 text-white cursor-default'}`}
                >
                  {isHidden ? userInputs[key] : cell}
                </button>
              );
            })
          ))}
        </div>
      </div>

      <div className="w-full bg-zinc-900/50 p-4 rounded-3xl border border-white/5 mt-auto">
        <div className="grid grid-cols-3 gap-3 mb-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <button
              key={num}
              onClick={() => handleNumpadClick(num.toString())}
              className="py-3 bg-zinc-800 rounded-xl font-black text-xl hover:bg-zinc-700 active:bg-zinc-600 transition-colors border border-white/5"
            >
              {num}
            </button>
          ))}
          <button
            onClick={() => handleNumpadClick('-')}
            className="py-3 bg-zinc-800 rounded-xl font-black text-xl hover:bg-zinc-700 active:bg-zinc-600 transition-colors border border-white/5"
          >
            -
          </button>
          <button
            onClick={() => handleNumpadClick('0')}
            className="py-3 bg-zinc-800 rounded-xl font-black text-xl hover:bg-zinc-700 active:bg-zinc-600 transition-colors border border-white/5"
          >
            0
          </button>
           <button
            onClick={handleDelete}
             className="py-3 bg-red-500/20 text-red-400 rounded-xl font-black text-xl hover:bg-red-500/30 active:bg-red-500/40 transition-colors border border-red-500/30 flex justify-center items-center"
          >
            مسح
          </button>
        </div>
        
        <button
          onClick={checkSolution}
          className="w-full py-4 bg-purple-500 text-white rounded-xl font-black text-xl hover:bg-purple-600 active:translate-y-1 transition-all shadow-[0_4px_20px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2"
        >
          <Check className="w-6 h-6" />
          تحقق من الإجابة
        </button>
      </div>

    </div>
  );
}
