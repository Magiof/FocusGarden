"use client";

import React, { useEffect, useState } from "react";

interface Firefly {
  id: number;
  top: number;
  left: number;
  animationDuration: number;
  delay: number;
  size: number;
}

export default function Fireflies() {
  const [fireflies, setFireflies] = useState<Firefly[]>([]);

  useEffect(() => {
    // Determine the number of fireflies
    const count = 20;
    const newFireflies: Firefly[] = [];

    for (let i = 0; i < count; i++) {
      newFireflies.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        animationDuration: Math.random() * 10 + 10, // 10-20s
        delay: Math.random() * 5,
        size: Math.random() * 4 + 2, // 2-6px
      });
    }

    setFireflies(newFireflies);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
      {fireflies.map((fly) => (
        <div
          key={fly.id}
          className="absolute rounded-full bg-yellow-200 opacity-60 blur-[1px] shadow-[0_0_10px_2px_rgba(253,224,71,0.6)]"
          style={{
            top: `${fly.top}%`,
            left: `${fly.left}%`,
            width: `${fly.size}px`,
            height: `${fly.size}px`,
            animation: `float ${fly.animationDuration}s infinite ease-in-out alternate`,
            animationDelay: `${fly.delay}s`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translate(
              ${Math.random() * 100 - 50}px,
              ${Math.random() * 100 - 50}px
            );
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
