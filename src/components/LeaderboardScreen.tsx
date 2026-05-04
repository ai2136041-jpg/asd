import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ArrowRight, Medal, Star, Timer, Car, Flame, Brain, Users, User } from 'lucide-react';

interface LeaderboardScreenProps {
  userName?: string;
  userEmail?: string;
  stats: {
    highScore: number;
    hardHighScore: number;
    lawsHighScore: number;
    crosswordHighScore: number;
    wordGuessHighScore: number;
    carHighScore: number;
    volcanoHighScore: number;
    maxStreakRecord: number;
  };
  onBack: () => void;
}

interface ScoreEntry {
  email?: string;
  name?: string;
  score: number;
}

interface GlobalData {
  [category: string]: ScoreEntry[];
}

export function LeaderboardScreen({ userName, userEmail, stats, onBack }: LeaderboardScreenProps) {
  const [view, setView] = useState<'personal' | 'global'>('global');
  const [globalData, setGlobalData] = useState<GlobalData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (view === 'global') {
      fetchGlobalScores();
    }
  }, [view]);

  const fetchGlobalScores = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      setGlobalData(data);
    } catch (e) {
      console.error('Failed to fetch global scores', e);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { 
        id: 'math', 
        name: 'ذكاء الحساب', 
        score: stats.highScore, 
        icon: <Brain className="w-5 h-5" />, 
        color: 'from-blue-500 to-indigo-600',
        subtitle: 'المستوى العادي'
    },
    { 
        id: 'hard', 
        name: 'التحدي الصعب', 
        score: stats.hardHighScore, 
        icon: <Star className="w-5 h-5 text-yellow-400" />, 
        color: 'from-purple-600 to-pink-600',
        subtitle: 'المستوى الصعب'
    },
    { 
        id: 'streak', 
        name: 'طريق الدقة', 
        score: stats.maxStreakRecord, 
        icon: <Trophy className="w-5 h-5 text-red-500" />, 
        color: 'from-red-500 to-red-800',
        subtitle: 'أفضل سلسلة إجابات بدون خطأ'
    },
    { 
        id: 'crossword', 
        name: 'المتقاطعات الرياضية', 
        score: stats.crosswordHighScore, 
        icon: <Trophy className="w-5 h-5 text-purple-500" />, 
        color: 'from-purple-500 to-purple-800',
        subtitle: 'أفضل نتيجة في المتقاطعات'
    },
    { 
        id: 'car', 
        name: 'ملك الطريق', 
        score: stats.carHighScore, 
        icon: <Car className="w-5 h-5 text-white" />, 
        color: 'from-green-500 to-emerald-700',
        subtitle: 'أعلى مستوى في سباق السيارات'
    },
    { 
        id: 'volcano', 
        name: 'الناجي الأسطوري', 
        score: stats.volcanoHighScore, 
        icon: <Flame className="w-5 h-5 text-red-500" />, 
        color: 'from-red-600 to-orange-700',
        subtitle: 'أفضل زمن في البركان'
    },
    { 
        id: 'laws', 
        name: 'عالم القوانين', 
        score: stats.lawsHighScore || 0, 
        icon: <Brain className="w-5 h-5 text-blue-400" />, 
        color: 'from-blue-600 to-cyan-700',
        subtitle: 'أفضل نتيجة في القوانين'
    },
    { 
        id: 'wordguess', 
        name: 'خبير الكلمات', 
        score: stats.wordGuessHighScore, 
        icon: <Brain className="w-5 h-5 text-emerald-400" />, 
        color: 'from-emerald-500 to-teal-800',
        subtitle: 'أفضل نتيجة في خمن الكلمة'
    },
  ];

  return (
    <div className="bg-zinc-900/95 rounded-[2.5rem] border border-white/10 backdrop-blur-2xl p-8 shadow-2xl relative overflow-hidden h-[650px] flex flex-col">
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 blur-[100px] rounded-full -mr-32 -mt-32" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.3)]">
            <Trophy className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">المتصدرون</h2>
            <p className="text-white/40 text-xs">أفضل النتائج المسجلة</p>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      {/* View Switcher */}
      <div className="flex bg-black/40 p-1 rounded-2xl mb-6 relative z-10">
        <button 
          onClick={() => setView('global')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${view === 'global' ? 'bg-yellow-400 text-black shadow-lg' : 'text-white/60 hover:text-white'}`}
        >
          <Users className="w-4 h-4" />
          العالمي
        </button>
        <button 
          onClick={() => setView('personal')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${view === 'personal' ? 'bg-yellow-400 text-black shadow-lg' : 'text-white/60 hover:text-white'}`}
        >
          <User className="w-4 h-4" />
          الشخصي
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar relative z-10">
        {view === 'global' && (
          <div className="bg-yellow-400/10 border border-yellow-400/20 p-3 rounded-xl mb-4">
            <p className="text-[10px] text-yellow-400 text-center font-bold">
              ملاحظة: يتم تسجيل نتائج المستوى الصعب، طريق الدقة، والتحديات الخاصة فقط في اللوحة العالمية.
            </p>
          </div>
        )}

        {view === 'personal' ? (
          categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{cat.name}</h3>
                  <p className="text-[10px] text-white/40">{cat.subtitle}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-2xl font-black text-white">{cat.score}</span>
                <span className="text-[8px] text-yellow-400 font-bold uppercase">رقمك القياسي</span>
              </div>
            </motion.div>
          ))
        ) : (
          categories.filter(c => c.id !== 'math').map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center scale-75`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-white text-xs uppercase tracking-wider">{cat.name}</h3>
              </div>

              <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden max-h-[300px] overflow-y-auto custom-scrollbar">
                {loading ? (
                  <div className="p-8 text-center text-white/40 text-xs animate-pulse">جاري التحميل...</div>
                ) : globalData && globalData[cat.id] && globalData[cat.id].length > 0 ? (
                  globalData[cat.id].slice(0, 10).map((entry, eIdx) => {
                    const isMe = (userName && entry.name === userName) || (userEmail && entry.email === userEmail);
                    return (
                      <div key={eIdx} className={`p-4 flex items-center justify-between ${eIdx !== 0 ? 'border-t border-white/5' : ''} ${isMe ? 'bg-yellow-500/10 border-l-[3px] border-l-yellow-400' : ''}`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 flex items-center justify-center rounded-lg text-[10px] font-black ${
                            eIdx === 0 ? 'bg-yellow-400 text-black' :
                            eIdx === 1 ? 'bg-zinc-300 text-zinc-900' :
                            eIdx === 2 ? 'bg-orange-400 text-zinc-900' :
                            isMe ? 'bg-yellow-400/20 text-yellow-400' :
                            'bg-white/10 text-white'
                          }`}>
                            {eIdx + 1}
                          </span>
                          <span className={`text-xs font-medium truncate max-w-[120px] ${isMe ? 'text-yellow-400 font-bold' : 'text-white/80'}`}>
                            {entry.name || (entry.email ? entry.email.split('@')[0] : 'عضو خفي')} {isMe && '(أنت)'}
                          </span>
                        </div>
                        <span className={`font-black text-lg ${isMe ? 'text-yellow-400' : 'text-white'}`}>{entry.score}</span>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-white/20 text-[10px]">لا توجد نتائج مسجلة بعد</div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
