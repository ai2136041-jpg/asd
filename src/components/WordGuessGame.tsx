import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Difficulty, NumberSkin } from '../types';
import { LogOut, Trophy, Timer } from 'lucide-react';

interface WordGuessGameProps {
  onGameOver: (score: number) => void;
  difficulty: Difficulty;
  activeSkin?: NumberSkin;
}

const SCIENTIST_PUZZLES = [
  { answer: "آينشتاين", url: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Albert_Einstein_Head.jpg", title: "صورة عالم" },
  { answer: "نيوتن", url: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Portrait_of_Sir_Isaac_Newton%2C_1689.jpg", title: "صورة عالم" },
  { answer: "تيسلا", url: "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg", title: "صورة عالم" },
  { answer: "كوري", url: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Marie_Curie_c._1920s.jpg", title: "صورة عالمة" },
  { answer: "فيثاغورس", url: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Kapitolinischer_Pythagoras_adjusted.jpg", title: "صورة عالم" },
  { answer: "جاليليو", url: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Galileo.arp.300pix.jpg", title: "صورة عالم" },
  { answer: "الخوارزمي", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Khwarizmi_statue_in_Tehran.jpg/500px-Khwarizmi_statue_in_Tehran.jpg", title: "صورة عالم" },
  { answer: "أرخميدس", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Domenico-Fetti_Archimedes_1620.jpg/430px-Domenico-Fetti_Archimedes_1620.jpg", title: "صورة عالم" }
];

const LAWS_PUZZLES = [
  { answer: "فيثاغورس", text: "a² + b² = c²", title: "معادلة رياضية" },
  { answer: "أوم", text: "V = I × R\nقانون يربط الجهد والتيار والمقاومة", title: "قانون فيزيائي" },
  { answer: "نيوتن", text: "لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه", title: "قانون حركي" },
  { answer: "بويل", text: "P1V1 = P2V2\nالعلاقة بين ضغط الغاز وحجمه", title: "قانون فيزيائي" },
  { answer: "باسكال", text: "الضغط المسلط على سائل محصور ينتقل بتمامه إلى كل أجزائه", title: "مبدأ فيزيائي" },
  { answer: "أرخميدس", text: "قوة الطفو المؤثرة على جسم مغمور في سائل تساوي وزن السائل المزاح", title: "قاعدة فيزيائية" },
  { answer: "كبلر", text: "تدور الكواكب حول الشمس في مدارات إهليجية تقع الشمس في إحدى بؤرتيها", title: "قانون فلكي" },
  { answer: "كولوم", text: "القوة بين شحنتين تتناسب طردياً مع حاصل ضربهما وعكسياً مع مربع المسافة", title: "قانون فيزيائي" }
];

const ARABIC_LETTERS = "اأإآبتثجحخدذرزسشصضطظعغفقكلمنهوي";

export function WordGuessGame({ onGameOver, difficulty, activeSkin }: WordGuessGameProps) {
  const [level, setLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [feedback, setFeedback] = useState<'wrong'|'correct'|null>(null);

  const puzzles = difficulty === 'SCIENTISTS' ? SCIENTIST_PUZZLES : LAWS_PUZZLES;
  const [orderedPuzzles] = useState(() => [...puzzles].sort(() => Math.random() - 0.5));
  
  const currentPuzzle = orderedPuzzles[level % orderedPuzzles.length];
  
  const [pool, setPool] = useState<{id: string, char: string}[]>([]);
  const [selected, setSelected] = useState<({id: string, char: string} | null)[]>([]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onGameOver(score);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onGameOver, score]);

  useEffect(() => {
    const ansChars = currentPuzzle.answer.split('');
    const letters = [...ansChars];
    
    // Fill up to 14 letters
    while (letters.length < 14) {
      letters.push(ARABIC_LETTERS[Math.floor(Math.random() * ARABIC_LETTERS.length)]);
    }
    
    const shuffled = letters.sort(() => Math.random() - 0.5).map((char, i) => ({ id: `${i}`, char }));
    
    setPool(shuffled);
    setSelected(Array(ansChars.length).fill(null));
    setFeedback(null);
  }, [level, currentPuzzle]);

  const handlePoolClick = (p: {id: string, char: string}) => {
    if (feedback !== null) return;
    const firstEmpty = selected.findIndex(s => s === null);
    if (firstEmpty !== -1) {
      const newSelected = [...selected];
      newSelected[firstEmpty] = p;
      setSelected(newSelected);
      
      // Check if full
      if (newSelected.every(s => s !== null)) {
        const word = newSelected.map(s => s!.char).join('');
        if (word === currentPuzzle.answer) {
          setFeedback('correct');
          setTimeout(() => {
            setScore(s => s + 20);
            setLevel(l => l + 1);
            setTimeLeft(45); // Reset time for next question as it's common in word guess game
          }, 1500);
        } else {
          setFeedback('wrong');
          setTimeout(() => setFeedback(null), 800);
        }
      }
    }
  };

  const handleSelectedClick = (index: number) => {
    if (feedback !== 'correct' && selected[index]) {
      const newSelected = [...selected];
      newSelected[index] = null;
      setSelected(newSelected);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6 pb-10">
      <div className="w-full flex justify-between items-center bg-teal-600/20 backdrop-blur-md p-4 rounded-3xl border border-teal-500/30">
        <button 
          onClick={() => onGameOver(score)} 
          className="flex items-center gap-1 text-white hover:text-red-400 transition-colors px-3 py-1.5 rounded-xl bg-black/20"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-bold">انسحاب</span>
        </button>

        <div className={`flex items-center gap-2 px-4 py-2 ${timeLeft <= 10 ? 'bg-red-500/20 text-red-500 border-red-500/50' : 'bg-zinc-800 text-white border-white/10'} rounded-xl border font-mono text-xl font-bold transition-colors`}>
          <Timer className="w-5 h-5" />
          <span>{timeLeft}s</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-[10px] text-teal-300/60 uppercase font-black tracking-widest">المستوى</span>
          <span className="text-2xl font-black text-white italic leading-none">{level + 1}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-yellow-500/20 px-4 py-2 rounded-xl text-yellow-400 font-black border border-yellow-500/30">
          <Trophy className="w-4 h-4" />
          <span>{score}</span>
        </div>
      </div>

      <motion.div 
        key={level}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full bg-teal-900/50 rounded-2xl p-2 border-4 border-teal-500/30 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/20 blur-3xl rounded-full" />
        
        <div className="bg-teal-600 border border-teal-400 text-white text-center font-bold text-lg py-2 rounded-t-xl mb-2 relative z-10">
          {currentPuzzle.title}
        </div>
        <div className="bg-white/5 rounded-b-xl p-4 flex justify-center items-center h-[220px] relative z-10 border border-white/10">
          {difficulty === 'SCIENTISTS' ? (
             <img 
               src={(currentPuzzle as any).url} 
               alt="Scientist" 
               className="max-h-[200px] w-auto object-contain rounded-lg shadow-lg border border-white/10 bg-black/50"
             />
          ) : (
            <div className="text-xl sm:text-2xl text-center text-white font-bold p-6 bg-blue-900/40 rounded-xl w-full h-full flex flex-col justify-center items-center shadow-inner border border-blue-500/20" dir="rtl">
              {(currentPuzzle as any).text.split('\n').map((line: string, i: number) => (
                <span key={i} className={`block ${i === 0 ? 'text-yellow-400 text-3xl font-black mb-4 font-mono' : 'text-blue-100/80 leading-relaxed'}`}>
                  {line}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-2 px-2" dir="rtl">
        {selected.map((slot, i) => (
          <motion.button 
            key={i}
            animate={{ 
              x: feedback === 'wrong' ? [-5, 5, -5, 5, 0] : 0,
              backgroundColor: feedback === 'correct' ? '#10b981' : slot ? (activeSkin?.wordStyle ? 'transparent' : '#fcd34d') : 'rgba(0,0,0,0.3)',
              scale: feedback === 'correct' ? [1, 1.2, 1] : 1
            }}
            transition={{ duration: feedback === 'wrong' ? 0.4 : 0.2 }}
            onClick={() => handleSelectedClick(i)}
            className={`w-10 h-10 sm:w-[50px] sm:h-[50px] text-xl sm:text-2xl font-black rounded-xl border-b-4 flex justify-center items-center transition-shadow shadow-lg
              ${slot 
                ? `border-amber-500 text-amber-900 ${activeSkin?.wordStyle || ''}` 
                : 'border-white/5'}`}
          >
            {slot ? slot.char : ''}
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 max-w-[95%] mx-auto mt-2">
        {pool.map((p) => {
          const isUsed = selected.some(s => s?.id === p.id);
          return (
            <button
              key={p.id}
              disabled={isUsed || feedback === 'correct'}
              onClick={() => handlePoolClick(p)}
              className={`w-10 h-10 sm:w-12 sm:h-12 text-xl font-black rounded-xl shadow-lg transition-all border-b-4 flex justify-center items-center
                ${isUsed 
                  ? 'opacity-0 scale-50 pointer-events-none' 
                  : 'bg-teal-500 border-teal-700 text-white hover:bg-teal-400 active:translate-y-1 active:border-b-0 hover:shadow-[0_0_15px_rgba(20,184,166,0.6)]'}`}
            >
              {p.char}
            </button>
          );
        })}
      </div>
    </div>
  );
}
