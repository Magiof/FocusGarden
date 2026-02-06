"use client";

import { useState, useEffect, useCallback } from "react";
import { Task, PIXELS_PER_HOUR } from "@/components/Timeline";
import { PlantableTask } from "@/components/TaskWidget";

const STORAGE_KEY = "focus-garden-data";

interface FocusStat {
  date: string;
  minutes: number;
  category: string;
}

interface GardenData {
  timelineTasks: Task[];
  plantableTasks: PlantableTask[];
  activePomodoros: Pomodoro[];
  level: number;
  exp: number;
  unlockedItems: string[];
  focusStats: FocusStat[];
}

const INITIAL_TIMELINE_TASKS: Task[] = [
  {
    id: "1",
    title: "Dashboard Refinement",
    category: "Design",
    startTime: "08:00 AM",
    endTime: "09:30 AM",
    completed: false,
    color: "border-l-blue-500",
    top: "384px", // 8 * 48
    left: "14.28%",
    width: "13.5%",
    height: "72px", // 1.5 * 48
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "2",
    title: "Q4 Content Roadmap",
    category: "Growth Sync",
    startTime: "09:30 AM",
    endTime: "10:30 AM",
    completed: true,
    color: "border-l-emerald-500",
    top: "456px", // 9.5 * 48
    left: "14.28%",
    width: "13.5%",
    height: "48px", // 1 * 48
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "3",
    title: "Mindfulness Session",
    category: "Wellness",
    startTime: "10:30 AM",
    endTime: "11:45 AM",
    completed: false,
    color: "border-l-rose-500",
    top: "504px", // 10.5 * 48
    left: "28.56%",
    width: "13.5%",
    height: "60px", // 1.25 * 48
    date: new Date().toISOString().split("T")[0],
  },
];

const INITIAL_PLANTABLE_TASKS: PlantableTask[] = [
  {
    id: "p1",
    title: "Refactor bloom animations",
    category: "Growth",
    color: "bg-blue-400",
    completed: false,
  },
  {
    id: "p2",
    title: "Reply to garden mentions",
    category: "Social",
    color: "bg-emerald-400",
    completed: false,
  },
];

export interface Pomodoro {
  id: string;
  taskId?: string;
  title: string;
  remainingTime: number; // in seconds
  totalTime: number; // in seconds
  isRunning: boolean;
  color: string;
}

