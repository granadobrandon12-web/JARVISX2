"use client";

import { useEffect, useState } from "react";
import { Bell, Power, Wifi } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";

export function TopBar() {
  const { metrics, alerts, settings } = useSimulation();
  const [now, setNow] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const t = d.toLocaleTimeString("en-US", { hour12: false });
      setNow(t);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-30">
      <div className="glass-strong relative flex items-center justify-between border-b border-white/5 px-4 py-3 sm:px-6 lg:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-neon-line opacity-70"
        />
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 md:flex">
            <span className="dot animate-pulse bg-cyan-400 shadow-glow-cyan" />
            <span className="font-display text-[11px] tracking-[0.25em] text-cyan-200">
              {settings.liveMode ? "LIVE" : "PAUSED"}
            </span>
          </div>
          <div className="hidden h-4 w-px bg-white/10 md:block" />
          <div className="flex items-baseline gap-3">
            <span className="font-display text-xs tracking-[0.3em] text-slate-400">
              SECTOR
            </span>
            <span className="font-display text-sm tracking-[0.18em] text-slate-100">
              TITAN-CORE / 01
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-md border border-white/5 bg-white/[0.02] px-3 py-1.5 text-xs text-slate-300 sm:flex">
            <Wifi className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono">UPLINK · STABLE</span>
          </div>
          <div className="hidden items-center gap-2 rounded-md border border-white/5 bg-white/[0.02] px-3 py-1.5 text-xs text-slate-300 md:flex">
            <Power className="h-3.5 w-3.5 text-emerald-300" />
            <span className="font-mono">SYS HEALTH {metrics.systemHealth}%</span>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-pink-400/20 bg-pink-500/5 px-3 py-1.5 text-xs text-pink-200">
            <Bell className="h-3.5 w-3.5" />
            <span className="font-mono">{alerts.length} ALERTS</span>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs">
            <span className="font-mono text-slate-300">{now || "--:--:--"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
