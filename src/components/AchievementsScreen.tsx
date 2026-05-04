/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, Check } from 'lucide-react';
import { ACHIEVEMENTS } from '../constants';

interface AchievementsScreenProps {
  unlockedIds: string[];
  stats: {
    coins: number;
    skinsCount: number;
    highScore: number;
    hardHighScore: number;
    crosswordHighScore: number;
    wordGuessHighScore: number;
    carHighScore: number;
    volcanoHighScore: number;
    maxStreakRecord: number;
  };
  onBack: () => void;
}

export function AchievementsScreen({ unlockedIds, stats, onBack }: AchievementsScreenProps) {
  return (
    <div className="flex flex-col gap-6 h-[90vh] bg-black/40 backdrop-blur-3xl rounded-[3rem] p-8 border border-white/10 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-black italic">الأوسمة والجوائز</h2>
        <div className="w-12 h-12" /> {/* Spacer */}
      </div>

      <p className="text-white/40 text-[10px] font-black uppercase tracking-widest text-center">أثبت مهاراتك وافتح جميع الأوسمة</p>

      {/* List */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar pb-10">
        {ACHIEVEMENTS.map((a) => {
          const isUnlocked = unlockedIds.includes(a.id);
          
          let currentVal = 0;
          if (a.id === 'precision_master' || a.id === 'perfect_30') currentVal = stats.maxStreakRecord;
          else if (a.id === 'hard_mode' || a.id === 'titan') currentVal = stats.hardHighScore;
          else if (a.id === 'crossword_master' || a.id === 'crossword_god' || a.id === 'crossword_champion') currentVal = stats.crosswordHighScore;
          else if (a.id === 'word_guess_expert' || a.id === 'word_guess_master' || a.id === 'word_genius') currentVal = stats.wordGuessHighScore;
          else if (a.id === 'volcano_survivor' || a.id === 'lava_lord' || a.id === 'volcano_legend') currentVal = stats.volcanoHighScore;
          else if (a.id === 'road_king' || a.id === 'speed_demon') currentVal = stats.carHighScore;
          else if (a.type === 'score') currentVal = stats.highScore;
          else if (a.type === 'coins') currentVal = stats.coins;
          else if (a.type === 'skins') currentVal = stats.skinsCount;

          const progress = Math.min(100, (currentVal / a.goal) * 100);

          const isPrecision = a.id === 'precision_master' || a.id === 'perfect_30';
          const isIbn = a.id === 'ibn_alkhwarizmi';

          return (
            <div 
              key={a.id}
              className={`
                p-4 rounded-3xl border transition-all duration-300
                ${isUnlocked 
                  ? isIbn ? 'bg-purple-500/20 border-purple-500/40 shadow-[0_4px_20px_rgba(168,85,247,0.3)]' 
                    : isPrecision ? 'bg-red-500/20 border-red-500/40 shadow-[0_4px_20px_rgba(239,68,68,0.3)]' 
                    : 'bg-yellow-400/10 border-yellow-400/20 shadow-[0_4px_20px_rgba(250,204,21,0.05)]' 
                  : isIbn ? 'bg-purple-950/20 border-purple-900/30'
                    : isPrecision ? 'bg-red-950/20 border-red-900/30'
                    : 'bg-white/5 border-white/5'
                }
              `}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0
                  ${isUnlocked 
                    ? isIbn ? 'bg-purple-500/30' : isPrecision ? 'bg-red-500/30' : 'bg-yellow-400/20' 
                    : isIbn ? 'bg-purple-900/30 grayscale opacity-70' : isPrecision ? 'bg-red-900/30 grayscale opacity-70' : 'bg-white/5 grayscale opacity-40'}
                `}>
                  {a.icon}
                </div>
                <div className="flex-1">
                  <h3 className={`font-black ${isUnlocked ? (isIbn ? 'text-purple-400' : isPrecision ? 'text-red-500' : 'text-yellow-400') : (isIbn ? 'text-purple-900' : isPrecision ? 'text-red-900' : 'text-white/80')}`}>
                    {a.title}
                  </h3>
                  <p className="text-[10px] text-white/40 leading-tight">
                    {a.description}
                  </p>
                </div>
                {isUnlocked ? (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isIbn ? 'bg-purple-500/20' : isPrecision ? 'bg-red-500/20' : 'bg-yellow-400/20'}`}>
                    <Check className={`w-4 h-4 ${isIbn ? 'text-purple-400' : isPrecision ? 'text-red-500' : 'text-yellow-400'}`} />
                  </div>
                ) : (
                  <div className={`text-[10px] font-black whitespace-nowrap ${isIbn ? 'text-purple-900/80' : isPrecision ? 'text-red-900/40' : 'text-white/20'}`}>
                    {isIbn ? `${unlockedIds.length} / ${ACHIEVEMENTS.length - 1}` : `${currentVal} / ${a.goal}`}
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              {!isUnlocked && (
                <div className={`h-1.5 w-full rounded-full overflow-hidden ${isIbn ? 'bg-purple-900/20' : isPrecision ? 'bg-red-900/10' : 'bg-white/5'}`}>
                  <div 
                    className={`h-full transition-all duration-1000 ${isIbn ? 'bg-purple-900/60' : isPrecision ? 'bg-red-900/40' : 'bg-white/20'}`}
                    style={{ width: `${isIbn ? Math.min(100, (unlockedIds.length / (ACHIEVEMENTS.length - 1)) * 100) : progress}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
