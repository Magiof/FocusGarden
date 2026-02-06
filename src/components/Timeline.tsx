"use client";

import React from "react";
import { motion } from "framer-motion";

export interface Task {
  id: string;
  title: string;
  category: string;
  startTime: string;
  endTime: string;
  completed: boolean;
  color: string;
  top: string;
  left: string;
  width: string;
  height: string;
  plantType?: string;
  date: string; // YYYY-MM-DD
}

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import { snapCenterToCursor } from "@dnd-kit/modifiers";
import TimelineTask from "./timeline/TimelineTask";

export const PIXELS_PER_HOUR = 80; // 80px per hour for a clean, professional look

interface TimelineProps {
  viewMode: "day" | "week" | "month";
  onViewModeChange: (mode: "day" | "week" | "month") => void;
  tasks: Task[];
  onMoveTask: (
    id: string,
    deltaY: number,
    deltaXPercent: number,
    viewDate?: Date,
  ) => void;
  onResizeTask: (id: string, deltaHeight: number) => void;
  onTaskClick: (task: Task) => void;
  onEmptyClick?: (
    dateStr: string,
    timeStr: string,
    x: number,
    y: number,
  ) => void;
  draftTask?: Task | null;
}

const Timeline: React.FC<TimelineProps> = ({
  viewMode,
  onViewModeChange,
  tasks,
  onMoveTask,
  onResizeTask,
  onTaskClick,
  onEmptyClick,
  draftTask,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Reduced distance for more snappy feel
      },
    }),
  );

  const [activeId, setActiveId] = React.useState<string | null>(null);

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    setActiveId(null);
    if (active) {
      const gridElement = document.querySelector(".timeline-grid-area");
      if (gridElement) {
        if (viewMode === "week") {
          const dayWidth = gridElement.clientWidth / 7;
          const deltaXPercent = (delta.x / dayWidth) * 14.28;
          onMoveTask(active.id as string, delta.y, deltaXPercent, viewDate);
        } else if (viewMode === "day") {
          onMoveTask(active.id as string, delta.y, 0, viewDate); // No horizontal move in day view
        } else if (viewMode === "month") {
          const dayWidth = gridElement.clientWidth / 7;
          const deltaXPercent = (delta.x / dayWidth) * 14.28;
          onMoveTask(active.id as string, delta.y, deltaXPercent, viewDate);
        }
      }
    }
  };

  const handleGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest(".time-block")) return;
    if (activeId) return;

    if (onEmptyClick && gridRef.current) {
      const rect = gridRef.current.getBoundingClientRect();
      const offsetX = e.clientX - rect.left;
      const offsetY = e.clientY - rect.top;

      const pixelsPerHour = PIXELS_PER_HOUR;
      const hour = Math.floor(offsetY / pixelsPerHour);
      const minutes = Math.floor(
        (offsetY % pixelsPerHour) / (pixelsPerHour / 60),
      );

      const snappedMinutes = Math.round(minutes / 15) * 15;

      let finalHour = hour;
      let finalMinutes = snappedMinutes;

      if (snappedMinutes === 60) {
        finalHour += 1;
        finalMinutes = 0;
      }

      const period = finalHour >= 12 ? "PM" : "AM";
      const displayHour =
        finalHour > 12 ? finalHour - 12 : finalHour === 0 ? 12 : finalHour;
      const displayTime = `${String(displayHour).padStart(2, "0")}:${String(finalMinutes).padStart(2, "0")} ${period}`;

      let clickedDate = new Date(viewDate);
      if (viewMode === "week") {
        const dayWidth = rect.width / 7;
        const dayIndex = Math.floor(offsetX / dayWidth);
        const diff = dayIndex - viewDate.getDay();
        clickedDate.setDate(viewDate.getDate() + diff);
      } else if (viewMode === "month") {
        // For month view, we need complex coordinate matching - for now use viewDate
        // But better is to just disable empty click in month for now or implement cell matching
      }

      const dateStr = clickedDate.toISOString().split("T")[0];
      onEmptyClick(dateStr, displayTime, e.clientX, e.clientY);
    }
  };

  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [viewDate, setViewDate] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    const newDate = new Date(viewDate);
    if (viewMode === "month") {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (viewMode === "week") {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setDate(newDate.getDate() - 1);
    }
    setViewDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(viewDate);
    if (viewMode === "month") {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (viewMode === "week") {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setDate(newDate.getDate() + 1);
    }
    setViewDate(newDate);
  };

  const handleToday = () => {
    setViewDate(new Date());
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getStartDayOfMonth = (year: number, month: number) => {
    // 0 = Sunday, 1 = Monday...
    return new Date(year, month, 1).getDay();
  };

  const calculateTimeIndicatorTop = () => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();

    // Timeline starts at 00:00 AM
    const startHour = 0;
    const pixelsPerHour = PIXELS_PER_HOUR; // Denser UI like Google Calendar

    const relativeHours = hours - startHour;
    return relativeHours * pixelsPerHour + (minutes / 60) * pixelsPerHour;
  };

  const [columnWidth, setColumnWidth] = React.useState(0);
  const gridRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const updateWidth = () => {
      if (gridRef.current) {
        const width = gridRef.current.clientWidth;
        setColumnWidth(viewMode === "week" ? width / 7 : width);
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (gridRef.current) observer.observe(gridRef.current);

    window.addEventListener("resize", updateWidth);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, [viewMode]);

  const indicatorTop = calculateTimeIndicatorTop();
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const isToday =
    viewDate.getDate() === new Date().getDate() &&
    viewDate.getMonth() === new Date().getMonth() &&
    viewDate.getFullYear() === new Date().getFullYear();

  const isInCurrentWeek = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    return viewDate >= startOfWeek && viewDate <= endOfWeek;
  };

  const isInCurrentMonth = () => {
    const today = new Date();
    return (
      viewDate.getMonth() === today.getMonth() &&
      viewDate.getFullYear() === today.getFullYear()
    );
  };

  const hours = Array.from({ length: 24 }, (_, i) => {
    const hour12 = i % 12 === 0 ? 12 : i % 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour12} ${period}`;
  });
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const scrollToCurrentTime = () => {
      if (
        scrollContainerRef.current &&
        indicatorTop !== null &&
        viewMode !== "month"
      ) {
        const scrollPos = Math.max(0, indicatorTop - 150);
        scrollContainerRef.current.scrollTo({
          top: scrollPos,
          behavior: "auto",
        });
      }
    };

    // Scroll slightly after viewMode changes to ensure layout is ready
    const timer = setTimeout(scrollToCurrentTime, 100);
    return () => clearTimeout(timer);
  }, [viewMode, indicatorTop === null]);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-8 pb-32 lg:pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-6 lg:mb-8">
        <div className="flex flex-col gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-3">
            <div className="flex items-center glass-effect rounded-xl p-1 shadow-sm border border-white/40">
              <button
                onClick={handlePrev}
                className="size-8 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="material-symbols-outlined text-lg">
                  chevron_left
                </span>
              </button>
              <button
                onClick={handleToday}
                className={`px-3 h-8 flex items-center justify-center rounded-lg transition-colors text-[10px] font-black uppercase tracking-widest ${
                  isToday
                    ? "bg-primary/20 text-primary"
                    : "hover:bg-white/20 text-slate-500"
                }`}
                style={{
                  color: isToday ? "" : "var(--text-secondary)",
                }}
              >
                {isToday ? "Today" : "Back to Today"}
              </button>
              <button
                onClick={handleNext}
                className="size-8 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="material-symbols-outlined text-lg">
                  chevron_right
                </span>
              </button>
            </div>
            <h2
              className="text-2xl lg:text-3xl font-black tracking-tight"
              style={{ color: "var(--text-main)" }}
            >
              {viewMode === "month"
                ? viewDate.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })
                : viewDate.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
            </h2>
          </div>
          <p
            className="font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            {viewMode === "week"
              ? isInCurrentWeek()
                ? "Current Week • Focus Progress"
                : `Week of ${viewDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} • Focus Progress`
              : viewMode === "day"
                ? isToday
                  ? "Today • Real-time Sync"
                  : `${viewDate.toLocaleDateString("en-US", { weekday: "long" })} • Focus Progress`
                : isInCurrentMonth()
                  ? "Current Month • Overview"
                  : "Monthly Overview"}
          </p>
        </div>
        <div className="flex items-center glass-effect rounded-2xl p-1 shadow-lg border border-white/40">
          {(["day", "week", "month"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => onViewModeChange(mode)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all relative z-10 ${
                viewMode === mode
                  ? "bg-white text-primary shadow-sm ring-1 ring-slate-100"
                  : "hover:bg-white/10"
              }`}
              style={{
                color: viewMode === mode ? "" : "var(--text-secondary)",
              }}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div
          ref={scrollContainerRef}
          className={`relative ${viewMode === "month" ? "h-[750px]" : "h-[650px]"} overflow-y-auto custom-scrollbar bg-white overflow-x-auto`}
        >
          <div
            className={`${viewMode === "week" ? "min-w-[600px] lg:min-w-0" : "w-full"}`}
          >
            {viewMode !== "month" && (
              <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-slate-200 bg-slate-50 sticky top-0 z-[60] h-16">
                <div className="border-r border-slate-100/30 flex flex-col items-center justify-center">
                  <span
                    className="text-[10px] font-bold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    GMT+09
                  </span>
                </div>
                {viewMode === "week" ? (
                  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day, i) => {
                      const dayDate = new Date(viewDate);
                      const currentDay = viewDate.getDay();
                      const diff = i - currentDay;
                      dayDate.setDate(viewDate.getDate() + diff);
                      const isToday =
                        dayDate.toDateString() === new Date().toDateString();

                      return (
                        <div
                          key={day}
                          className="flex flex-col items-center justify-center border-r border-slate-200"
                        >
                          <p
                            className={`text-[10px] font-bold uppercase tracking-widest leading-none mb-1 ${isToday ? "text-primary" : ""}`}
                            style={{
                              color: isToday ? "" : "var(--text-secondary)",
                            }}
                          >
                            {day}
                          </p>
                          <div
                            className={`size-8 rounded-full flex items-center justify-center transition-all ${isToday ? "bg-primary text-white shadow-lg shadow-primary/30" : ""}`}
                            style={{ color: isToday ? "" : "var(--text-main)" }}
                          >
                            <p className="text-lg font-black leading-none">
                              {dayDate.getDate()}
                            </p>
                          </div>
                        </div>
                      );
                    },
                  )
                ) : (
                  <div className="col-span-7 flex flex-col items-center justify-center bg-primary/[0.03]">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">
                      {viewDate.toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </p>
                    <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
                      <p className="text-xl font-black">{viewDate.getDate()}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
            {viewMode === "month" ? (
              <div className="grid grid-cols-7 grid-rows-5 h-full relative timeline-grid-area">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="p-4 border-b border-r border-slate-100/30 text-center bg-white/5"
                    >
                      <p
                        className="text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {day}
                      </p>
                    </div>
                  ),
                )}
                {(() => {
                  const year = viewDate.getFullYear();
                  const month = viewDate.getMonth();
                  const daysInMonth = getDaysInMonth(year, month);
                  const startDay = getStartDayOfMonth(year, month);

                  // Days from previous month
                  const prevMonthDays = getDaysInMonth(year, month - 1);
                  const leadingDays = Array.from(
                    { length: startDay },
                    (_, i) => ({
                      day: prevMonthDays - startDay + i + 1,
                      month: "prev",
                    }),
                  );

                  // Days from current month
                  const currentMonthDays = Array.from(
                    { length: daysInMonth },
                    (_, i) => ({
                      day: i + 1,
                      month: "current",
                    }),
                  );

                  // Days from next month
                  const totalFilled =
                    leadingDays.length + currentMonthDays.length;
                  const trailingDaysCount =
                    totalFilled > 35 ? 42 - totalFilled : 35 - totalFilled;
                  const trailingDays = Array.from(
                    { length: trailingDaysCount },
                    (_, i) => ({
                      day: i + 1,
                      month: "next",
                    }),
                  );

                  return [
                    ...leadingDays,
                    ...currentMonthDays,
                    ...trailingDays,
                  ].map((dateObj, i) => {
                    const isToday =
                      dateObj.month === "current" &&
                      dateObj.day === new Date().getDate() &&
                      month === new Date().getMonth() &&
                      year === new Date().getFullYear();

                    const isCurrentMonth = dateObj.month === "current";

                    return (
                      <div
                        key={`${dateObj.month}-${dateObj.day}-${i}`}
                        className={`border-b border-r border-slate-50/10 p-2 min-h-[120px] hover:bg-white/10 transition-colors ${!isCurrentMonth ? "opacity-30 bg-black/5" : ""}`}
                      >
                        <div className="flex justify-between items-start">
                          <span
                            className={`size-6 flex items-center justify-center rounded-full text-xs font-bold ${isToday ? "bg-primary text-white shadow-md shadow-primary/20" : ""}`}
                            style={{
                              color: isToday
                                ? ""
                                : isCurrentMonth
                                  ? "var(--text-main)"
                                  : "var(--text-secondary)",
                            }}
                          >
                            {dateObj.day}
                          </span>
                        </div>

                        {/* Simplified Task Tags for Month View */}
                        <div className="mt-2 space-y-1">
                          {isCurrentMonth &&
                            tasks
                              .filter((t) => {
                                // Create date string consistently using local time
                                const cellYear = year;
                                let cellMonth = month;
                                let cellDay = dateObj.day;

                                if (dateObj.month === "prev") {
                                  cellMonth = month - 1;
                                  if (cellMonth < 0) cellMonth = 11;
                                }
                                if (dateObj.month === "next") {
                                  cellMonth = month + 1;
                                  if (cellMonth > 11) cellMonth = 0;
                                }

                                // Format date string as YYYY-MM-DD in local time
                                const cellDateStr = `${cellYear}-${String(cellMonth + 1).padStart(2, "0")}-${String(cellDay).padStart(2, "0")}`;
                                return t.date === cellDateStr;
                              })
                              .slice(0, 2)
                              .map((t) => (
                                <div
                                  key={t.id}
                                  className={`text-[9px] font-bold p-1 px-1.5 rounded-md border-l-2 bg-white/60 shadow-sm ${t.color.startsWith("bg-") ? t.color.replace("bg-", "border-").replace("500", "400") : t.color.replace("500", "400")} truncate`}
                                  style={{ color: "var(--text-main)" }}
                                >
                                  {t.title}
                                </div>
                              ))}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              >
                <div className="calendar-grid min-h-full">
                  <div className="flex flex-col">
                    {hours.map((hour) => (
                      <div
                        key={hour}
                        className="h-[60px] border-b border-r border-slate-100/30 flex items-start justify-end pr-2 pt-0 text-[10px] font-medium"
                        style={{
                          color: "var(--text-secondary)",
                          height: `${PIXELS_PER_HOUR}px`,
                        }}
                      >
                        <span
                          className="-translate-y-1/2 px-1 text-[11px] text-slate-400 font-medium"
                          style={{ backgroundColor: "white" }}
                        >
                          {hour === "12 AM" ? "" : hour}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    ref={gridRef}
                    onClick={handleGridClick}
                    className={`${viewMode === "week" ? "col-span-7 grid grid-cols-7" : "col-span-7"} relative timeline-grid-area cursor-pointer`}
                  >
                    <div className="absolute inset-0 pointer-events-none">
                      {hours.map((hour) => (
                        <div
                          key={hour}
                          className="border-b border-slate-100/10"
                          style={{ height: `${PIXELS_PER_HOUR}px` }}
                        ></div>
                      ))}
                    </div>

                    {viewMode === "week" &&
                      [...Array(7)].map((_, i) => (
                        <div
                          key={i}
                          className={`border-r border-slate-100/10 ${i === currentTime.getDay() ? "bg-primary/[0.03]" : ""}`}
                        ></div>
                      ))}

                    {tasks
                      .filter((task) => {
                        if (viewMode === "week") {
                          // For week view, we check if the task's date falls within the 7-day range of viewDate's week
                          const startOfWeek = new Date(viewDate);
                          startOfWeek.setDate(
                            viewDate.getDate() - viewDate.getDay(),
                          );
                          const endOfWeek = new Date(startOfWeek);
                          endOfWeek.setDate(startOfWeek.getDate() + 6);

                          const taskDate = new Date(task.date);
                          // Reset times for date comparison
                          startOfWeek.setHours(0, 0, 0, 0);
                          endOfWeek.setHours(23, 59, 59, 999);
                          taskDate.setHours(12, 0, 0, 0);

                          return (
                            taskDate >= startOfWeek && taskDate <= endOfWeek
                          );
                        }
                        if (viewMode === "day") {
                          const viewDayStr = viewDate
                            .toISOString()
                            .split("T")[0];
                          return task.date === viewDayStr;
                        }
                        return true;
                      })
                      .map((task) => {
                        const taskStyle =
                          viewMode === "day"
                            ? { ...task, left: "2%", width: "96%" }
                            : task;
                        return (
                          <TimelineTask
                            key={task.id}
                            task={taskStyle}
                            onResize={onResizeTask}
                            isDraggingOriginal={activeId === task.id}
                            onClick={() => onTaskClick(task)}
                          />
                        );
                      })}

                    {draftTask && (
                      <div
                        className="absolute z-20 pointer-events-none opacity-60"
                        style={{
                          top: draftTask.top,
                          left: draftTask.left,
                          width: draftTask.width,
                          height: draftTask.height,
                        }}
                      >
                        <div
                          className={`w-full h-full rounded-lg border-2 border-dashed border-primary bg-primary/10 flex flex-col p-2 overflow-hidden`}
                        >
                          <span className="text-[10px] font-bold text-primary truncate">
                            (No title)
                          </span>
                          <span className="text-[8px] font-medium text-primary/70">
                            {draftTask.startTime} - {draftTask.endTime}
                          </span>
                        </div>
                      </div>
                    )}

                    <DragOverlay adjustScale={false} dropAnimation={null}>
                      {activeId ? (
                        <div style={{ width: columnWidth * 0.95 }}>
                          <TimelineTask
                            task={tasks.find((t) => t.id === activeId)!}
                            onResize={onResizeTask}
                            isOverlay
                          />
                        </div>
                      ) : null}
                    </DragOverlay>

                    {indicatorTop !== null && (
                      <div
                        className="absolute left-0 w-full z-10 flex items-center pointer-events-none"
                        style={{ top: `${indicatorTop}px` }}
                      >
                        <div className="size-2 rounded-full bg-red-500 -ml-1"></div>
                        <div className="px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-sm ml-1 select-none shadow-sm">
                          {formatTime(currentTime)}
                        </div>
                        <div className="flex-1 h-[1px] bg-red-500"></div>
                      </div>
                    )}
                  </div>
                </div>
              </DndContext>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
