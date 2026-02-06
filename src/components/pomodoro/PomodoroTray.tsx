"use client";

import React from "react";
import { AnimatePresence } from "framer-motion";
import { Pomodoro } from "@/hooks/useFocusGarden";
import PomodoroTimer from "./PomodoroTimer";

interface PomodoroTrayProps {
  pomodoros: Pomodoro[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Pomodoro>) => void;
  onStop: (id: string) => void;
}

const PomodoroTray: React.FC<PomodoroTrayProps> = ({
  pomodoros,
  onToggle,
  onUpdate,
  onStop,
}) => {
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <AnimatePresence>
        {pomodoros.map((p) => (
          <PomodoroTimer
            key={p.id}
            pomodoro={p}
            onToggle={onToggle}
            onUpdate={onUpdate}
            onStop={onStop}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default PomodoroTray;
