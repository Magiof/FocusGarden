"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Timeline from "@/components/Timeline";
import TaskWidget from "@/components/TaskWidget";
import LevelUpModal from "@/components/LevelUpModal";
import PlantTaskModal from "@/components/PlantTaskModal";
import EditTaskModal from "@/components/EditTaskModal";
import { Task, PIXELS_PER_HOUR } from "@/components/Timeline";
import { useFocusGarden } from "@/hooks/useFocusGarden";
import { useTimeTheme } from "@/hooks/useTimeTheme";
import PomodoroTray from "@/components/pomodoro/PomodoroTray";
import Fireflies from "@/components/Fireflies";
import QuickCreatePopup from "@/components/QuickCreatePopup";

export default function Home() {
  const {
    timelineTasks,
    plantableTasks,
    activePomodoros,
    level,
    exp,
    bloomPercentage,
    isShaking,
    plantTask,
    startPomodoro,
    updatePomodoro,
    togglePomodoro,
    stopPomodoro,
    updateTaskPosition,
    updateTaskDuration,
    toggleTask,
    toggleTimelineTask,
    clearGarden,
    updateTask,
    deleteTask,
    initialized,
  } = useFocusGarden();

  const { theme, isDark, setManualTheme } = useTimeTheme();

  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState(false);
  const [isPlantModalOpen, setIsPlantModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [creationData, setCreationData] = useState<{
    dateStr: string;
    startTime: string;
    endTime: string;
    x: number;
    y: number;
    draftTask: Task;
  } | null>(null);
  const [hasShownLevelUp, setHasShownLevelUp] = useState(false);
  const [viewMode, setViewMode] = useState<"day" | "week" | "month">("week");
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);

  const handleEmptyCalendarClick = (
    dateStr: string,
    timeStr: string,
    x: number,
    y: number,
  ) => {
    // Default duration 1 hour
    const [time, period] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    const startTotalMinutes = hours * 60 + minutes;
    const endTotalMinutes = startTotalMinutes + 60;

    const formatTime = (totalMinutes: number) => {
      const h = Math.floor(totalMinutes / 60);
      const m = totalMinutes % 60;
      const p = h >= 12 ? "PM" : "AM";
      const dh = h > 12 ? h - 12 : h === 0 ? 12 : h;
      return `${String(dh).padStart(2, "0")}:${String(m).padStart(2, "0")} ${p}`;
    };

    const endTime = formatTime(endTotalMinutes);

    // Calculate draft spatial props
    const top = (hours + minutes / 60) * PIXELS_PER_HOUR;
    const height = PIXELS_PER_HOUR; // 1 hour

    const draftTask: Task = {
      id: "draft",
      title: "",
      category: "Growth",
      startTime: timeStr,
      endTime,
      completed: false,
      color: "border-l-primary",
      top: `${top}px`,
      left: `${14.28 * new Date(dateStr).getDay()}%`,
      width: "13.5%",
      height: `${height}px`,
      date: dateStr,
    };

    setCreationData({
      dateStr,
      startTime: timeStr,
      endTime,
      x,
      y,
      draftTask,
    });
  };

  const handleQuickCreate = (title: string, category: string) => {
    if (creationData) {
      plantTask(
        title,
        category,
        "basic",
        { start: creationData.startTime, end: creationData.endTime },
        new Date(creationData.dateStr).getDay(),
        creationData.dateStr,
      );
      setCreationData(null);
    }
  };

  const handleCreateTask = (taskData: any) => {
    if (creationData) {
      plantTask(
        taskData.title,
        taskData.category,
        "basic",
        { start: taskData.startTime, end: taskData.endTime },
        new Date(creationData.dateStr).getDay(),
        creationData.dateStr,
      );
      setCreationData(null);
    }
  };

  const [activeMobileTab, setActiveMobileTab] = useState<
    "garden" | "timeline" | "tasks"
  >("timeline");

  // Trigger Level Up Modal
  React.useEffect(() => {
    if (bloomPercentage === 100 && initialized) {
      if (!hasShownLevelUp) {
        setIsLevelUpModalOpen(true);
        setHasShownLevelUp(true);
      }
    } else if (bloomPercentage < 100) {
      // Reset when user unchecks a task so they can level up again
      setHasShownLevelUp(false);
    }
  }, [bloomPercentage, initialized, hasShownLevelUp]);

  // Apply theme to body
  React.useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-200">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Growing your garden...
          </p>
        </div>
      </div>
    );
  }

  // Theme-specific glow colors
  const glowColors = {
    sunrise: "rgba(245, 158, 11, 0.2)",
    day: "rgba(59, 130, 246, 0.15)",
    sunset: "rgba(131, 24, 67, 0.3)",
    night: "rgba(30, 58, 138, 0.4)",
  };

  return (
    <main
      className={`min-h-screen relative overflow-hidden flex flex-col lg:flex-row transition-colors duration-[3000ms] ${isDark ? "dark-theme" : ""}`}
    >
      {/* Night specific effects */}
      {theme === "night" && <Fireflies />}

      {/* Background Orbs */}
      <div
        className="ambient-glow-1 top-[-100px] left-[-100px]"
        style={{
          background: `radial-gradient(circle, ${glowColors[theme]} 0%, rgba(255, 255, 255, 0) 70%)`,
        }}
      ></div>
      <div
        className="ambient-glow-2 bottom-[10%] right-[10%]"
        style={{
          background: `radial-gradient(circle, ${glowColors[theme]} 0%, rgba(255, 255, 255, 0) 70%)`,
        }}
      ></div>
      <div
        className="ambient-glow-1 top-[20%] right-[-50px]"
        style={{
          background: `radial-gradient(circle, ${theme === "sunrise" || theme === "sunset" ? "rgba(251, 146, 60, 0.2)" : "rgba(16, 185, 129, 0.15)"} 0%, rgba(255, 255, 255, 0) 70%)`,
        }}
      ></div>

      <div
        className={`${activeMobileTab === "garden" ? "flex" : "hidden"} lg:flex h-full lg:h-auto`}
      >
        <Sidebar
          theme={theme}
          setManualTheme={setManualTheme}
          onClear={clearGarden}
        />
      </div>

      <div
        className={`flex-1 flex flex-col min-w-0 ${activeMobileTab === "timeline" ? "flex" : "hidden lg:flex"}`}
      >
        <Header
          level={level}
          exp={exp}
          onPlantTask={() => setIsPlantModalOpen(true)}
          onStartIndependentPomodoro={() =>
            startPomodoro("General Focus", "bg-slate-400", "independent")
          }
          isRightSidebarOpen={isRightSidebarOpen}
          onToggleRightSidebar={() =>
            setIsRightSidebarOpen(!isRightSidebarOpen)
          }
        />
        <Timeline
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          tasks={timelineTasks}
          onMoveTask={updateTaskPosition}
          onResizeTask={updateTaskDuration}
          onTaskClick={setEditingTask}
          onEmptyClick={handleEmptyCalendarClick}
          draftTask={creationData?.draftTask}
        />
      </div>

      <AnimatePresence mode="wait">
        {(isRightSidebarOpen || activeMobileTab === "tasks") && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`${activeMobileTab === "tasks" ? "flex" : "hidden"} lg:flex overflow-hidden shrink-0`}
          >
            <TaskWidget
              bloomPercentage={bloomPercentage}
              tasks={plantableTasks}
              timelineTasks={timelineTasks}
              onToggleTask={toggleTask}
              onToggleTimelineTask={toggleTimelineTask}
              onStartPomodoro={startPomodoro}
              isShaking={isShaking}
              level={level}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 glass-effect border-t border-white/20 h-16 px-6 flex items-center justify-between z-[100] bg-white/40">
        {[
          { id: "garden", icon: "outdoor_garden", label: "Garden" },
          { id: "timeline", icon: "calendar_month", label: "History" },
          { id: "tasks", icon: "eco", label: "Seeds" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveMobileTab(tab.id as any)}
            className={`flex flex-col items-center gap-0.5 transition-all ${
              activeMobileTab === tab.id
                ? "text-primary scale-110 font-bold"
                : "text-slate-400"
            }`}
          >
            <span className="material-symbols-outlined text-2xl">
              {tab.icon}
            </span>
            <span className="text-[10px] uppercase font-black tracking-widest">
              {tab.label}
            </span>
          </button>
        ))}
      </nav>

      <LevelUpModal
        isOpen={isLevelUpModalOpen}
        onClose={() => setIsLevelUpModalOpen(false)}
        level={level}
      />

      <PlantTaskModal
        isOpen={isPlantModalOpen}
        onClose={() => setIsPlantModalOpen(false)}
        onPlant={plantTask}
        level={level}
      />

      <EditTaskModal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        task={editingTask}
        onUpdate={updateTask}
        onDelete={deleteTask}
      />

      <QuickCreatePopup
        isOpen={!!creationData}
        onClose={() => setCreationData(null)}
        x={creationData?.x || 0}
        y={creationData?.y || 0}
        startTime={creationData?.startTime || ""}
        endTime={creationData?.endTime || ""}
        onCreate={handleQuickCreate}
      />

      <PomodoroTray
        pomodoros={activePomodoros}
        onToggle={togglePomodoro}
        onUpdate={updatePomodoro}
        onStop={stopPomodoro}
      />
    </main>
  );
}
