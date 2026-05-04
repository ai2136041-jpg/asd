import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, NumberSkin, Difficulty } from '../types';
import { generateQuestion } from '../constants';
import { Flame, AlertTriangle } from 'lucide-react';

interface VolcanoGameProps {
  onGameOver: (score: number) => void;
  activeSkin: NumberSkin;
}

export function VolcanoGame({ onGameOver, activeSkin }: VolcanoGameProps) {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [dynamicDifficulty, setDynamicDifficulty] = useState<Difficulty>('EASY');
  const [question, setQuestion] = useState<Question>(() => generateQuestion(1, 'EASY', []));
  const [usedQuestions, setUsedQuestions] = useState<string[]>([]);
  const [lavaHeight, setLavaHeight] = useState(0); 
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isWarning, setIsWarning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const isGameOverRef = useRef(false);

  // Difficulty scaling based on survival time
  useEffect(() => {
    if (elapsedTime > 60) setDynamicDifficulty('HARD');
    else if (elapsedTime > 25) setDynamicDifficulty('MEDIUM');
    else setDynamicDifficulty('EASY');
    
    // Increment level over time
    setLevel(Math.floor(elapsedTime / 10) + 1);

    // Increment score every 5 seconds
    if (elapsedTime > 0 && elapsedTime % 5 === 0) {
      setScore(Math.floor(elapsedTime / 5));
    }
  }, [elapsedTime]);

  // Track time to increase lava speed and count points
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Lava rising effect
  useEffect(() => {
    // Base speed increases with elapsed time
    const baseRise = 1.5;
    const timeFactor = elapsedTime * 0.08;
    const riseRate = baseRise + timeFactor;
    
    const timer = setInterval(() => {
      setLavaHeight(prev => Math.min(100, prev + (riseRate / 10)));
    }, 100);

    return () => clearInterval(timer);
  }, [elapsedTime]);

  // Check for game over or warnings
  useEffect(() => {
    if (isGameOverRef.current) return;

    if (lavaHeight >= 100) {
      isGameOverRef.current = true;
      onGameOver(elapsedTime); 
    }
    setIsWarning(lavaHeight > 70);
  }, [lavaHeight, elapsedTime, onGameOver]);

  const handleAnswer = (option: number) => {
    if (feedback) return;

    if (option === question.answer) {
      setFeedback('correct');
      // Correct answer lowers lava significantly to help survival
      setLavaHeight(prev => Math.max(0, prev - 20));
    } else {
      setFeedback('wrong');
      // Wrong answer makes lava rise significantly
      setLavaHeight(prev => Math.min(100, prev + 15));
    }

    setTimeout(() => {
      const newUsed = [...usedQuestions, question.question];
      if (newUsed.length > 20) newUsed.shift();
      setUsedQuestions(newUsed);
      setQuestion(generateQuestion(level, dynamicDifficulty, newUsed));
      setFeedback(null);
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="flex justify-between items-center px-6 py-4 bg-zinc-900/40 rounded-2xl border border-red-500/20 backdrop-blur-md">
        <div className="text-center">
          <span className="text-[10px] text-red-400/60 uppercase font-black tracking-widest">وقت الصمود</span>
          <span className="text-2xl font-black text-orange-500 block">⏱️ {elapsedTime}s</span>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-red-500 uppercase font-black animate-pulse">اقتراب الحمم</span>
          <div className="w-32 h-2 bg-black rounded-full mt-1 overflow-hidden border border-red-500/30">
            <motion.div 
              className="h-full bg-gradient-to-r from-red-600 to-yellow-400"
              animate={{ width: `${lavaHeight}%` }}
              transition={{ type: "spring", bounce: 0 }}
            />
          </div>
        </div>

        <div className="text-center">
          <span className="text-[10px] text-red-400/60 uppercase font-black tracking-widest">العملات</span>
          <span className="text-2xl font-black text-white block">🪙 {Math.floor(elapsedTime / 5)}</span>
        </div>
      </div>

      {/* Volcano Container - 3D Perspective Look */}
      <div className="relative h-[440px] w-full bg-[#0a0505] rounded-[3.5rem] overflow-hidden shadow-[0_0_100px_rgba(220,38,38,0.25)] border-[1px] border-white/5 perspective-[1000px]">
        {/* 3D Shaft Interior */}
        <div 
          className="absolute inset-0 bg-[#0f0a0a]"
          style={{
            transform: 'rotateX(25deg) scale(1.15)',
            transformOrigin: 'bottom',
            backgroundImage: 'radial-gradient(circle at 50% 100%, #3a0a0a 0%, #0a0505 80%)'
          }}
        >
          {/* Wall Textures/Cracks */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/dark-rock.png")' }} />
          
          {/* Vertical Glowing Seams */}
          <div className="absolute left-1/4 h-full w-1.5 bg-red-600/40 blur-md animate-pulse" />
          <div className="absolute right-1/4 h-full w-1 bg-orange-600/30 blur-sm animate-pulse delay-75" />
        </div>

        {/* Dynamic Heat Haze Overlay */}
        <motion.div 
          animate={{ 
            opacity: isWarning ? [0.2, 0.5, 0.2] : [0.1, 0.2, 0.1],
          }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute inset-0 bg-gradient-to-t from-orange-950/40 via-transparent to-transparent pointer-events-none z-10"
        />

        {/* 3D Lava Body */}
        <motion.div 
          className="absolute bottom-0 left-0 w-full z-20"
          animate={{ height: `${lavaHeight}%` }}
          transition={{ type: "spring", stiffness: 35, damping: 20 }}
        >
          {/* Lava Surface with Perspective */}
          <div className={`absolute top-0 left-0 w-full h-16 bg-gradient-to-t ${activeSkin.lavaGradient ? activeSkin.lavaGradient : 'from-orange-600 to-yellow-400'} border-t-4 border-white/40 blur-[1px] shadow-[0_-15px_40px_rgba(251,191,36,0.7)] z-30`}>
            {/* Surface Bubbles */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 bg-yellow-200/40 rounded-full blur-sm"
                animate={{ 
                  y: [-10, -30], 
                  x: Math.random() * 300 - 150,
                  scale: [0, 1.5, 0],
                  opacity: [0, 0.8, 0] 
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1.5 + Math.random(), 
                  delay: Math.random() * 2 
                }}
                style={{ left: `${Math.random() * 80 + 10}%`, top: '10%' }}
              />
            ))}
          </div>

          {/* Deep Lava Layer */}
          <div className={`w-full h-full bg-gradient-to-t ${activeSkin.lavaGradient ? activeSkin.lavaGradient : 'from-red-950 via-red-800 to-orange-700'}`}>
            {/* Internal Glow Swirls */}
            <motion.div 
              animate={{ x: [-20, 20, -20], opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.2)_0%,_transparent_70%)]" 
            />
          </div>
        </motion.div>

        {/* Warning Screen Flash */}
        <AnimatePresence>
          {isWarning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 0.6 }}
              className="absolute inset-0 bg-red-600/20 mix-blend-overlay z-40 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Survivor Platform with 3D Depth */}
        <div className="absolute left-1/2 bottom-1/4 -translate-x-1/2 z-50">
          <motion.div 
            animate={{ 
              y: [0, -12, 0],
              rotateZ: isWarning ? [-1, 1, -1] : 0
            }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            {/* Steam/Smoke */}
            <div className="absolute -top-16 flex gap-6">
              {[1, 2, 3].map(i => (
                <motion.div 
                  key={i}
                  animate={{ y: [0, -60], opacity: [0, 0.6, 0], scale: [0.5, 2, 3] }} 
                  transition={{ repeat: Infinity, duration: 2 + i, delay: i * 0.4 }} 
                  className="w-1.5 h-1.5 bg-zinc-400/30 blur-[2px] rounded-full" 
                />
              ))}
            </div>

            {/* Platform Shadow on Lava (if possible) or Base Glow */}
            <div className="w-24 h-4 bg-black/70 rounded-full blur-lg mb-2 shadow-[0_0_20px_rgba(0,0,0,1)]" />
            
            {/* Floating Stone Block */}
            <div className="relative">
              {/* Perspective Sides */}
              <div className="absolute -bottom-2 inset-x-2 h-4 bg-zinc-950 rounded-b-[2rem] transform -skew-x-12" />
              
              <div className="bg-gradient-to-b from-zinc-700 to-zinc-900 p-6 rounded-[2.5rem] border-t-2 border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.9)] relative overflow-hidden group">
                <div className="absolute inset-0 bg-orange-500/5 blur-xl group-hover:bg-orange-500/15 transition-colors" />
                {/* Character Icon */}
                <motion.span 
                  animate={{ scale: isWarning ? [1, 1.1, 1] : 1 }}
                  className="text-6xl drop-shadow-2xl relative z-10 block"
                >
                  🌋
                </motion.span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Question Card */}
      <div className={`
        relative bg-zinc-900/90 border-2 rounded-[2.5rem] p-8 backdrop-blur-2xl transition-all duration-500
        ${isWarning ? 'border-red-600 animate-pulse' : 'border-white/5'}
      `}>
        <AnimatePresence mode="wait">
          <motion.div
            key={question.question}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-center"
          >
            <span className="text-[10px] text-red-400 font-black uppercase tracking-[0.4em] block mb-4">حل المسألة لخفض الحمم!</span>
            <h2 dir="ltr" className={`text-6xl font-black mb-10 text-center ${activeSkin.style} text-white`}>{question.question}</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  disabled={feedback !== null}
                  className={`
                    py-6 px-4 rounded-3xl font-black text-2xl transition-all border-b-8 active:border-b-0 active:translate-y-1
                    ${feedback === 'correct' && option === question.answer 
                      ? 'bg-green-500 border-green-700 text-black shadow-lg scale-105' 
                      : feedback === 'wrong' && option !== question.answer
                      ? 'bg-red-500 border-red-700 opacity-50'
                      : 'bg-white/10 border-white/5 hover:bg-white/20 text-white'
                    }
                  `}
                >
                  <span className={activeSkin.style}>{option}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {isWarning && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black animate-bounce shadow-xl">
            <AlertTriangle className="w-3 h-3" />
            انتبه! الحمم تقترب!
          </div>
        )}
      </div>
    </div>
  );
}
