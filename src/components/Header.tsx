"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeaderProps {
  onPlantTask: () => void;
  onStartIndependentPomodoro: () => void;
  level: number;
  exp: number;
  isRightSidebarOpen: boolean;
  onToggleRightSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onPlantTask,
  onStartIndependentPomodoro,
  level,
  exp,
  isRightSidebarOpen,
  onToggleRightSidebar,
}) => {
  const expProgress = (exp / (level * 100)) * 100;
  return (
    <header className="flex items-center justify-between px-4 lg:px-8 py-3.5 glass-effect border-b border-white/20">
      <div className="flex items-center gap-3 lg:gap-6 relative z-10">
        <h2
          className="font-extrabold text-lg lg:text-xl tracking-tight"
          style={{ color: "var(--text-main)" }}
        >
          <span className="hidden sm:inline">Focus Timeline</span>
          <span className="sm:hidden">Timeline</span>
        </h2>
        <div className="h-6 w-px bg-slate-200/50 hidden sm:block"></div>
        <div className="flex flex-col gap-1 min-w-[100px] lg:min-w-[140px]">
          <div className="flex items-center justify-between">
            <span className="text-[8px] lg:text-[9px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
              Lv. {level}
            </span>
            <span
              className="text-[8px] lg:text-[9px] font-bold hidden xs:block"
              style={{ color: "var(--text-secondary)" }}
            >
              {exp} XP
            </span>
          </div>
          <div className="relative h-1 lg:h-1.5 bg-slate-100/50 rounded-full overflow-hidden border border-white/50 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${expProgress}%` }}
              transition={{ type: "spring", stiffness: 50, damping: 15 }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.4)]"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 lg:gap-4 relative z-10">
        <label
          className="flex items-center rounded-xl px-2 lg:px-3 h-9 w-9 sm:w-60 border border-white/60 focus-within:border-primary/50 transition-all shadow-inner"
          style={{ backgroundColor: "var(--card-bg)" }}
        >
          <span
            className="material-symbols-outlined text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            search
          </span>
          <input
            className="hidden sm:block bg-transparent border-none focus:ring-0 text-xs w-full placeholder:text-slate-400/70"
            placeholder="Search..."
            type="text"
            style={{ color: "var(--text-main)" }}
          />
        </label>

        <button
          onClick={onStartIndependentPomodoro}
          className="size-9 rounded-xl glass-effect border border-white/60 hover:text-primary hover:border-primary/30 transition-all flex items-center justify-center shadow-sm shrink-0"
          style={{ color: "var(--text-secondary)" }}
          title="Start Pomodoro"
        >
          <span className="material-symbols-outlined text-lg">timer</span>
        </button>

        <button
          onClick={onPlantTask}
          className="bg-primary text-white h-9 px-3 lg:px-4 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-all shrink-0"
        >
          <span className="material-symbols-outlined text-base">
            potted_plant
          </span>
          <span className="hidden xs:inline">Plant</span>
        </button>

        <button
          onClick={onToggleRightSidebar}
          className={`size-9 rounded-xl border transition-all flex items-center justify-center shadow-sm shrink-0 ${
            isRightSidebarOpen
              ? "bg-primary text-white border-primary"
              : "glass-effect border-white/60 text-slate-400 hover:text-primary hover:border-primary/30"
          }`}
          title={isRightSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        >
          <span className="material-symbols-outlined text-lg">
            {isRightSidebarOpen ? "dock_to_right" : "vertical_split"}
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;
