import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Timer, Trophy, Zap, AlertCircle, Gauge, Navigation, Coins } from 'lucide-react';
import { Question, NumberSkin, Difficulty } from '../types';
import { generateQuestion } from '../constants';

const SKINS = [
  { id: 'classic', name: 'Classic Blue', style: 'text-white', price: 0 },
  { id: 'neon', name: 'Neon Cyber', style: 'text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]', price: 50 },
  { id: 'gold', name: 'Royal Gold', style: 'text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)] font-serif', price: 150 },
  { id: 'car_shield', name: 'Shield Car', style: 'text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)]', price: 250 },
];

const MAX_SPEED = 320;
const SPEED_STEP = 20;

const TopDownCar = ({ speed, skin }: { speed: number, skin: NumberSkin }) => {
  if (skin.carModel) {
    return (
      <div className="relative w-24 h-32 flex items-center justify-center">
        <div className="text-8xl drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] filter">
          {skin.carModel}
        </div>
        {/* Speed Exhaust Trails */}
        {speed > 100 && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-full flex justify-around pt-2">
            <motion.div 
              animate={{ opacity: [0.4, 0], y: [0, 40], scale: [1, 1.5] }}
              transition={{ repeat: Infinity, duration: 0.2 }}
              className="w-4 h-12 bg-white/10 blur-md rounded-full"
            />
            <motion.div 
              animate={{ opacity: [0.4, 0], y: [0, 40], scale: [1, 1.5] }}
              transition={{ repeat: Infinity, duration: 0.2, delay: 0.1 }}
              className="w-4 h-12 bg-white/10 blur-md rounded-full"
            />
          </div>
        )}
      </div>
    );
  }

  const isGold = skin.id === 'gold';
  const isNeon = skin.id === 'neon';

  return (
    <div className="relative w-24 h-40">
      {/* Shadow */}
      <div className="absolute inset-1 bg-black/40 blur-md rounded-xl translate-y-2" />
      
      {/* Car Body */}
      <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center ${
        isGold ? 'bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-600' : 
        isNeon ? 'bg-zinc-900 border-2 border-cyan-400' : 
        'bg-orange-500'
      }`}>
        {/* Racing Stripes */}
        {!isNeon && (
          <div className="absolute inset-y-0 w-4 bg-white/30 left-1/2 -translate-x-1/2 flex justify-between px-0.5">
            <div className="w-[1px] h-full bg-white/20" />
            <div className="w-[1px] h-full bg-white/20" />
          </div>
        )}

        {/* Roof / Cabin */}
        <div className="w-16 h-20 bg-zinc-900/90 rounded-xl mt-12 border border-white/10 relative">
          <div className="absolute inset-2 bg-zinc-800 rounded-lg shadow-inner" />
          {/* Windows */}
          <div className="absolute top-0 inset-x-0 h-4 bg-white/10 rounded-t-xl" />
        </div>

        {/* Headlights */}
        <div className="absolute top-2 inset-x-2 flex justify-between">
          <div className="w-4 h-2 bg-white/80 rounded-full blur-[2px]" />
          <div className="w-4 h-2 bg-white/80 rounded-full blur-[2px]" />
        </div>

        {/* Tail lights */}
        <div className="absolute bottom-2 inset-x-4 flex justify-between">
          <div className="w-5 h-2 bg-red-600/80 rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
          <div className="w-5 h-2 bg-red-600/80 rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
        </div>
      </div>

      {/* Side Mirrors */}
      <div className="absolute -left-2 top-20 w-3 h-6 bg-inherit rounded-l-lg" />
      <div className="absolute -right-2 top-20 w-3 h-6 bg-inherit rounded-r-lg" />

      {/* Speed Exhaust Trails */}
      {speed > 100 && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-full flex justify-around pt-2">
          <motion.div 
            animate={{ opacity: [0.4, 0], y: [0, 40], scale: [1, 1.5] }}
            transition={{ repeat: Infinity, duration: 0.2 }}
            className="w-4 h-12 bg-white/10 blur-md rounded-full"
          />
          <motion.div 
            animate={{ opacity: [0.4, 0], y: [0, 40], scale: [1, 1.5] }}
            transition={{ repeat: Infinity, duration: 0.2, delay: 0.1 }}
            className="w-4 h-12 bg-white/10 blur-md rounded-full"
          />
        </div>
      )}
    </div>
  );
};

export const CarGame = ({ difficulty, onGameOver, activeSkin: initialSkin }: { difficulty: string, onGameOver: (score: number) => void, activeSkin: NumberSkin }) => {
  const [speed, setSpeed] = useState(40);
  const [distance, setDistance] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [level, setLevel] = useState(1);
  const [usedQuestions, setUsedQuestions] = useState<string[]>([]);
  const [question, setQuestion] = useState<Question>(() => generateQuestion(1, difficulty as Difficulty, []));
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const isGameOverRef = useRef(false);

  const stateRef = useRef({ speed, distance, score, timeLeft });
  useEffect(() => {
    stateRef.current = { speed, distance, score, timeLeft };
  }, [speed, distance, score, timeLeft]);

  // 1. Distance & Speed Decay Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const { speed: s } = stateRef.current;
      
      // Natural Speed decay
      let decay = 0.3; // Base decay
      if (s > 200) decay += 0.4;
      if (s > 280) decay += 0.8;

      if (s > 0) {
        setSpeed(prev => Math.max(0, prev - decay));
        // Distance gain scales with speed (s/3600 converts km/h to km/s)
        const gain = (s / 3600) * 0.8;
        setDistance(prev => prev + gain);
      }
    }, 200);
    return () => clearInterval(timer);
  }, []);

  // 2. Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [question]);

  // 3. Game Over Trigger
  useEffect(() => {
    if (isGameOverRef.current) return;

    // Condition A: Time ran out
    if (timeLeft <= 0) {
      isGameOverRef.current = true;
      onGameOver(Math.floor(distance * 10));
      return;
    }

    // Condition B: Speed reaches 0
    if (speed <= 0) {
      isGameOverRef.current = true;
      onGameOver(Math.floor(distance * 10));
      return;
    }
  }, [timeLeft, speed, distance, onGameOver, level]);

  const handleAnswer = (option: string | number) => {
    if (feedback) return;
    setLevel(prev => prev + 1);
    if (option === question.answer) {
      setFeedback('correct');
      setSpeed(prev => Math.min(MAX_SPEED, prev + SPEED_STEP));
      setTimeLeft(prev => Math.min(15, prev + 2));
    } else {
      setFeedback('wrong');
      setSpeed(prev => Math.max(0, prev - SPEED_STEP));
    }
    const newUsed = [...usedQuestions, question.question];
    if (newUsed.length > 20) newUsed.shift();
    setUsedQuestions(newUsed);
    setTimeout(() => {
      setQuestion(generateQuestion(Math.floor(level / 2) + 1, difficulty as Difficulty, newUsed));
      setFeedback(null);
      setTimeLeft(10);
    }, 600);
  };

  return (
    <div className="relative w-full h-[85vh] min-h-[500px] max-h-[900px] bg-zinc-950 rounded-[2rem] sm:rounded-[4rem] overflow-hidden border-4 sm:border-8 border-zinc-900 shadow-[0_0_100px_rgba(0,0,0,0.8)] font-sans">
      
      {/* BACKGROUND ROADSCAPE - TOP DOWN REDESIGN */}
      <div className="absolute inset-0 bg-zinc-900">
        {/* Green Grass Side Zones */}
        <div className="absolute inset-y-0 left-0 w-8 sm:w-16 bg-lime-500 flex flex-col items-center py-4 gap-20 overflow-hidden">
           {[...Array(6)].map((_, i) => (
             <div key={i} className="w-4 h-4 sm:w-8 sm:h-8 bg-green-700/40 rounded-full blur-sm" />
           ))}
        </div>
        <div className="absolute inset-y-0 right-0 w-8 sm:w-16 bg-lime-500 flex flex-col items-center py-4 gap-20 overflow-hidden">
           {[...Array(6)].map((_, i) => (
             <div key={i} className="w-4 h-4 sm:w-8 sm:h-8 bg-green-700/40 rounded-full blur-sm" />
           ))}
        </div>

        {/* Road Surface */}
        <div className="absolute inset-y-0 left-8 sm:left-16 right-8 sm:right-16 bg-[#2a2a2a] relative overflow-hidden flex justify-center">
           {/* Yellow Edge Lines */}
           <div className="absolute inset-y-0 left-1 sm:left-2 w-1 sm:w-2 bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]" />
           <div className="absolute inset-y-0 right-1 sm:right-2 w-1 sm:w-2 bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]" />

           {/* Lane Markers (3 Lanes = 2 Sets of Dashes) */}
           <div className="w-full h-full flex justify-around px-10 sm:px-20">
             <div className="h-[200%] w-1 sm:w-2 border-l-4 sm:border-l-8 border-dashed border-white/60" 
                  style={{ animation: `roadMoveTopDown ${Math.max(0.1, 1 - (speed / 300))}s linear infinite` }} />
             <div className="h-[200%] w-1 sm:w-2 border-l-4 sm:border-l-8 border-dashed border-white/60"
                  style={{ animation: `roadMoveTopDown ${Math.max(0.1, 1 - (speed / 300))}s linear infinite` }} />
           </div>
        </div>
      </div>

      {/* HUD DASHBOARD - CONSOLIDATED AT TOP */}
      <div className="absolute top-3 sm:top-6 inset-x-3 sm:inset-x-6 z-50 pointer-events-none">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-3 sm:gap-4">
          
          {/* Stats Cluster (Distance, Speed, Coins) */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-3 bg-black/60 backdrop-blur-2xl border border-white/10 p-2 rounded-[1.5rem] sm:rounded-[2rem] pointer-events-auto shadow-2xl w-full sm:w-auto">
            {/* Speed */}
            <div className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl transition-colors ${speed > 250 ? 'bg-red-500/20' : 'bg-white/5'}`}>
              <Gauge className={`w-4 h-4 sm:w-5 sm:h-5 ${speed > 250 ? 'text-red-500 animate-pulse' : 'text-cyan-400'}`} />
              <div className="flex flex-col">
                <span className="text-[6px] sm:text-[8px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">السرعة</span>
                <span className="text-sm sm:text-2xl font-black text-white italic leading-none tabular-nums">
                  {Math.round(speed)} <small className="text-[8px] sm:text-[10px] opacity-30 not-italic">KM/H</small>
                </span>
              </div>
            </div>

            {/* Distance */}
            <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-white/5">
              <Navigation className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              <div className="flex flex-col">
                <span className="text-[6px] sm:text-[8px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">المسافة</span>
                <span className="text-sm sm:text-2xl font-black text-white italic leading-none tabular-nums">
                  {distance.toFixed(1)} <small className="text-[8px] sm:text-[10px] opacity-30 not-italic">KM</small>
                </span>
              </div>
            </div>

            {/* Coins */}
            <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-white/5">
              <div className="w-4 h-4 sm:w-6 sm:h-6 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <Coins className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-yellow-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-[6px] sm:text-[8px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">الرصيد</span>
                <span className="text-sm sm:text-2xl font-black text-yellow-500 italic leading-none tabular-nums">
                  {Math.floor(distance * 10)}
                </span>
              </div>
            </div>
          </div>

          {/* Timer - Floating Right */}
          <motion.div 
            animate={{ 
              scale: timeLeft <= 3 ? [1, 1.1, 1] : 1,
              backgroundColor: timeLeft <= 3 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(0, 0, 0, 0.6)'
            }}
            transition={{ duration: 0.5, repeat: timeLeft <= 3 ? Infinity : 0 }}
            className={`min-w-[100px] sm:min-w-[140px] backdrop-blur-2xl border-2 px-4 sm:px-6 py-2 sm:py-4 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col items-center pointer-events-auto transition-colors ${
              timeLeft <= 3 ? 'border-red-500' : 'border-white/10'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Timer className={`w-3 h-3 sm:w-4 sm:h-4 ${timeLeft <= 3 ? 'text-red-500 animate-pulse' : 'text-yellow-400'}`} />
              <span className="text-[7px] sm:text-[9px] text-white/40 uppercase font-black tracking-widest">الوقت المتبقي</span>
            </div>
            <span className={`text-xl sm:text-4xl font-black italic tabular-nums leading-none ${timeLeft <= 3 ? 'text-red-500' : 'text-white'}`}>
              {timeLeft}s
            </span>
          </motion.div>

        </div>
      </div>

      {/* THE CAR CONTAINER - TOP DOWN */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none mt-10">
        <motion.div 
          animate={{ 
            x: feedback === 'correct' ? [0, -10, 10, 0] : 0,
            y: [0, -2, 0]
          }} 
          transition={{ repeat: Infinity, duration: 0.15 }}
          className="scale-75 sm:scale-100"
        >
          <TopDownCar speed={speed} skin={initialSkin} />
        </motion.div>
      </div>

      {/* MATHEMATICAL CONTROL PANEL */}
      <div className="absolute inset-x-2 sm:inset-x-4 bottom-4 sm:bottom-6 z-50 flex justify-center pointer-events-none">
        <div className={`w-full max-w-sm bg-black/80 backdrop-blur-3xl border-2 rounded-[1.5rem] p-3 sm:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)] pointer-events-auto transition-all duration-700 
          ${feedback === 'correct' ? 'border-green-500/50 bg-green-500/10' : 
            feedback === 'wrong' ? 'border-red-500/50 bg-red-500/10' : 
            'border-white/5'}`}
        >
          <div className="flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div 
                key={question.question}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="text-center w-full"
              >
                <div className="inline-flex items-center gap-2 px-2 py-0.5 sm:px-3 sm:py-1 bg-blue-500/10 rounded-full border border-blue-500/20 mb-1 sm:mb-2">
                  <Zap className="w-2.5 h-2.5 sm:w-3 h-3 text-blue-400" />
                  <span className="text-[7px] sm:text-[9px] text-blue-400 font-black uppercase tracking-[0.2em] italic">مرحلة التحليل</span>
                </div>
                
                <h2 dir="ltr" className={`text-xl sm:text-3xl font-black mb-2 sm:mb-4 text-center tracking-tighter italic leading-none transition-all flex justify-center w-full ${initialSkin.style} drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]`}>
                  {question.question}
                </h2>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {question.options.map((option, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => handleAnswer(option)} 
                      disabled={feedback !== null} 
                      className={`relative py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-black text-lg sm:text-xl transition-all overflow-hidden border border-white/10 shadow-lg group active:scale-95 flex items-center justify-center
                        ${feedback === 'correct' && option === question.answer ? 'bg-green-500 text-black border-white shadow-[0_0_30px_rgba(34,197,94,0.4)]' : 
                          feedback === 'wrong' && option !== question.answer ? 'bg-red-500/20 border-red-500/30 text-white/20' : 
                          'bg-zinc-900/80 hover:border-white/40 hover:bg-zinc-800 text-white'}`}
                    >
                      {option}
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes roadMoveTopDown { 
          from { transform: translateY(-50%); } 
          to { transform: translateY(0); } 
        }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </div>
  );
};
