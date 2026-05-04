/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, Check, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { SHOP_ITEMS } from '../constants';
import { NumberSkin } from '../types';

interface ShopProps {
  coins: number;
  purchasedSkins: string[];
  activeSkins: Record<string, string>;
  onBuy: (skin: NumberSkin) => void;
  onSelect: (skinId: string) => void;
  onBack: () => void;
}

export function Shop({ coins, purchasedSkins, activeSkins, onBuy, onSelect, onBack }: ShopProps) {
  return (
    <div className="flex flex-col gap-8 h-[80vh] bg-zinc-900/60 backdrop-blur-3xl rounded-[3rem] p-10 border border-white/10 relative overflow-hidden">
      {/* Decorative Garage Lights */}
      <div className="absolute top-0 inset-x-0 flex justify-between px-16 pointer-events-none">
        <div className="w-1 h-32 bg-gradient-to-b from-blue-500/20 to-transparent blur-[2px]" />
        <div className="w-1 h-32 bg-gradient-to-b from-blue-500/20 to-transparent blur-[2px]" />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <button 
          onClick={onBack}
          className="w-14 h-14 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="w-6 h-6 text-white/60" />
        </button>
        <div className="text-center">
            <h2 className="text-3xl font-black italic tracking-tighter text-white">متجر التجهيزات</h2>
            <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.3em]">Elite Equipment Lab</p>
        </div>
        <div className="flex items-center gap-3 px-5 py-3 bg-yellow-400/10 rounded-[1.2rem] border border-yellow-400/20 text-yellow-400">
          <span className="font-black text-xl tabular-nums">{coins}</span>
          <div className="w-6 h-6 rounded-lg bg-yellow-400 flex items-center justify-center text-[12px] text-black font-black shadow-[0_0_10px_rgba(234,179,8,0.5)] italic">🪙</div>
        </div>
      </div>

      <div className="bg-white/5 h-[1px] w-full" />

      {/* Items List */}
      <div className="flex-1 overflow-y-auto pr-3 space-y-6 custom-scrollbar z-10">
        {SHOP_ITEMS.map((item) => {
          const isPurchased = purchasedSkins.includes(item.id);
          const currentActiveId = activeSkins[item.targetGame] || (item.targetGame === 'CAR_MATH' ? 'car_default' : item.targetGame === 'VOLCANO' ? 'volcano_default' : item.targetGame === 'CROSSWORD' ? 'crossword_default' : item.targetGame === 'WORD_GUESS' ? 'word_default' : 'default');
          const isActive = currentActiveId === item.id;
          const canAfford = coins >= item.price;

          return (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`
                group relative p-6 rounded-[2.5rem] border transition-all duration-300 overflow-hidden
                ${isActive ? 'bg-white/10 border-white/20' : 'bg-zinc-800/40 border-white/5 hover:border-white/20'}
              `}
            >
              {/* Active Stripe */}
              {isActive && (
                 <div className="absolute top-0 right-0 w-2 h-full bg-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
              )}

              <div className="flex items-center justify-between gap-6">
                {/* Preview Box */}
                <div className="relative w-24 h-24 bg-black/40 rounded-[2rem] flex items-center justify-center text-3xl border border-white/10 group-hover:scale-105 transition-transform overflow-hidden shadow-inner font-black">
                   <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                  <span className={`${item.style} relative z-10 italic`}>{item.preview}</span>
                </div>

                {/* Details Section */}
                <div className="flex-1">
                  <h3 className="font-black text-2xl text-white italic tracking-tight">{item.name}</h3>
                  <p className="text-[11px] text-white/30 uppercase font-black tracking-widest mt-1 mb-3">
                    {item.targetGame === 'CAR_MATH' ? 'سباق السيارات' 
                     : item.targetGame === 'VOLCANO' ? 'لعبة البركان' 
                     : item.targetGame === 'CROSSWORD' ? 'الكلمات المتقاطعة' 
                     : item.targetGame === 'WORD_GUESS' ? 'تخمين الكلمة' 
                     : 'الرياضيات العامة'}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    {!isPurchased && (
                      <div className="flex items-center gap-2 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20 text-yellow-400 text-sm font-black italic">
                        <span>{item.price}</span>
                        <span className="text-xs opacity-60">Gold</span>
                      </div>
                    )}
                    {isPurchased && (
                      <span className="text-green-400 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">
                        <Check className="w-3 h-3" /> تم التجهيز
                      </span>
                    )}
                  </div>
                </div>

                {/* Buy/Select Button */}
                <button
                  onClick={() => isPurchased ? onSelect(item.id) : onBuy(item)}
                  disabled={!isPurchased && !canAfford}
                  className={`
                    relative px-8 py-5 rounded-[2rem] font-black text-lg transition-all active:scale-95
                    ${isActive 
                      ? 'bg-yellow-400 text-black shadow-[0_8px_20px_rgba(234,179,8,0.3)]' 
                      : isPurchased
                        ? 'bg-zinc-700 text-white hover:bg-zinc-600'
                        : canAfford
                          ? 'bg-white text-black hover:bg-yellow-400 hover:scale-105 transition-all'
                          : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'
                    }
                  `}
                >
                  {isActive ? 'مفعل' : isPurchased ? 'تجهيز' : 'شراء'}
                  {!isPurchased && !canAfford && <Lock className="w-4 h-4 opacity-50 ml-2 inline" />}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Background Graphic */}
      <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none" />
    </div>
  );
}