export const useFocusGarden = () => {
  const [timelineTasks, setTimelineTasks] = useState<Task[]>([]);
  const [plantableTasks, setPlantableTasks] = useState<PlantableTask[]>([]);
  const [activePomodoros, setActivePomodoros] = useState<Pomodoro[]>([]);
  const [level, setLevel] = useState(1);
  const [exp, setExp] = useState(0);
  const [unlockedItems, setUnlockedItems] = useState<string[]>(["Basic Seed"]);
  const [focusStats, setFocusStats] = useState<FocusStat[]>([]);
  const [bloomPercentage, setBloomPercentage] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data: GardenData = JSON.parse(saved);

        // Migration: Always re-calculate positions and heights from time strings to ensure alignment with current PIXELS_PER_HOUR
        const migratedTasks = (
          data.timelineTasks || INITIAL_TIMELINE_TASKS
        ).map((task) => {
          const startPx = timeStringToPixels(task.startTime);
          const endPx = timeStringToPixels(task.endTime);

          return {
            ...task,
            top: `${startPx}px`,
            height: `${Math.max(12, endPx - startPx)}px`,
          };
        });

        setTimelineTasks(migratedTasks);
        setPlantableTasks(data.plantableTasks || INITIAL_PLANTABLE_TASKS);
        setActivePomodoros(data.activePomodoros || []);
        setLevel(data.level || 1);
        setExp(data.exp || 0);
        setUnlockedItems(data.unlockedItems || ["Basic Seed"]);
        setFocusStats(data.focusStats || []);
      } catch (e) {
        console.error("Failed to parse saved garden data", e);
        setTimelineTasks(INITIAL_TIMELINE_TASKS);
        setPlantableTasks(INITIAL_PLANTABLE_TASKS);
      }
    } else {
      setTimelineTasks(INITIAL_TIMELINE_TASKS);
      setPlantableTasks(INITIAL_PLANTABLE_TASKS);
    }
    setInitialized(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (initialized) {
      const data: GardenData = {
        timelineTasks,
        plantableTasks,
        activePomodoros,
        level,
        exp,
        unlockedItems,
        focusStats,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [
    timelineTasks,
    plantableTasks,
    activePomodoros,
    level,
    exp,
    unlockedItems,
    focusStats,
    initialized,
  ]);

  // Pomodoro Ticking Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePomodoros((prev) =>
        prev.map((p) => {
          if (p.isRunning && p.remainingTime > 0) {
            // Track focus time (simple increment for now)
            if (p.remainingTime % 60 === 0) {
              const today = new Date().toISOString().split("T")[0];
              setFocusStats((prevStats) => {
                const existing = prevStats.find(
                  (s) => s.date === today && s.category === "Focus",
                );
                if (existing) {
                  return prevStats.map((s) =>
                    s === existing ? { ...s, minutes: s.minutes + 1 } : s,
                  );
                }
                return [
                  ...prevStats,
                  { date: today, minutes: 1, category: "Focus" },
                ];
              });
            }
            return { ...p, remainingTime: p.remainingTime - 1 };
          }
          if (p.isRunning && p.remainingTime === 0) {
            // Auto-stop when finished and add EXP
            setExp((prev) => prev + 25);
            return { ...p, isRunning: false };
          }
          return p;
        }),
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Experience and Leveling Logic
  useEffect(() => {
    if (exp >= level * 100) {
      setExp((prev) => prev - level * 100);
      setLevel((prev) => prev + 1);
      // Logic for unlocking items can be added here
    }
  }, [exp, level]);

  const addExperience = useCallback((amount: number) => {
    setExp((prev) => prev + amount);
  }, []);

  // Calculate bloom
  useEffect(() => {
    const completed = plantableTasks.filter((t) => t.completed).length;
    const total = plantableTasks.length;
    setBloomPercentage(total > 0 ? Math.round((completed / total) * 100) : 0);

    // Add experience when a task is completed (handled in toggleTask)
  }, [plantableTasks]);

  const plantTask = (
    title: string,
    category: string,
    plantType: string = "basic",
    timeRange?: { start: string; end: string },
    dayIndex?: number,
    date?: string,
  ) => {
    const colorMap: Record<string, string> = {
      Growth: "bg-emerald-500",
      Social: "bg-purple-500",
      Design: "bg-blue-500",
      Wellness: "bg-rose-500",
      Work: "bg-amber-500",
      Study: "bg-cyan-500",
      Creative: "bg-pink-500",
      Personal: "bg-indigo-500",
    };

    const selectedColor = colorMap[category] || "bg-blue-500";

    const newId = `p-${Date.now()}`;
    const newPlantable: PlantableTask = {
      id: newId,
      title,
      category,
      color: selectedColor,
      completed: false,
    };

    setPlantableTasks((prev) => [...prev, newPlantable]);

    // Calculate position based on timeRange or default to 2 PM
    let top = 672; // Default 14:00 (14 * 48)
    let height = 48; // Default 1 hour
    let startTimeStr = "02:00 PM";
    let endTimeStr = "03:00 PM";

    if (timeRange) {
      const startPixels = timeStringToPixels(timeRange.start);
      const endPixels = timeStringToPixels(timeRange.end);
      top = startPixels;
      height = Math.max(24, endPixels - startPixels); // Minimum 30 mins (24px)
      startTimeStr = pixelsToTime(top);
      endTimeStr = pixelsToTime(top + height);
    }

    const newTimeline: Task = {
      id: `t-${Date.now()}`,
      title,
      category,
      startTime: startTimeStr,
      endTime: endTimeStr,
      completed: false,
      color: selectedColor,
      top: `${top}px`,
      left:
        dayIndex !== undefined
          ? `${14.28 * dayIndex}%`
          : `${14.28 * Math.floor(Math.random() * 7)}%`,
      width: "13.5%",
      height: `${height}px`,
      plantType,
      date: date || formatLocalDate(new Date()),
    };

    setTimelineTasks((prev) => [...prev, newTimeline]);
  };

  const formatLocalDate = (d: Date): string => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTimelineTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return { ...task, ...updates };
        }
        return task;
      }),
    );
  };

  const deleteTask = (id: string) => {
    setTimelineTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const timeStringToPixels = (timeStr: string): number => {
    if (!timeStr) return 0;
    const [time, period] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    return (hours + minutes / 60) * PIXELS_PER_HOUR;
  };

  const startPomodoro = (title: string, color: string, taskId?: string) => {
    if (activePomodoros.length >= 3) {
      alert("You can only have 3 active Pomodoros at a time!");
      return;
    }

    const newPomodoro: Pomodoro = {
      id: `pom-${Date.now()}`,
      taskId,
      title,
      remainingTime: 50 * 60, // 50 minutes default
      totalTime: 50 * 60,
      isRunning: false,
      color: color.replace("border-l-", "bg-"),
    };

    setActivePomodoros((prev) => [...prev, newPomodoro]);
  };

  const updatePomodoro = (id: string, updates: Partial<Pomodoro>) => {
    setActivePomodoros((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    );
  };

  const togglePomodoro = (id: string) => {
    setActivePomodoros((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isRunning: !p.isRunning } : p)),
    );
  };

  const stopPomodoro = (id: string) => {
    setActivePomodoros((prev) => prev.filter((p) => p.id !== id));
  };

  const updateTaskPosition = (
    id: string,
    deltaY: number,
    deltaXPercent: number,
    viewDate?: Date,
  ) => {
    setTimelineTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const currentTop = parseInt(task.top);
          const currentLeft = parseFloat(task.left);

          const newTop = Math.max(0, currentTop + deltaY);
          const newLeft = Math.max(
            0,
            Math.min(85.68, currentLeft + deltaXPercent),
          );

          // Snap to 15 mins
          const snapStep = PIXELS_PER_HOUR / 4;
          const snappedTop = Math.round(newTop / snapStep) * snapStep;
          // Snap to days (14.28%)
          const snappedLeft = Math.round(newLeft / 14.28) * 14.28;

          // Calculate new date based on day index (snappedLeft / 14.28 gives 0-6 for Sun-Sat)
          let newDate = task.date;
          if (viewDate) {
            const dayIndex = Math.round(snappedLeft / 14.28);
            const baseDate = new Date(viewDate);
            const currentDayOfWeek = baseDate.getDay();
            const diff = dayIndex - currentDayOfWeek;
            baseDate.setDate(baseDate.getDate() + diff);
            newDate = formatLocalDate(baseDate);
          }

          return {
            ...task,
            top: `${snappedTop}px`,
            left: `${snappedLeft}%`,
            startTime: pixelsToTime(snappedTop),
            endTime: pixelsToTime(snappedTop + parseInt(task.height)),
            date: newDate,
          };
        }
        return task;
      }),
    );
  };

  const updateTaskDuration = (id: string, deltaHeight: number) => {
    setTimelineTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const currentHeight = parseInt(task.height);
          const newHeight = currentHeight + deltaHeight;
          const snapStep = PIXELS_PER_HOUR / 4;
          const snappedHeight = Math.round(newHeight / snapStep) * snapStep;

          return {
            ...task,
            height: `${snappedHeight}px`,
            endTime: pixelsToTime(parseInt(task.top) + snappedHeight),
          };
        }
        return task;
      }),
    );
  };

  const pixelsToTime = (pixels: number): string => {
    const totalMinutes = (pixels / PIXELS_PER_HOUR) * 60;
    const hour24 = Math.floor(totalMinutes / 60);
    const mins = Math.round(totalMinutes % 60);
    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 > 12 ? hour24 - 12 : hour24 === 0 ? 12 : hour24;
    return `${String(hour12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${period}`;
  };

  const toggleTask = (id: string) => {
    setPlantableTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const nextCompleted = !task.completed;
          if (nextCompleted) {
            setIsShaking(true);
            setExp((prev) => prev + 50); // Reward 50 XP for completing a task
            setTimeout(() => setIsShaking(false), 500);
          }
          return { ...task, completed: nextCompleted };
        }
        return task;
      }),
    );
  };

  const toggleTimelineTask = (id: string) => {
    setTimelineTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const nextCompleted = !task.completed;
          if (nextCompleted) {
            setIsShaking(true);
            setExp((prev) => prev + 50); // Reward 50 XP for completing a task
            setTimeout(() => setIsShaking(false), 500);
          } else {
            // Deduct XP when uncompleting (prevent exploit)
            setExp((prev) => Math.max(0, prev - 50));
          }
          return { ...task, completed: nextCompleted };
        }
        return task;
      }),
    );
  };

  const clearGarden = () => {
    if (
      typeof window !== "undefined" &&
      window.confirm(
        "정말 모든 데이터를 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
      )
    ) {
      setTimelineTasks([]);
      setPlantableTasks([]);
      setActivePomodoros([]);
      setExp(0);
      setLevel(1);
      setUnlockedItems(["Basic Seed"]);
      setFocusStats([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return {
    timelineTasks,
    plantableTasks,
    activePomodoros,
    level,
    exp,
    unlockedItems,
    focusStats,
    bloomPercentage,
    isShaking,
    plantTask,
    startPomodoro,
    updatePomodoro,
    togglePomodoro,
    stopPomodoro,
    updateTaskPosition,
    updateTaskDuration,
    updateTask,
    deleteTask,
    toggleTask,
    toggleTimelineTask,
    clearGarden,
    initialized,
  };
};
