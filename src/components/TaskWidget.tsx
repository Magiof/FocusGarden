"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface PlantableTask {
  id: string;
  title: string;
  category: string;
  color: string;
  completed: boolean;
}

interface TaskWidgetProps {
  bloomPercentage: number;
  tasks: PlantableTask[];
  timelineTasks: {
    id: string;
    date: string;
    title: string;
    completed: boolean;
    color?: string;
    category?: string;
  }[];
  onToggleTask: (id: string) => void;
  onToggleTimelineTask: (id: string) => void;
  onStartPomodoro: (title: string, color: string, taskId: string) => void;
  isShaking: boolean;
  level: number;
}

const TaskWidget: React.FC<TaskWidgetProps> = ({
  bloomPercentage,
  tasks,
  timelineTasks,
  onToggleTask,
  onToggleTimelineTask,
  onStartPomodoro,
  isShaking,
  level,
}) => {
  const getThemeClass = () => {
    if (level >= 5) return "garden-theme-golden";
    if (level >= 3) return "garden-theme-vibrant";
    return "";
  };

  // Filter today's tasks from timelineTasks
  const todayStr = new Date().toISOString().split("T")[0];
  const todayTasks = timelineTasks.filter((t) => t.date === todayStr);

  return (
    <aside
      className={`w-full lg:w-80 glass-effect border-l border-white/20 p-4 lg:p-8 flex flex-col gap-8 overflow-y-auto custom-scrollbar h-screen transition-all duration-1000 ${getThemeClass()}`}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        {level >= 5 && (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 via-transparent to-primary/20 animate-pulse" />
        )}
        {level >= 3 && (
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/10 via-transparent to-blue-400/10" />
        )}
      </div>
      <div
        className="flex flex-col gap-6 p-5 rounded-3xl border border-white/60 shadow-sm relative z-10 transition-colors"
        style={{ backgroundColor: "var(--card-bg)" }}
      >
        <div className="flex items-center justify-between">
          <p
            className="text-sm font-black"
            style={{ color: "var(--text-main)" }}
          >
            Seeds Calendar
          </p>
          <div className="flex gap-1">
            <button
              className="size-7 flex items-center justify-center rounded-lg hover:bg-white/60 transition-all"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="material-symbols-outlined text-lg">
                chevron_left
              </span>
            </button>
            <button
              className="size-7 flex items-center justify-center rounded-lg hover:bg-white/60 transition-all"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="material-symbols-outlined text-lg">
                chevron_right
              </span>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-7 text-center gap-y-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <p
                key={`${d}-${i}`}
                className="text-[9px] font-black uppercase"
                style={{ color: "var(--text-secondary)" }}
              >
                {d}
              </p>
            ))}
            <div
              className="text-[11px] py-1.5 cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              22
            </div>
            <div
              className="text-[11px] py-1.5 cursor-pointer font-bold hover:bg-white/60 rounded-lg"
              style={{ color: "var(--text-main)" }}
            >
              23
            </div>
            <div
              className="text-[11px] py-1.5 cursor-pointer font-bold hover:bg-white/60 rounded-lg"
              style={{ color: "var(--text-main)" }}
            >
              24
            </div>
            <div className="text-[11px] py-1.5 cursor-pointer bg-primary text-white font-black rounded-xl shadow-lg shadow-primary/30 ring-2 ring-white">
              25
            </div>
            <div
              className="text-[11px] py-1.5 cursor-pointer font-bold hover:bg-white/60 rounded-lg"
              style={{ color: "var(--text-main)" }}
            >
              26
            </div>
            <div
              className="text-[11px] py-1.5 cursor-pointer font-bold hover:bg-white/60 rounded-lg"
              style={{ color: "var(--text-main)" }}
            >
              27
            </div>
            <div
              className="text-[11px] py-1.5 cursor-pointer font-bold hover:bg-white/60 rounded-lg"
              style={{ color: "var(--text-main)" }}
            >
              28
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <p
              className="text-sm font-black"
              style={{ color: "var(--text-main)" }}
            >
              Today&apos;s Tasks
            </p>
            <span className="bg-primary text-white text-[9px] px-2 py-0.5 rounded-full font-black">
              {todayTasks.filter((t) => !t.completed).length}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {todayTasks.length === 0 ? (
              <p
                className="text-xs text-center py-4"
                style={{ color: "var(--text-secondary)" }}
              >
                오늘 예정된 태스크가 없습니다
              </p>
            ) : (
              todayTasks.map((task) => {
                // Use task's own color/category if available, fallback to plantable
                const plantable = tasks.find((p) => p.title === task.title);
                const color = task.color || plantable?.color || "bg-blue-500";
                const category =
                  task.category || plantable?.category || "Personal";

                return (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => onToggleTimelineTask(task.id)}
                    className={`task-card group p-3 rounded-xl border border-white/60 hover:bg-white/70 hover:shadow-lg hover:scale-[1.01] transition-all cursor-pointer relative ${task.completed ? "opacity-50" : ""}`}
                    style={{ backgroundColor: "var(--card-bg)" }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`size-2 rounded-full ${color}`}></div>
                        <p
                          className="text-[9px] font-black uppercase tracking-widest"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {category}
                        </p>
                      </div>
                      <span
                        className={`material-symbols-outlined text-[14px] ${color.replace("bg-", "text-")}`}
                      >
                        {task.completed ? "check_circle" : "schedule"}
                      </span>
                    </div>
                    <p
                      className={`text-sm font-bold mt-1 ${task.completed ? "line-through" : ""}`}
                      style={{ color: "var(--text-main)" }}
                    >
                      {task.title}
                    </p>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
};

export default TaskWidget;
