"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "../Timeline";

interface TimelineTaskProps {
  task: Task;
  onResize: (id: string, deltaHeight: number) => void;
  isDraggingOriginal?: boolean;
  isOverlay?: boolean;
  onClick?: () => void;
}

const PLANT_EMOJIS: Record<string, string> = {
  basic: "🌱",
  flower: "🌻",
  tree: "🌲",
  cactus: "🌵",
  rose: "🌹",
};

const TimelineTask: React.FC<TimelineTaskProps> = ({
  task,
  onResize,
  isDraggingOriginal,
  isOverlay,
  onClick,
}) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
    disabled: isOverlay,
  });

  const [isResizing, setIsResizing] = useState(false);
  const [startY, setStartY] = useState(0);

  const style = {
    top: isOverlay ? "0px" : task.top,
    left: isOverlay ? "0px" : task.left,
    width: isOverlay ? "100%" : task.width,
    height: task.height,
    transform: isOverlay
      ? undefined
      : transform
        ? CSS.Translate.toString(transform)
        : undefined,
    zIndex: isOverlay ? 100 : isDraggingOriginal ? 5 : 20,
    opacity: isDraggingOriginal ? 0.3 : 1,
    position: (isOverlay ? "relative" : "absolute") as any,
    scale: isOverlay ? 1.02 : 1,
    boxShadow: isOverlay
      ? "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
      : undefined,
  };

  const handleResizeStart = (e: React.PointerEvent) => {
    if (isOverlay) return; // Prevent resizing on overlay
    e.stopPropagation();
    setIsResizing(true);
    setStartY(e.clientY);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaY = moveEvent.clientY - startY;
      // We don't update here because we wait for mouse up to snap,
      // or we update parent state in real-time.
      // For immediate feedback, we can update parent state.
    };

    const handleMouseUp = (upEvent: MouseEvent) => {
      const deltaHeight = upEvent.clientY - e.clientY;
      onResize(task.id, deltaHeight);
      setIsResizing(false);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const heightVal = parseInt(task.height);
  const isCompact = heightVal < 70;

  return (
    <motion.div
      ref={setNodeRef}
      layoutId={task.id}
      className={`time-block task-card absolute rounded px-2 py-0.5 shadow-sm border border-black/5 hover:brightness-110 transition-all overflow-hidden ${task.color.startsWith("bg-") ? task.color : task.color.replace("border-l-", "bg-")} text-white ${isDraggingOriginal ? "cursor-grabbing shadow-xl" : "cursor-grab"}`}
      style={style}
      onClick={onClick}
      {...attributes}
      {...listeners}
    >
      <div className="flex flex-col h-full justify-start py-0.5">
        <p className="text-[11px] font-bold text-white leading-tight select-none whitespace-normal break-words">
          {task.title}
        </p>
        <p className="text-[9px] font-medium text-white/90 whitespace-nowrap leading-none mt-1">
          {task.startTime} - {task.endTime}
        </p>
      </div>

      {/* Resize Handle */}
      {task.height >= "24px" && (
        <div
          onPointerDown={handleResizeStart}
          className="absolute bottom-0 left-0 right-0 h-2 cursor-ns-resize flex items-center justify-center group/handle z-30"
        >
          <div className="w-6 h-[2px] bg-slate-300/30 rounded-full group-hover/handle:bg-slate-500/50 transition-colors" />
        </div>
      )}
    </motion.div>
  );
};

export default TimelineTask;
