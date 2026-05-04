/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, ShoppingBag, Trophy, Brain, Car, Flame, Grid, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Difficulty, GameMode } from '../types';

interface StartScreenProps {
  onStart: (mode: GameMode) => void;
  onOpenShop: () => void;
  onOpenAchievements: () => void;
  onOpenLeaderboard: () => void;
  coins: number;
  difficulty: Difficulty;
  onDifficultyChange: (d: Difficulty) => void;
}

export function StartScreen({ onStart, onOpenShop, onOpenAchievements, onOpenLeaderboard, coins, difficulty, onDifficultyChange }: StartScreenProps) {
  const [view, setView] = useState<'main' | 'difficulty'>('main');
  const [selectedMode, setSelectedMode] = useState<GameMode>('MATH');

  const difficulties: { id: Difficulty; label: string; color: string; desc: string }[] = [
    { id: 'EASY', label: 'سهل', color: 'bg-green-500', desc: 'جمع وطرح، أرقام بسيطة' },
    { id: 'MEDIUM', label: 'متوسط', color: 'bg-yellow-500', desc: 'جمع وطرح وضرب، أرقام متوسطة' },
    { id: 'HARD', label: 'صعب', color: 'bg-red-500', desc: 'كل العمليات، أرقام كبيرة وتحدي سريع' },
    { id: 'LAWS', label: 'قوانين', color: 'bg-blue-500', desc: 'أسماء القوانين الرياضية والفيزيائية' },
    { id: 'SCIENTISTS', label: 'علماء', color: 'bg-purple-500', desc: 'التعرف على العلماء من صورهم' },
    { id: 'SECONDARY_2', label: 'ثاني ثانوي', color: 'bg-indigo-500', desc: 'أسئلة من منهج الرياضيات 2-2 للمسار العام' },
    { id: 'CAPACITIES', label: 'قدرات', color: 'bg-amber-500', desc: 'أسئلة قدرات من كتاب المعاصر 10' }
  ];

  const filteredDifficulties = difficulties.filter(d => {
    if (selectedMode === 'WORD_GUESS') return d.id === 'LAWS' || d.id === 'SCIENTISTS';
    if (selectedMode === 'MATH') return d.id === 'EASY' || d.id === 'MEDIUM' || d.id === 'HARD' || d.id === 'LAWS';
    return d.id === 'EASY' || d.id === 'MEDIUM' || d.id === 'HARD';
  });

  // Ensure selected difficulty is valid for the mode
  const currentDiffInView = filteredDifficulties.find(d => d.id === difficulty) ? difficulty : filteredDifficulties[0].id;
  const selectedDifficulty = difficulties.find(d => d.id === currentDiffInView);

  if (view === 'difficulty') {
    return (
      <div className="flex flex-col items-center gap-10 py-10 bg-zinc-900/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent" />
        
        <div className="text-center px-8">
          <h2 className="text-4xl font-black mb-2 italic tracking-tighter text-white">
            {selectedMode === 'WORD_GUESS' ? 'اختر نوع التحدي' : 'اختر مستوى التحدي'}
          </h2>
          <p className="text-white/40 text-sm">حدد الصعوبة التي تناسب مهاراتك</p>
        </div>

        <div className="w-full px-10 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDifficulties
              .map((d) => (
              <button
                key={d.id}
                onClick={() => onDifficultyChange(d.id)}
                className={`
                  relative py-6 rounded-3xl font-black text-lg transition-all border-2 overflow-hidden
                  ${currentDiffInView === d.id 
                    ? `${d.color} border-white shadow-[0_0_30px_rgba(255,255,255,0.1)] text-black scale-[1.02]` 
                    : 'bg-zinc-800/50 border-white/5 text-white/40 hover:bg-zinc-700/50 hover:text-white'
                  }
                `}
              >
                {d.label}
                {currentDiffInView === d.id && (
                   <motion.div layoutId="diff-glow" className="absolute inset-0 bg-white/20" />
                )}
              </button>
            ))}
          </div>

          <motion.div 
             key={currentDiffInView}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="bg-white/5 p-6 rounded-3xl border border-white/5 text-center"
          >
            <p className="text-yellow-400 font-bold mb-1 italic">ماذا ينتظرك؟</p>
            <p className="text-white/60 text-sm leading-relaxed">{selectedDifficulty?.desc}</p>
          </motion.div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => {
                onDifficultyChange(currentDiffInView);
                onStart(selectedMode);
              }}
              className="w-full py-5 bg-yellow-400 text-black font-black text-2xl rounded-[2rem] shadow-[0_12px_24px_rgba(234,179,8,0.2)] active:translate-y-1 transition-all flex items-center justify-center gap-4 group"
            >
              <span>انطلق الآن</span>
              <Play className="w-6 h-6 fill-black group-hover:scale-110 transition-transform" />
            </button>
            <button
              onClick={() => setView('main')}
              className="w-full py-4 text-white/20 font-bold hover:text-white transition-colors"
            >
              العودة للقائمة
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8 text-center pt-8 w-full">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-end px-6 z-20 relative">
        <button
          onClick={() => {
            onDifficultyChange('SECONDARY_2');
            onStart('MATH');
          }}
          type="button"
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black rounded-[1.5rem] transition-all active:scale-95 text-sm sm:text-base"
        >
          📚 رياضيات ثاني ثانوي
        </button>
        <button
          onClick={() => {
            onDifficultyChange('CAPACITIES');
            onStart('MATH');
          }}
          type="button"
          className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-black rounded-[1.5rem] transition-all active:scale-95 text-sm sm:text-base"
        >
          🎯 قدرات
        </button>
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative mb-10"
      >
        <div className="absolute -inset-16 bg-blue-500/10 blur-[100px] rounded-full animate-pulse pointer-events-none" />
        <div className="absolute -inset-16 bg-yellow-500/5 blur-[80px] rounded-full delay-1000 animate-pulse pointer-events-none" />
        
        <h1 className="text-7xl font-black leading-[0.9] mb-4 relative italic tracking-tighter">
          أكاديمية<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 drop-shadow-[0_0_30px_rgba(234,179,8,0.3)]">
            العباقرة
          </span>
        </h1>
        
        <div className="flex items-center justify-center gap-3">
           <div className="h-[1px] w-8 bg-white/20" />
           <p className="text-white/40 font-mono tracking-[0.4em] text-[10px] uppercase italic">Next Gen Math League</p>
           <div className="h-[1px] w-8 bg-white/20" />
        </div>
      </motion.div>

      {/* Main Game Selection Menu */}
      <div className="w-full px-6 space-y-5 z-10">
        <div className="flex items-center justify-center gap-2 text-white/20 mb-4 uppercase tracking-[0.3em] font-black text-[10px]">
           <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-ping" />
           اختر نوع التدريب
        </div>

        <div className="grid grid-cols-1 gap-5">
          {/* Game 1: Math Questions */}
          <button
            onClick={() => { setSelectedMode('MATH'); setView('difficulty'); }}
            className="group relative w-full bg-zinc-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 hover:border-yellow-400/40 transition-all active:scale-95 text-right flex items-center gap-6 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 blur-3xl -mr-16 -mt-16 group-hover:bg-yellow-400/10 transition-colors" />
            <div className="w-20 h-20 bg-yellow-400/10 rounded-3xl flex items-center justify-center border border-yellow-400/20 group-hover:scale-110 transition-transform">
              <Brain className="w-10 h-10 text-yellow-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-white italic group-hover:text-yellow-400 transition-colors">تحدى الذكاء</h3>
              <p className="text-sm text-white/40 italic">مسائل حسابية ذكية لاختبار سرعتك</p>
            </div>
          </button>

          {/* Game 2: Car Math */}
          <button
            onClick={() => { setSelectedMode('CAR_MATH'); setView('difficulty'); }}
            className="group relative w-full bg-zinc-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 hover:border-cyan-400/40 transition-all active:scale-95 text-right flex items-center gap-6 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 blur-3xl -mr-16 -mt-16 group-hover:bg-cyan-400/10 transition-colors" />
            <div className="w-20 h-20 bg-cyan-400/10 rounded-3xl flex items-center justify-center border border-cyan-400/20 group-hover:scale-110 transition-transform">
              <Car className="w-10 h-10 text-cyan-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-white italic group-hover:text-cyan-400 transition-colors">سباق الأرقام</h3>
              <p className="text-sm text-white/40 italic">قد سيارتك بسرعة البرق عبر حل المسائل</p>
            </div>
          </button>

          {/* Game 3: Volcano Eruption */}
          <button
            onClick={() => { 
                onDifficultyChange('MEDIUM');
                onStart('VOLCANO');
            }}
            className="group relative w-full bg-zinc-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 hover:border-red-500/40 transition-all active:scale-95 text-right flex items-center gap-6 overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl -mr-16 -mt-16 group-hover:bg-red-500/10 transition-colors" />
            <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center border border-red-500/20 group-hover:scale-110 transition-transform">
              <Flame className="w-10 h-10 text-red-500" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-black text-white italic group-hover:text-red-500 transition-colors">هروب البركان</h3>
                <span className="bg-red-500/20 text-[9px] px-2 py-0.5 rounded-full text-red-400 border border-red-500/30 font-black tracking-widest uppercase">HARD</span>
              </div>
              <p className="text-sm text-white/40 italic">اهرب من الحمم المتدفقة قبل فوات الأوان</p>
            </div>
          </button>

          {/* Game 4: Math Crossword */}
          <button
            onClick={() => { setSelectedMode('CROSSWORD'); setView('difficulty'); }}
            className="group relative w-full bg-zinc-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 hover:border-purple-500/40 transition-all active:scale-95 text-right flex items-center gap-6 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl -mr-16 -mt-16 group-hover:bg-purple-500/10 transition-colors" />
            <div className="w-20 h-20 bg-purple-500/10 rounded-3xl flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition-transform">
              <Grid className="w-10 h-10 text-purple-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-black text-white italic group-hover:text-purple-500 transition-colors">متقاطعات رياضية</h3>
              <p className="text-[11px] sm:text-sm text-white/40 italic">حل المعادلات المتشابكة في شبكة</p>
            </div>
          </button>

          {/* Game 5: Word Guess */}
          <button
            onClick={() => { setSelectedMode('WORD_GUESS'); setView('difficulty'); }}
            className="group relative w-full bg-zinc-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 hover:border-emerald-500/40 transition-all active:scale-95 text-right flex items-center gap-6 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-500/10 transition-colors" />
            <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform">
              <Lightbulb className="w-10 h-10 text-emerald-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-black text-white italic group-hover:text-emerald-500 transition-colors">خمن الكلمة</h3>
              <p className="text-[11px] sm:text-sm text-white/40 italic">تعرف على العلماء والقوانين</p>
            </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full px-6 mt-4">
        <button
          onClick={onOpenShop}
          className="flex items-center justify-center gap-3 py-5 bg-zinc-900 border border-white/5 text-white font-black text-lg rounded-[2.2rem] hover:bg-zinc-800 transition-all active:scale-95"
        >
          <ShoppingBag className="w-5 h-5 text-yellow-400" />
          المتجر
        </button>
        <button
          onClick={onOpenAchievements}
          className="flex items-center justify-center gap-3 py-5 bg-zinc-900 border border-white/5 text-white font-black text-lg rounded-[2.2rem] hover:bg-zinc-800 transition-all active:scale-95"
        >
          <Trophy className="w-5 h-5 text-yellow-400" />
          الأوسمة
        </button>
      </div>

      <div className="w-full px-6 mt-2">
        <button
          onClick={onOpenLeaderboard}
          className="w-full flex items-center justify-center gap-4 py-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 text-yellow-400 font-black text-xl rounded-[2.5rem] border border-yellow-500/20 hover:from-yellow-500/20 hover:to-orange-500/20 transition-all active:scale-95"
        >
          <Trophy className="w-6 h-6" />
          ميدان الأبطال العالمي
        </button>
      </div>

      {/* Footer Info */}
      <div className="mt-10 flex flex-col items-center gap-4 bg-zinc-900/30 px-10 py-4 border border-white/5 rounded-[2.5rem]">
        <div className="flex justify-center w-full">
           <div className="flex flex-col items-center">
             <span className="text-[9px] text-white/20 uppercase font-black tracking-widest">رصيدك الحالي</span>
             <span className="text-2xl font-black text-white italic tabular-nums">🪙 {coins}</span>
           </div>
        </div>
      </div>

      {/* Creator Credit */}
      <div className="mt-auto py-10 flex flex-col items-center gap-1">
        <span className="text-[10px] text-yellow-500/50 uppercase font-black tracking-[0.4em]">المنشئون</span>
        <div className="flex gap-6 text-sm font-black italic text-white/40">
          <span>عبدالله محمود</span>
          <span className="text-yellow-400/30">•</span>
          <span>مؤيد عصام</span>
        </div>
      </div>
    </div>
  );
}
