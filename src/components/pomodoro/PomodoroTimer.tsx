"use client";

import React from "react";
import { motion } from "framer-motion";
import { Pomodoro } from "@/hooks/useFocusGarden";

interface PomodoroTimerProps {
  pomodoro: Pomodoro;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Pomodoro>) => void;
  onStop: (id: string) => void;
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = ({
  pomodoro,
  onToggle,
  onUpdate,
  onStop,
}) => {
  const [editingType, setEditingType] = React.useState<
    "none" | "title" | "time"
  >("none");
  const [editTitle, setEditTitle] = React.useState(pomodoro.title);
  const [editMinutes, setEditMinutes] = React.useState(
    Math.floor(pomodoro.totalTime / 60),
  );

  const minutes = Math.floor(pomodoro.remainingTime / 60);
  const seconds = pomodoro.remainingTime % 60;
  const progress = (pomodoro.remainingTime / pomodoro.totalTime) * 100;

  const handleSaveTitle = () => {
    onUpdate(pomodoro.id, { title: editTitle });
    setEditingType("none");
  };

  const handleSaveTime = () => {
    const totalSeconds = editMinutes * 60;
    onUpdate(pomodoro.id, {
      totalTime: totalSeconds,
      remainingTime: totalSeconds,
      isRunning: false,
    });
    setEditingType("none");
  };

  const handleEditClick = (type: "title" | "time") => {
    if (pomodoro.isRunning) {
      if (
        confirm("Timer is running. Editing will reset the progress. Continue?")
      ) {
        setEditingType(type);
      }
    } else {
      setEditingType(type);
    }
  };

  const colors = [
    "bg-primary",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-rose-500",
    "bg-purple-500",
  ];

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ y: 50, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: 50, opacity: 0, scale: 0.9 }}
      className="pointer-events-auto absolute glass-effect p-3 px-4 rounded-[1.8rem] w-64 shadow-2xl border border-white/60 overflow-hidden group/timer"
      style={{
        backgroundColor: "var(--card-bg)",
        left: "calc(50% - 128px)",
        bottom: "80px",
      }}
    >
      {/* Background Progress Fill */}
      <motion.div
        className={`absolute bottom-0 left-0 right-0 ${pomodoro.color} opacity-10`}
        initial={{ height: "0%" }}
        animate={{ height: `${100 - progress}%` }}
        transition={{ duration: 1 }}
      />

      <div className="relative z-10 flex flex-col gap-2">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-1 min-w-0 cursor-move">
            <span
              className={`material-symbols-outlined text-xs ${pomodoro.color.replace("bg-", "text-")} opacity-60 shrink-0`}
            >
              drag_indicator
            </span>
            {editingType === "title" ? (
              <input
                type="text"
                value={editTitle}
                maxLength={255}
                onChange={(e) => setEditTitle(e.target.value)}
                className={`bg-white/50 border-b-2 ${pomodoro.color.replace("bg-", "border-")} outline-none text-[11px] font-black uppercase tracking-widest w-full px-1`}
                autoFocus
                onBlur={handleSaveTitle}
                onKeyDown={(e) => e.key === "Enter" && handleSaveTitle()}
              />
            ) : (
              <p
                onClick={() => handleEditClick("title")}
                className="text-[11px] font-black uppercase tracking-widest truncate transition-colors cursor-text"
                style={{ color: "var(--text-secondary)" }}
              >
                {pomodoro.title || "Task Name"}
              </p>
            )}
          </div>
          <button
            onClick={() => onStop(pomodoro.id)}
            className="size-5 rounded-full flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all ml-1 shrink-0"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="material-symbols-outlined text-[14px]">close</span>
          </button>
        </div>

        {/* Timer Section */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            {editingType === "time" ? (
              <div className="flex items-baseline gap-0.5">
                <input
                  type="number"
                  value={editMinutes}
                  onChange={(e) => setEditMinutes(Number(e.target.value))}
                  className={`w-12 text-2xl font-black bg-transparent outline-none border-b-2 ${pomodoro.color.replace("bg-", "border-")}`}
                  autoFocus
                  onBlur={handleSaveTime}
                  onKeyDown={(e) => e.key === "Enter" && handleSaveTime()}
                />
                <span className="text-[10px] font-bold opacity-50 uppercase">
                  min
                </span>
              </div>
            ) : (
              <p
                onClick={() => handleEditClick("time")}
                className="text-2xl font-black tabular-nums tracking-tighter cursor-text"
                style={{ color: "var(--text-main)" }}
              >
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggle(pomodoro.id)}
              className={`size-9 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-90 ${
                pomodoro.isRunning
                  ? `bg-white ${pomodoro.color.replace("bg-", "text-")} border-2 ${pomodoro.color.replace("bg-", "border-")} hover:bg-slate-50`
                  : `${pomodoro.color} text-white shadow-xl hover:scale-105`
              }`}
            >
              <span className="material-symbols-outlined filled text-lg">
                {pomodoro.isRunning ? "pause" : "play_arrow"}
              </span>
            </button>
          </div>
        </div>

        {/* Color Selection */}
        <div className="flex gap-1.5 mt-1 opacity-0 group-hover/timer:opacity-100 transition-opacity justify-center bg-white/30 py-1 rounded-full backdrop-blur-sm">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => onUpdate(pomodoro.id, { color: c })}
              className={`size-3.5 rounded-full ${c} border border-white/60 hover:scale-125 transition-transform ${pomodoro.color === c ? "ring-2 ring-white/80 ring-offset-1 ring-offset-transparent shadow-lg" : ""}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PomodoroTimer;
