"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  level: number;
}

const REWARDS: Record<
  number,
  { name: string; type: string; icon: string; emoji: string }
> = {
  2: {
    name: "Desert Cactus",
    type: "Resilient Plant",
    icon: "cactus",
    emoji: "🌵",
  },
  3: {
    name: "Sunlight Flower",
    type: "Vibrant Bloom",
    icon: "filter_vintage",
    emoji: "🌻",
  },
  4: {
    name: "Crimson Rose",
    type: "Elegant Flora",
    icon: "local_florist",
    emoji: "🌹",
  },
  5: {
    name: "Evergreen Tree",
    type: "Majestic Growth",
    icon: "park",
    emoji: "🌲",
  },
};

const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen,
  onClose,
  level,
}) => {
  const currentReward = REWARDS[level] || {
    name: "Celestial Moon Seed",
    type: "Rare Achievement Item",
    icon: "psychiatry",
    emoji: "💎",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/10 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="modal-glass w-[520px] rounded-[3rem] p-10 relative overflow-hidden flex flex-col items-center text-center"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="golden-confetti size-1 top-[10%] left-[20%] opacity-40 bg-amber-400"></div>
              <div className="golden-confetti size-2 top-[15%] right-[15%] opacity-60 bg-primary"></div>
              <div className="golden-confetti size-1.5 bottom-[20%] left-[30%] opacity-30 bg-blue-400"></div>
              <div className="golden-confetti size-1 bottom-[10%] right-[25%] opacity-50 bg-amber-200"></div>
              <div className="golden-confetti size-2.5 top-[40%] left-[10%] opacity-40 bg-rose-300"></div>
              <div className="golden-confetti size-1.5 top-[50%] right-[10%] opacity-40 bg-emerald-300"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 via-transparent to-primary/5"></div>
            </div>

            <div className="relative size-48 mb-8 flex items-center justify-center crystal-flower breathe-animation">
              <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="size-24 bg-gradient-to-br from-white/80 to-blue-400/40 backdrop-blur-xl rounded-[2rem] rotate-45 border border-white/60 shadow-xl flex items-center justify-center">
                  <div className="size-16 bg-white/30 rounded-full flex items-center justify-center border border-white/40 -rotate-45">
                    <span
                      className="material-symbols-outlined text-5xl text-primary drop-shadow-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      rewarded_ads
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-4 w-32 h-6 bg-blue-500/10 blur-xl rounded-full"></div>
              </div>
              <div className="absolute inset-0 border-[0.5px] border-amber-400/20 rounded-full scale-110"></div>
              <div className="absolute inset-0 border-[0.5px] border-amber-400/10 rounded-full scale-125"></div>
            </div>

            <div className="relative z-20 space-y-2">
              <p className="text-xs font-black text-amber-500 uppercase tracking-[0.4em] mb-3">
                Milestone Achieved
              </p>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                Level Up!
              </h2>
              <p className="text-lg font-bold text-primary/80">
                Level {level} reached
              </p>
              <p className="text-sm text-slate-500 max-w-[300px] mx-auto mt-4 font-medium leading-relaxed">
                Your garden is thriving. Your consistency has unlocked a new
                dimension of focus.
              </p>
            </div>

            <div className="w-full mt-10 p-5 rounded-3xl bg-white/30 border border-white/50 backdrop-blur-sm relative z-20 group">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                Reward Unlocked
              </p>
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 border border-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-amber-600 text-3xl">
                    {currentReward.icon}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-slate-800">
                    {currentReward.name}
                  </p>
                  <p className="text-[11px] font-bold text-amber-600">
                    {currentReward.type}
                  </p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-xl">{currentReward.emoji}</span>
                  <span className="material-symbols-outlined text-amber-400">
                    verified
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full mt-8 py-4 px-8 rounded-2xl bg-primary text-white font-black text-sm tracking-wide shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all relative z-20 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Continue Planting
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LevelUpModal;
