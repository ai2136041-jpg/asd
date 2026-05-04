/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { GameBoard } from './components/GameBoard';
import { CarGame } from './components/CarGame';
import { VolcanoGame } from './components/VolcanoGame';
import { MathCrossword } from './components/MathCrossword';
import { WordGuessGame } from './components/WordGuessGame';
import { Shop } from './components/Shop';
import { StartScreen } from './components/StartScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { ACHIEVEMENTS, SHOP_ITEMS } from './constants';
import { Achievement, Difficulty, GameMode, GameState, NumberSkin } from './types';
import { AchievementsScreen } from './components/AchievementsScreen';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [gameMode, setGameMode] = useState<GameMode>('MATH');
  const [difficulty, setDifficulty] = useState<Difficulty>('EASY');
  const [score, setScore] = useState(0);
  const [lastGameStreak, setLastGameStreak] = useState(0);
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem('math_quiz_coins');
    return saved ? parseInt(saved) : 0;
  });
  const [purchasedSkins, setPurchasedSkins] = useState<string[]>(() => {
    const saved = localStorage.getItem('math_quiz_purchased');
    return saved ? JSON.parse(saved) : ['default', 'car_default', 'volcano_default', 'crossword_default', 'word_default'];
  });
  const [activeSkins, setActiveSkins] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('math_quiz_active_skins');
    return saved ? JSON.parse(saved) : {
      ALL: 'default',
      CAR_MATH: 'car_default',
      VOLCANO: 'volcano_default',
      CROSSWORD: 'crossword_default',
      WORD_GUESS: 'word_default'
    };
  });
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [hardHighScore, setHardHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_hard_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [lawsHighScore, setLawsHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_laws_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [carHighScore, setCarHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_car_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [volcanoHighScore, setVolcanoHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_volcano_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [crosswordHighScore, setCrosswordHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_crossword_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [wordGuessHighScore, setWordGuessHighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_word_guess_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [secondary2HighScore, setSecondary2HighScore] = useState(() => {
    const saved = localStorage.getItem('math_quiz_secondary2_highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [maxStreakRecord, setMaxStreakRecord] = useState(() => {
    const saved = localStorage.getItem('math_quiz_max_streak');
    return saved ? parseInt(saved) : 0;
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('math_quiz_username') || '';
  });
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('math_quiz_email') || '';
  });
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>(() => {
    const saved = localStorage.getItem('math_quiz_achievements');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('math_quiz_coins', coins.toString());
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('math_quiz_purchased', JSON.stringify(purchasedSkins));
  }, [purchasedSkins]);

  useEffect(() => {
    localStorage.setItem('math_quiz_active_skins', JSON.stringify(activeSkins));
  }, [activeSkins]);

  useEffect(() => {
    localStorage.setItem('math_quiz_highscore', highScore.toString());
  }, [highScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_hard_highscore', hardHighScore.toString());
  }, [hardHighScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_laws_highscore', lawsHighScore.toString());
  }, [lawsHighScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_car_highscore', carHighScore.toString());
  }, [carHighScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_volcano_highscore', volcanoHighScore.toString());
  }, [volcanoHighScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_crossword_highscore', crosswordHighScore.toString());
  }, [crosswordHighScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_word_guess_highscore', wordGuessHighScore.toString());
  }, [wordGuessHighScore]);

  useEffect(() => {
    localStorage.setItem('math_quiz_max_streak', maxStreakRecord.toString());
  }, [maxStreakRecord]);

  useEffect(() => {
    localStorage.setItem('math_quiz_username', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('math_quiz_email', userEmail);
  }, [userEmail]);

  useEffect(() => {
    localStorage.setItem('math_quiz_achievements', JSON.stringify(unlockedAchievements));
  }, [unlockedAchievements]);

  const checkAchievements = (finalScore: number, currentCoins: number, currentSkins: string[], currentDiff: Difficulty, currentStreak: number = 0) => {
    const toUnlock: string[] = [];
    
    ACHIEVEMENTS.forEach(a => {
      if (unlockedAchievements.includes(a.id)) return;

      if (a.id === 'precision_master' || a.id === 'perfect_30') {
        if (currentDiff === 'HARD' && currentStreak >= a.goal) toUnlock.push(a.id);
        return;
      }

      if (a.type === 'score') {
        const isHard = ['hard_mode', 'titan'].includes(a.id);
        const isCrossword = ['crossword_master', 'crossword_god', 'crossword_champion'].includes(a.id);
        const isWordGuess = ['word_guess_expert', 'word_guess_master', 'word_genius'].includes(a.id);
        const isVolcano = ['volcano_survivor', 'lava_lord', 'volcano_legend'].includes(a.id);
        const isCar = ['road_king', 'speed_demon'].includes(a.id);

        if (isHard) {
          if (currentDiff === 'HARD' && finalScore >= a.goal) toUnlock.push(a.id);
        } else if (isVolcano) {
          if (gameMode === 'VOLCANO' && finalScore >= a.goal) toUnlock.push(a.id);
        } else if (isCar) {
          if (gameMode === 'CAR_MATH' && finalScore >= a.goal) toUnlock.push(a.id);
        } else if (isCrossword) {
          if (gameMode === 'CROSSWORD' && finalScore >= a.goal) toUnlock.push(a.id);
        } else if (isWordGuess) {
          if (gameMode === 'WORD_GUESS' && finalScore >= a.goal) toUnlock.push(a.id);
        } else if (!isHard && !isCrossword && !isWordGuess && !isVolcano && !isCar && finalScore >= a.goal) {
          toUnlock.push(a.id);
        }
      } else if (a.type === 'coins' && currentCoins >= a.goal) {
        toUnlock.push(a.id);
      } else if (a.type === 'skins' && currentSkins.length >= a.goal) {
        toUnlock.push(a.id);
      }
    });

    const newlyUnlocked = [...unlockedAchievements, ...toUnlock];
    if (!newlyUnlocked.includes('ibn_alkhwarizmi')) {
      const isAllOthersUnlocked = ACHIEVEMENTS.every(a => a.id === 'ibn_alkhwarizmi' || newlyUnlocked.includes(a.id));
      if (isAllOthersUnlocked) {
        toUnlock.push('ibn_alkhwarizmi');
      }
    }

    if (toUnlock.length > 0) {
      setUnlockedAchievements(prev => [...prev, ...toUnlock]);
    }
  };

  const handleStartGame = (mode: GameMode = 'MATH') => {
    setGameMode(mode);
    setScore(0);
    setGameState('PLAYING');
  };

  const handleGameOver = (finalScore: number, currentStreak: number = 0) => {
    const earnedCoins = Math.floor(finalScore / 2);
    setScore(finalScore);
    setLastGameStreak(currentStreak);
    const newCoins = coins + earnedCoins;
    setCoins(newCoins);
    
    // Update local high scores based on mode
    let category = '';
    if (gameMode === 'MATH') {
      if (difficulty === 'EASY') {
        category = 'math';
        if (finalScore > highScore) setHighScore(finalScore);
      } else if (difficulty === 'HARD') {
        category = 'hard';
        if (finalScore > hardHighScore) setHardHighScore(finalScore);
        if (currentStreak > maxStreakRecord) setMaxStreakRecord(currentStreak);
      } else if (difficulty === 'LAWS') {
        category = 'laws';
        if (finalScore > lawsHighScore) setLawsHighScore(finalScore);
      } else if (difficulty === 'SECONDARY_2') {
        category = 'secondary2';
        if (finalScore > secondary2HighScore) setSecondary2HighScore(finalScore);
      }
    } else if (gameMode === 'CAR_MATH') {
      category = 'car';
      if (finalScore > carHighScore) setCarHighScore(finalScore);
    } else if (gameMode === 'VOLCANO') {
      category = 'volcano';
      if (finalScore > volcanoHighScore) setVolcanoHighScore(finalScore);
    } else if (gameMode === 'CROSSWORD') {
      category = 'crossword';
      if (finalScore > crosswordHighScore) setCrosswordHighScore(finalScore);
    } else if (gameMode === 'WORD_GUESS') {
      category = 'wordguess';
      if (finalScore > wordGuessHighScore) setWordGuessHighScore(finalScore);
    } else if (gameMode === 'SECONDARY_2') {
      category = 'secondary2';
      if (finalScore > secondary2HighScore) setSecondary2HighScore(finalScore);
    }

    setGameState('GAMEOVER');
    checkAchievements(finalScore, newCoins, purchasedSkins, difficulty, currentStreak);

    // If we have a name and email, submit to global leaderboard (Only for Hard/Special modes)
    const isHardMode = category && category !== 'math';
    if (userName && userEmail && isHardMode) {
      submitGlobalScore(category, finalScore);
      // Also submit streak if in Hard Mode
      if (difficulty === 'HARD' && currentStreak > 0) {
        submitGlobalScore('streak', currentStreak);
      }
    } else if (isHardMode && finalScore > 0) {
      setShowNamePrompt(true);
    }
  };

  const submitGlobalScore = async (category: string, targetScore: number, optionalName?: string, optionalEmail?: string) => {
    const nameToUse = optionalName || userName;
    const emailToUse = optionalEmail || userEmail;
    if (!nameToUse || !emailToUse) return;
    try {
      await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, name: nameToUse, email: emailToUse, score: targetScore })
      });
    } catch (e) {
      console.error('Failed to submit global score', e);
    }
  };

  const handleBuySkin = (skin: NumberSkin) => {
    if (coins >= skin.price && !purchasedSkins.includes(skin.id)) {
      const newCoins = coins - skin.price;
      const newSkins = [...purchasedSkins, skin.id];
      setCoins(newCoins);
      setPurchasedSkins(newSkins);
      checkAchievements(score, newCoins, newSkins, difficulty);
    }
  };

  const handleSelectSkin = (skinId: string) => {
    if (purchasedSkins.includes(skinId)) {
      const skin = SHOP_ITEMS.find(s => s.id === skinId);
      if (skin) {
        setActiveSkins(prev => ({...prev, [skin.targetGame]: skinId}));
      }
    }
  };

  const getActiveSkinForGame = (game: 'ALL' | GameMode) => {
    const defaultForGame = game === 'CAR_MATH' ? 'car_default' : game === 'VOLCANO' ? 'volcano_default' : game === 'CROSSWORD' ? 'crossword_default' : game === 'WORD_GUESS' ? 'word_default' : 'default';
    const id = activeSkins[game] || defaultForGame;
    return SHOP_ITEMS.find(s => s.id === id) || SHOP_ITEMS[0];
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-yellow-400 selection:text-black overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Decorative background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'START' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-xl relative z-10"
          >
            <StartScreen 
              onStart={(mode) => handleStartGame(mode)} 
              onOpenShop={() => setGameState('SHOP')} 
              onOpenAchievements={() => setGameState('ACHIEVEMENTS')}
              onOpenLeaderboard={() => setGameState('LEADERBOARD')}
              coins={coins}
              difficulty={difficulty}
              onDifficultyChange={setDifficulty}
            />
          </motion.div>
        )}

        {gameState === 'PLAYING' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`w-full ${gameMode === 'CAR_MATH' ? 'max-w-6xl' : 'max-w-2xl'} relative z-10`}
          >
            {gameMode === 'MATH' ? (
              <GameBoard 
                onGameOver={handleGameOver} 
                activeSkin={getActiveSkinForGame('ALL')}
                difficulty={difficulty}
              />
            ) : gameMode === 'SECONDARY_2' ? (
              <GameBoard 
                onGameOver={handleGameOver} 
                activeSkin={getActiveSkinForGame('ALL')}
                difficulty={difficulty}
              />
            ) : gameMode === 'CAR_MATH' ? (
              <CarGame 
                onGameOver={handleGameOver} 
                activeSkin={getActiveSkinForGame('CAR_MATH')}
                difficulty={difficulty}
              />
            ) : gameMode === 'CROSSWORD' ? (
              <MathCrossword
                onGameOver={handleGameOver}
                difficulty={difficulty}
                activeSkin={getActiveSkinForGame('CROSSWORD')}
              />
            ) : gameMode === 'WORD_GUESS' ? (
              <WordGuessGame
                onGameOver={handleGameOver}
                difficulty={difficulty}
                activeSkin={getActiveSkinForGame('WORD_GUESS')}
              />
            ) : (
              <VolcanoGame 
                onGameOver={handleGameOver} 
                activeSkin={getActiveSkinForGame('VOLCANO')}
              />
            )}
          </motion.div>
        )}

        {gameState === 'GAMEOVER' && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="w-full max-w-md text-center p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl"
          >
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter text-yellow-400">انتهت اللعبة!</h2>
            <div className="text-6xl font-black mb-4 text-white">{score}</div>
            
            {showNamePrompt && (
              <div className="mb-6 p-4 bg-yellow-400/10 rounded-2xl border border-yellow-400/20">
                <p className="text-xs text-yellow-400 mb-2">أدخل اسمك وبريدك للمنافسة عالمياً!</p>
                <div className="flex flex-col gap-2">
                  <input 
                    type="text" 
                    id="nameInput"
                    defaultValue={userName}
                    placeholder="اسم اللاعب"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-yellow-400"
                  />
                  <input 
                    type="email" 
                    id="emailInput"
                    defaultValue={userEmail}
                    placeholder="example@email.com"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-yellow-400"
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        const nameInput = (document.getElementById('nameInput') as HTMLInputElement)?.value.trim();
                        const emailInput = (document.getElementById('emailInput') as HTMLInputElement)?.value.trim();
                        if (nameInput && emailInput && emailInput.includes('@')) {
                          setUserName(nameInput);
                          setUserEmail(emailInput);
                          setShowNamePrompt(false);
                          
                          let category = '';
                          if (gameMode === 'MATH') {
                            if (difficulty === 'HARD') category = 'hard';
                            else if (difficulty === 'LAWS') category = 'laws';
                          } else if (gameMode === 'CAR_MATH') category = 'car';
                          else if (gameMode === 'VOLCANO') category = 'volcano';
                          else if (gameMode === 'CROSSWORD') category = 'crossword';
                          else if (gameMode === 'WORD_GUESS') category = 'wordguess';
                          else if (gameMode === 'SECONDARY_2') category = 'secondary2';
                          
                          if (category && category !== 'math') {
                            submitGlobalScore(category, score, nameInput, emailInput);
                            if (difficulty === 'HARD') {
                              submitGlobalScore('streak', lastGameStreak, nameInput, emailInput);
                            }
                          }
                        }
                      }}
                      className="flex-1 py-2 bg-yellow-400 text-black rounded-xl text-xs font-bold"
                    >
                      مشاركة
                    </button>
                    <button 
                      onClick={() => setShowNamePrompt(false)}
                      className="px-4 py-2 bg-white/10 rounded-xl text-xs"
                    >
                      تخطي
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="text-white/60 mb-8">لقد جمعت {Math.floor(score / 2)} عملة ذهبية</p>
            <div className="flex gap-4 direction-rtl">
              <button 
                onClick={() => handleStartGame(gameMode)}
                className="flex-1 py-4 bg-yellow-400 text-black font-bold rounded-2xl hover:bg-yellow-300 transition-colors shadow-[0_8px_0_#ca8a04] active:translate-y-1 active:shadow-[0_4px_0_#ca8a04]"
              >
                العب مرة أخرى
              </button>
              <button 
                onClick={() => setGameState('START')}
                className="flex-1 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-colors border border-white/10 shadow-[0_8px_0_rgba(255,255,255,0.05)] active:translate-y-1 active:shadow-[0_4px_0_rgba(255,255,255,0.05)]"
              >
                القائمة الرئيسية
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'SHOP' && (
          <motion.div
            key="shop"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="w-full max-w-md"
          >
            <Shop 
              coins={coins}
              purchasedSkins={purchasedSkins}
              activeSkins={activeSkins}
              onBuy={handleBuySkin}
              onSelect={handleSelectSkin}
              onBack={() => setGameState('START')}
            />
          </motion.div>
        )}

        {gameState === 'ACHIEVEMENTS' && (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="w-full max-w-md"
          >
            <AchievementsScreen 
              unlockedIds={unlockedAchievements}
              stats={{
                coins,
                skinsCount: purchasedSkins.length,
                highScore,
                hardHighScore,
                crosswordHighScore,
                wordGuessHighScore,
                carHighScore,
                volcanoHighScore,
                maxStreakRecord
              }}
              onBack={() => setGameState('START')}
            />
          </motion.div>
        )}

        {gameState === 'LEADERBOARD' && (
          <motion.div
            key="leaderboard"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-md"
          >
            <LeaderboardScreen 
              userName={userName}
              userEmail={userEmail}
              stats={{
                highScore,
                hardHighScore,
                lawsHighScore,
                crosswordHighScore,
                wordGuessHighScore,
                carHighScore,
                volcanoHighScore,
                maxStreakRecord
              }}
              onBack={() => setGameState('START')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
