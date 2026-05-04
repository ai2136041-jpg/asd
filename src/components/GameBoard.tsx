/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { generateQuestion } from '../constants';
import { Difficulty, NumberSkin, Question } from '../types';

interface GameBoardProps {
  onGameOver: (score: number, maxStreak: number) => void;
  activeSkin: NumberSkin;
  difficulty: Difficulty;
}

const TIMER_START = 10;

export function GameBoard({ onGameOver, activeSkin, difficulty }: GameBoardProps) {
  const [usedQuestions, setUsedQuestions] = useState<string[]>([]);
  const [question, setQuestion] = useState<Question>(() => generateQuestion(1, difficulty, []));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_START);
  const [selectedOption, setSelectedOption] = useState<number | string | null>(null);
  const [level, setLevel] = useState(1);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  useEffect(() => {
    if (timeLeft <= 0) {
      onGameOver(score, maxStreak);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, score, onGameOver]);

  const handleOptionClick = (option: number | string) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(option);
    
    if (option === question.answer) {
      // Correct!
      setScore(prev => prev + 10);
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);
      
      setLevel(prev => Math.floor((score + 10) / 50) + 1);
      
      const newUsed = [...usedQuestions, question.question];
      // Keep a buffer of used questions to prevent immediate repeats
      if (newUsed.length > 15) newUsed.shift();
      setUsedQuestions(newUsed);

      setTimeout(() => {
        setQuestion(generateQuestion(level, difficulty, newUsed));
        setSelectedOption(null);
        setTimeLeft(Math.max(5, TIMER_START - Math.floor(level / 2))); // Get harder
      }, 500);
    } else {
      // Wrong!
      setCurrentStreak(0);
      setTimeout(() => {
        onGameOver(score, maxStreak);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* HUD */}
      <div className="flex justify-between items-center px-4">
        <div className="flex flex-col">
          <span className="text-xs text-white/40 uppercase font-black tracking-tighter">النقاط</span>
          <span className="text-3xl font-black">{score}</span>
        </div>
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#ffffff10"
              strokeWidth="6"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke={timeLeft < 4 ? "#ef4444" : "#facc15"}
              strokeWidth="6"
              strokeDasharray={175.9}
              strokeDashoffset={175.9 - (175.9 * timeLeft) / TIMER_START}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <span className={`absolute font-black text-xl ${timeLeft < 4 ? 'text-red-500' : 'text-white'}`}>
            {timeLeft}
          </span>
        </div>
        <div className="text-right">
          <span className="text-xs text-white/40 uppercase font-black tracking-tighter">المستوى</span>
          <span className="text-3xl font-black block leading-none">{level}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 text-center aspect-square flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5" />
        <motion.div
          key={question.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          dir={difficulty === 'LAWS' ? 'rtl' : 'ltr'}
          className={`font-black tracking-tight flex justify-center text-center leading-tight w-full ${activeSkin.style} ${question.question.length > 20 ? 'text-2xl sm:text-3xl' : question.question.length > 10 ? 'text-4xl' : 'text-6xl'}`}
        >
          {question.question}
        </motion.div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-4">
        {question.options.map((option, idx) => (
          <button
            key={`${question.id}-${idx}`}
            onClick={() => handleOptionClick(option)}
            disabled={selectedOption !== null}
            className={`
              flex justify-center items-center py-6 px-2 rounded-[2rem] font-black transition-all duration-150 border-2 text-center leading-tight
              ${String(option).length > 15 ? 'text-sm' : String(option).length > 8 ? 'text-lg' : 'text-2xl'}
              ${selectedOption === null 
                ? 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20 active:scale-95' 
                : selectedOption === option
                  ? option === question.answer
                    ? 'bg-green-500 border-green-400 text-black translate-y-1'
                    : 'bg-red-500 border-red-400 text-white translate-y-1'
                  : option === question.answer && selectedOption !== null
                    ? 'bg-green-500/20 border-green-500 text-green-500'
                    : 'bg-white/5 border-white/5 text-white/20'
              }
            `}
          >
             <span dir={difficulty === 'LAWS' ? 'rtl' : 'ltr'} className={activeSkin.style}>{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
