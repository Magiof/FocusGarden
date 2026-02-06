"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PlantTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlant: (
    title: string,
    category: string,
    plantType: string,
    timeRange?: { start: string; end: string },
    dayIndex?: number,
    date?: string,
  ) => void;
  level: number;
}

const CATEGORIES = ["Growth", "Social", "Design", "Wellness"];

const PLANT_TYPES = [
  { id: "basic", name: "Basic Seed", emoji: "🌱", minLevel: 1 },
  { id: "flower", name: "Sunlight Flower", emoji: "🌻", minLevel: 3 },
  { id: "tree", name: "Evergreen Tree", emoji: "🌲", minLevel: 5 },
  { id: "cactus", name: "Desert Cactus", emoji: "🌵", minLevel: 2 },
  { id: "rose", name: "Crimson Rose", emoji: "🌹", minLevel: 4 },
];

const PlantTaskModal: React.FC<PlantTaskModalProps> = ({
  isOpen,
  onClose,
  onPlant,
  level,
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Growth");
  const [plantType, setPlantType] = useState("basic");
  const [startTime, setStartTime] = useState("14:00");
  const [endTime, setEndTime] = useState("15:00");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onPlant(
        title,
        category,
        plantType,
        { start: startTime, end: endTime },
        new Date(date).getDay(),
        date,
      );
      setTitle("");
      setStartTime("14:00");
      setEndTime("15:00");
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
            className="modal-glass w-[450px] rounded-[2.5rem] p-8 relative overflow-hidden flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h2
                className="text-2xl font-black tracking-tight"
                style={{ color: "var(--text-main)" }}
              >
                Plant a New Seed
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
                  autoFocus
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What will you focus on?"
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
                  Plant Type
                </label>
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {PLANT_TYPES.map((plant) => {
                    const isLocked = level < plant.minLevel;
                    return (
                      <button
                        key={plant.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => setPlantType(plant.id)}
                        className={`flex-shrink-0 size-16 rounded-2xl flex flex-col items-center justify-center border transition-all relative ${
                          plantType === plant.id
                            ? "bg-primary/10 border-primary text-primary shadow-lg"
                            : "bg-white/40 border-white/60 grayscale"
                        } ${isLocked ? "opacity-30 cursor-not-allowed" : "hover:scale-105 active:scale-95"}`}
                        style={{
                          color:
                            plantType === plant.id
                              ? ""
                              : "var(--text-secondary)",
                          backgroundColor:
                            plantType === plant.id ? "" : "var(--card-bg)",
                        }}
                      >
                        <span className="text-2xl">{plant.emoji}</span>
                        {isLocked && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/5 rounded-2xl">
                            <span className="material-symbols-outlined text-xs bg-white rounded-full p-0.5">
                              lock
                            </span>
                          </div>
                        )}
                        <span className="text-[8px] font-black mt-1">
                          LVL {plant.minLevel}
                        </span>
                      </button>
                    );
                  })}
                </div>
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

              <button
                type="submit"
                disabled={!title.trim()}
                className="w-full mt-4 py-4 px-8 rounded-2xl bg-primary text-white font-black text-sm tracking-wide shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none"
              >
                Start Growing
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PlantTaskModal;
