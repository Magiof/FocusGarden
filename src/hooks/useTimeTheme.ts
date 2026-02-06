"use client";

import { useState, useEffect } from "react";

export type ThemeType = "sunrise" | "day" | "sunset" | "night";

export const useTimeTheme = () => {
  const [theme, setTheme] = useState<ThemeType>("day");
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    // If user has manually selected a theme, do not auto-update
    if (isManual) return;

    const updateTheme = () => {
      const hour = new Date().getHours();

      if (hour >= 6 && hour < 10) {
        setTheme("sunrise");
      } else if (hour >= 10 && hour < 17) {
        setTheme("day");
      } else if (hour >= 17 && hour < 20) {
        setTheme("sunset");
      } else {
        setTheme("night");
      }
    };

    // Initial update
    updateTheme();

    // Update every 10 minutes (600,000ms)
    // For smoother dev experience, you could keep it at 1 min, but 10 mins was requested
    const interval = setInterval(updateTheme, 600000);

    return () => clearInterval(interval);
  }, [isManual]);

  const setManualTheme = (newTheme: ThemeType) => {
    setTheme(newTheme);
    setIsManual(true);
  };

  return {
    theme,
    isDark: theme === "night" || theme === "sunset",
    setManualTheme,
  };
};
