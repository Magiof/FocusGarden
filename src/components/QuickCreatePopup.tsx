"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface QuickCreatePopupProps {
  isOpen: boolean;
  onClose: () => void;
  x: number;
  y: number;
  startTime: string;
  endTime: string;
  onCreate: (title: string, category: string) => void;
}

const CATEGORIES = ["Growth", "Social", "Design", "Wellness"];

const QuickCreatePopup: React.FC<QuickCreatePopupProps> = ({
  isOpen,
  onClose,
  x,
  y,
  startTime,
  endTime,
  onCreate,
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Growth");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTitle("");
      // Focus input after animation usually, but simple timeout or useEffect works
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onCreate(title, category);
      onClose();
    }
  };

  // Adjust positioning to keep it in viewport
  const popupWidth =
    typeof window !== "undefined" && window.innerWidth < 640
      ? window.innerWidth * 0.92
      : 360;
  const popupHeight = 320;

  let left = x + 20;
  let top = y - 100;

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    left = (window.innerWidth - popupWidth) / 2;
    top = (window.innerHeight - popupHeight) / 2;
  } else if (typeof window !== "undefined") {
    if (left + popupWidth > window.innerWidth) {
      left = x - popupWidth - 20;
    }
    if (top + popupHeight > window.innerHeight) {
      top = window.innerHeight - popupHeight - 20;
    }
    if (top < 20) top = 20;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for clicking outside to close */}
          <div
            className="fixed inset-0 z-[140] bg-black/5 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: isMobile ? 20 : 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: isMobile ? 20 : 10 }}
            className="fixed z-[150] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col pointer-events-auto"
            style={{
              left,
              top,
              width: popupWidth,
              boxShadow:
                "0 20px 50px -12px rgba(0,0,0,0.25), 0 0 1px rgba(0,0,0,0.1)",
            }}
          >
            {/* Header / Close button */}
            <div className="flex justify-end p-2">
              <button
                onClick={onClose}
                className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="px-6 pb-6 flex flex-col gap-4"
            >
              <input
                ref={inputRef}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add title"
                className="text-xl font-medium border-b-2 border-slate-100 focus:border-primary outline-none py-2 transition-colors placeholder:text-slate-300"
              />

              <div className="flex items-center gap-3 text-slate-500 py-2">
                <span className="material-symbols-outlined text-lg">
                  schedule
                </span>
                <span className="text-sm font-medium">
                  {startTime} – {endTime}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-slate-500 mb-1">
                  <span className="material-symbols-outlined text-lg">
                    category
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Category
                  </span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        category === cat
                          ? "bg-primary text-white border-primary"
                          : "bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="px-6 py-2 rounded-lg bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickCreatePopup;
