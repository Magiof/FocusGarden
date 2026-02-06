"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Task, PIXELS_PER_HOUR } from "./Timeline";

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onCreate?: (task: Omit<Task, "id">) => void;
  onDelete: (id: string) => void;
  initialData?: {
    startTime: string;
    endTime: string;
    category?: string;
    date?: string;
  };
}

const CATEGORIES = [
  "Growth",
  "Social",
  "Design",
  "Wellness",
  "Work",
  "Study",
  "Creative",
  "Personal",
];

const CATEGORY_COLORS: Record<string, string> = {
  Growth: "bg-emerald-500",
  Social: "bg-purple-500",
  Design: "bg-blue-500",
  Wellness: "bg-rose-500",
  Work: "bg-amber-500",
  Study: "bg-cyan-500",
  Creative: "bg-pink-500",
  Personal: "bg-indigo-500",
};

const EditTaskModal: React.FC<EditTaskModalProps> = ({
  isOpen,
  onClose,
  task,
  initialData,
  onUpdate,
  onCreate,
  onDelete,
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Growth");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setCategory(task.category);
      setStartTime(convertDisplayTimeToInputTime(task.startTime));
      setEndTime(convertDisplayTimeToInputTime(task.endTime));
      setDate(task.date);
    } else if (isOpen && initialData) {
      setTitle("");
      setCategory(initialData.category || "Growth");
      setStartTime(convertDisplayTimeToInputTime(initialData.startTime));
      setEndTime(convertDisplayTimeToInputTime(initialData.endTime));
      setDate(initialData.date || new Date().toISOString().split("T")[0]);
    }
  }, [task, isOpen, initialData]);

  const convertDisplayTimeToInputTime = (displayTime: string) => {
    // "02:00 PM" -> "14:00"
    // "11:30 AM" -> "11:30"
    if (!displayTime) return "";
    const [time, period] = displayTime.split(" ");
    if (!time || !period) return "";

    let [hours, minutes] = time.split(":").map(Number);
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  };

  const convertInputTimeToPixels = (time: string): number => {
    const [hours, minutes] = time.split(":").map(Number);
    return (hours + minutes / 60) * PIXELS_PER_HOUR;
  };

  const pixelsToTime = (pixels: number): string => {
    const totalMinutes = (pixels / PIXELS_PER_HOUR) * 60;
    const hour24 = Math.floor(totalMinutes / 60);
    const mins = Math.round(totalMinutes % 60);
    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 > 12 ? hour24 - 12 : hour24 === 0 ? 12 : hour24;
    return `${String(hour12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${period}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      const top = convertInputTimeToPixels(startTime);
      const endPixels = convertInputTimeToPixels(endTime);
      const height = Math.max(24, endPixels - top); // Min 30 mins

      const newEndTime = pixelsToTime(top + height);
      const newStartTime = pixelsToTime(top);

      if (task) {
        const newColor = CATEGORY_COLORS[category] || "bg-blue-500";
        onUpdate(task.id, {
          title,
          category,
          color: newColor,
          top: `${top}px`,
          height: `${height}px`,
          startTime: newStartTime,
          endTime: newEndTime,
          date,
        });
      } else if (onCreate) {
        // For creation, we pass the basic task data.
        // The parent is responsible for generating ID and determining 'left' (day) if needed,
        // though 'left' might be handled by the parent before opening the modal.
        // We provide the calculated layout props.
        onCreate({
          title,
          category,
          top: `${top}px`,
          left: "0%", // Placeholder, parent should override based on context
          width: "13.5%", // Default
          height: `${height}px`,
          startTime: newStartTime,
          endTime: newEndTime,
          completed: false,
          color: "", // Parent handles this based on category
          date,
        } as any);
      }
      onClose();
    }
  };

  const handleDelete = () => {
    if (task && confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/10 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="modal-glass w-[92%] max-w-[450px] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-8 relative overflow-hidden flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h2
                className="text-2xl font-black tracking-tight"
                style={{ color: "var(--text-main)" }}
              >
                {task ? "Edit Task" : "New Task"}
              </h2>
              <button
                onClick={onClose}
                className="size-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label
                  className="text-[11px] font-bold uppercase tracking-widest ml-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Task Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-white/50 border border-white/60 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/40 outline-none transition-all placeholder:text-slate-400/70 font-bold"
                  style={{
                    color: "var(--text-main)",
                    backgroundColor: "var(--card-bg)",
                  }}
                />
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col gap-2 flex-1">
                  <label
                    className="text-[11px] font-bold uppercase tracking-widest ml-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="bg-white/50 border border-white/60 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/40 outline-none transition-all font-bold"
                    style={{
                      color: "var(--text-main)",
                      backgroundColor: "var(--card-bg)",
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <label
                    className="text-[11px] font-bold uppercase tracking-widest ml-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    End Time
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="bg-white/50 border border-white/60 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/40 outline-none transition-all font-bold"
                    style={{
                      color: "var(--text-main)",
                      backgroundColor: "var(--card-bg)",
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  className="text-[11px] font-bold uppercase tracking-widest ml-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Task Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-white/50 border border-white/60 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/40 outline-none transition-all font-bold"
                  style={{
                    color: "var(--text-main)",
                    backgroundColor: "var(--card-bg)",
                  }}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  className="text-[11px] font-bold uppercase tracking-widest ml-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Category
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-3 px-4 rounded-xl text-xs font-bold transition-all border ${
                        category === cat
                          ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                          : "bg-white/40 border-white/60 hover:bg-white/60"
                      }`}
                      style={{
                        color: category === cat ? "" : "var(--text-secondary)",
                        backgroundColor:
                          category === cat ? "" : "var(--card-bg)",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                {task && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="flex-1 py-4 px-8 rounded-2xl bg-rose-50 text-rose-500 font-black text-sm tracking-wide border border-rose-100 hover:bg-rose-100/50 hover:border-rose-200 active:scale-95 transition-all"
                  >
                    Delete
                  </button>
                )}
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className={`${task ? "flex-[2]" : "flex-1"} py-4 px-8 rounded-2xl bg-primary text-white font-black text-sm tracking-wide shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none`}
                >
                  {task ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EditTaskModal;
