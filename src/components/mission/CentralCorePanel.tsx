"use client";

import { Activity, Box } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { formatCurrency, formatNumber } from "@/lib/utils";

export function CentralCorePanel() {
  const { metrics } = useSimulation();
  const revenuePct = Math.min(100, Math.round((metrics.mrr / metrics.revenueGoal) * 100));

  return (
    <div className="glass-strong relative flex flex-col overflow-hidden rounded-2xl border border-white/10">
      {/* Layered backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(34,211,238,0.18), transparent 55%), radial-gradient(circle at 50% 100%, rgba(168,85,247,0.18), transparent 60%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-tech-grid opacity-[0.18]" />

      {/* Title bar */}
      <div className="relative flex items-center justify-between border-b border-white/5 px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-7 w-7 items-center justify-center rounded-md border border-cyan-400/40 bg-cyan-500/10">
            <span className="absolute inset-0 animate-ping-soft rounded-md border border-cyan-400/30 opacity-50" />
            <Box className="h-4 w-4 text-cyan-300" />
          </div>
          <div>
            <div className="font-display text-xs tracking-[0.3em] text-cyan-300/90">
              TITAN CORE
            </div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">
              Mission Operations Center
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="dot animate-pulse bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.7)]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
            Online
          </span>
        </div>
      </div>

      <div className="relative grid flex-1 grid-cols-1 gap-6 p-6 lg:grid-cols-[1.1fr_1fr]">
        {/* Visual core */}
        <div className="relative flex min-h-[320px] items-center justify-center">
          <CoreVisual systemHealth={metrics.systemHealth} />
        </div>

        {/* Metrics block */}
        <div className="grid grid-cols-2 gap-3 self-center sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          <CoreStat label="Active Agents" value={`${metrics.activeAgents}/${metrics.totalAgents}`} />
          <CoreStat label="Tasks Running" value={formatNumber(metrics.tasksRunning)} />
          <CoreStat label="Completed Today" value={formatNumber(metrics.tasksCompletedToday)} />
          <CoreStat label="Open Alerts" value={formatNumber(metrics.openAlerts)} accent="pink" />
          <CoreStat label="Follow-ups Due" value={formatNumber(metrics.followUpsDue)} accent="amber" />
          <CoreStat label="Pipeline" value={formatNumber(metrics.prospectsInPipeline)} />
          <CoreStat label="Active Clients" value={formatNumber(metrics.activeClients)} accent="green" />
          <CoreStat label="System Health" value={`${metrics.systemHealth}%`} accent="green" />
          <CoreStat
            label="MRR / Goal"
            value={formatCurrency(metrics.mrr)}
            sub={
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400"
                    style={{ width: `${revenuePct}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-slate-400">{revenuePct}%</span>
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
}

function CoreStat({
  label,
  value,
  sub,
  accent = "cyan",
}: {
  label: string;
  value: string | number;
  sub?: React.ReactNode;
  accent?: "cyan" | "pink" | "amber" | "green";
}) {
  const accentMap: Record<string, string> = {
    cyan: "text-cyan-200",
    pink: "text-pink-200",
    amber: "text-amber-200",
    green: "text-emerald-200",
  };
  return (
    <div className="glass relative overflow-hidden rounded-md border border-white/5 px-3 py-2.5">
      <div className="font-display text-[9px] tracking-[0.22em] text-slate-400">
        {label.toUpperCase()}
      </div>
      <div className={`mt-1 font-display text-lg ${accentMap[accent]}`}>{value}</div>
      {sub}
    </div>
  );
}

function CoreVisual({ systemHealth }: { systemHealth: number }) {
  return (
    <div className="relative h-[280px] w-[280px] sm:h-[320px] sm:w-[320px]">
      {/* Outer rotating rings */}
      <div className="absolute inset-0 rounded-full border border-cyan-400/20 animate-spin-slow" />
      <div className="absolute inset-4 rounded-full border border-purple-400/20 animate-spin-reverse" />
      <div className="absolute inset-10 rounded-full border border-pink-400/15 animate-spin-slow" />

      {/* Tick marks */}
      <svg className="absolute inset-0" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="coreGrad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <g stroke="url(#coreGrad)" strokeOpacity="0.5">
          {Array.from({ length: 60 }).map((_, i) => {
            const angle = (i * 360) / 60;
            return (
              <line
                key={i}
                x1="100"
                y1="6"
                x2="100"
                y2={i % 5 === 0 ? "12" : "9"}
                strokeWidth={i % 5 === 0 ? 1 : 0.5}
                transform={`rotate(${angle} 100 100)`}
              />
            );
          })}
        </g>
        <circle
          cx="100"
          cy="100"
          r="62"
          fill="none"
          stroke="url(#coreGrad)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
          opacity="0.7"
        />
        <circle
          cx="100"
          cy="100"
          r="44"
          fill="none"
          stroke="url(#coreGrad)"
          strokeWidth="1.5"
          opacity="0.85"
        />
      </svg>

      {/* Core sphere */}
      <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/30 via-violet-500/30 to-pink-500/30 blur-xl" />
        <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 shadow-glow-purple">
          <Activity className="h-5 w-5 text-cyan-300" />
          <div className="mt-1 font-display text-[9px] tracking-[0.3em] text-cyan-200">
            CORE
          </div>
          <div className="font-display text-base font-semibold text-white">
            {systemHealth}%
          </div>
        </div>
      </div>

      {/* Orbital nodes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8;
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2"
            style={{
              transform: `rotate(${angle}deg) translateY(-130px)`,
            }}
          >
            <span className="block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse" />
          </div>
        );
      })}
    </div>
  );
}
