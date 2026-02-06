"use client";

import React from "react";

import { ThemeType } from "@/hooks/useTimeTheme";

interface SidebarProps {
  theme?: string;
  setManualTheme?: (theme: ThemeType) => void;
  onClear?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  theme = "day",
  setManualTheme,
  onClear,
}) => {
  return (
    <aside className="w-full lg:w-72 glass-effect border-r border-white/20 flex flex-col justify-between p-6 h-screen">
      <div className="flex flex-col gap-8 overflow-y-auto custom-scrollbar pr-2 relative z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="bg-primary size-9 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined text-xl">
                psychiatry
              </span>
            </div>
            <h1
              className="text-xl font-extrabold tracking-tight"
              style={{ color: "var(--text-main)" }}
            >
              FocusGarden
            </h1>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl active-tab-refraction text-primary font-bold cursor-pointer transition-all">
            <span className="material-symbols-outlined text-[22px]">
              outdoor_garden
            </span>
            <p className="text-sm">My Garden</p>
          </div>
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white/40 cursor-pointer transition-all"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="material-symbols-outlined text-[22px]">
              calendar_month
            </span>
            <p className="text-sm font-medium">Timeline</p>
          </div>
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white/40 cursor-pointer transition-all"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="material-symbols-outlined text-[22px]">
              social_leaderboard
            </span>
            <p className="text-sm font-medium">Community</p>
          </div>
        </nav>

        <div className="pt-2">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em] mb-4 ml-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Subscribed
          </p>
          <div className="flex flex-col gap-2">
            <div
              className="flex items-center justify-between px-3 py-2 rounded-xl border border-white/60 shadow-sm transition-colors"
              style={{ backgroundColor: "var(--card-bg)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="size-7 rounded-full bg-cover bg-center ring-2 ring-emerald-400/30"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCPUezo0Gv3lobwLPhM2ZnFgG9A5fZGk-AVs8hlwzF1lWPPSmzZejdFhDgUO7o5JJOsMAmsDlBrfRdeihzPPXTur6ETfu-FdvYy6ROH29jsK7QFTjX-EUd8m9yIoLQoEO89lNwLDzNQiHi0gSrggDrTUP9qLJvUB3Sv7ipWQkMlqoF_bF9104qFu0_RC7RmkoyNWcGx3QAFR83nqPH9Xu8kJQmeIFGCAqvZQX6CazHUQ10zwY71y3R2I3wIWaboNC8S9HpQsEzpwf-k")',
                  }}
                ></div>
                <p
                  className="text-xs font-bold"
                  style={{ color: "var(--text-main)" }}
                >
                  Growth Team
                </p>
              </div>
              <input
                checked
                readOnly
                className="w-4 h-4 rounded text-emerald-500 border-white/80 bg-white/50 focus:ring-emerald-500"
                type="checkbox"
              />
            </div>
            <div
              className="flex items-center justify-between px-3 py-2 rounded-xl border border-white/40 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
              style={{ backgroundColor: "var(--card-bg)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="size-7 rounded-full bg-cover bg-center ring-2 ring-purple-400/30"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9agZOJm-Y4_QvG4uKLEJWmovNbSYqvMd8nnas2myz2Wp_CtnkEjzeFl8xqbaSPS2cCmwFPzoAyYYv0IbIWQ7_CxfPs4cDvURj3AQgfPqix1fhZa_uGYl76fu069pdCpVJ5P31cSivcywoQzm8aiRaItWJaA8K8h3511Efc0UY3WwDEFaamG0BQS-NQZ-0gQ1pNWRGexx3nMEy3lUtHbaxRdQUZ8J4SuI4jOohnWlYhomct7xsoIigpRGExwoTg4KE6OCALU5_3ezO")',
                  }}
                ></div>
                <p
                  className="text-xs font-bold"
                  style={{ color: "var(--text-main)" }}
                >
                  John&apos;s DeepWork
                </p>
              </div>
              <input
                readOnly
                className="w-4 h-4 rounded text-purple-500 border-white/80 bg-white/50 focus:ring-purple-500"
                type="checkbox"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6 flex flex-col gap-3 relative z-10">
        <div className="glass-effect rounded-2xl p-1 flex gap-1 relative z-20 shadow-md border border-white/40">
          {(["sunrise", "day", "sunset", "night"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setManualTheme && setManualTheme(t)}
              className={`flex-1 py-1.5 rounded-xl flex items-center justify-center transition-all ${
                theme === t
                  ? "bg-white text-primary shadow-sm ring-1 ring-slate-100 font-bold"
                  : "hover:bg-white/40 text-slate-500"
              }`}
            >
              <span
                className={`text-[10px] font-bold ${theme === t ? "text-primary" : "text-slate-400"}`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </span>
            </button>
          ))}
        </div>

        <div
          className="flex flex-col gap-3 p-4 rounded-2xl border border-white/60 shadow-sm transition-colors"
          style={{ backgroundColor: "var(--card-bg)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="size-10 rounded-xl bg-cover bg-center shadow-md ring-2 ring-white"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEACUlJeEv6G6aAWBxPLTOogt4nS9aJ8rJI-XvF9cc_XrdmWv8Mu6cpb53nUSv6Nlwwc97hvF2SLOU5BnKIhQUD3QOpoz4qwNbVbFEB9pmUvIc7LKgN5VPuykgFKoZF3yqEHbvJIL5emrUJhnvZoQJX4sZLFrdAr7oLhfYC58ZwNhAwb4BKDn5USo4czVQI7sXEjvMXKUyInuBWdqhP52VBCkPaL92QvNQrOChERZzZm2u10NRQMSfLg4P-kJ0mUNj2hf8-k0nIfTP")',
              }}
            ></div>
            <div className="flex flex-col">
              <p
                className="text-xs font-bold truncate"
                style={{ color: "var(--text-main)" }}
              >
                Alex Morgan
              </p>
              <div className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-emerald-500"></span>
                <p
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Level 24
                </p>
              </div>
            </div>
            <button
              onClick={onClear}
              className="material-symbols-outlined ml-auto text-lg cursor-pointer hover:text-rose-500 transition-colors opacity-60 hover:opacity-100"
              style={{ color: "var(--text-secondary)" }}
              title="Reset Garden Data"
            >
              delete_sweep
            </button>
            <span
              className="material-symbols-outlined text-lg cursor-pointer hover:text-rose-500 transition-colors opacity-60 hover:opacity-100"
              style={{ color: "var(--text-secondary)" }}
            >
              power_settings_new
            </span>
          </div>
          <div className="w-full h-1 bg-slate-200/50 rounded-full overflow-hidden">
            <div className="w-[65%] h-full bg-emerald-500 xp-glow transition-all duration-1000"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
