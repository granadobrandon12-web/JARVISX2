"use client";

import { AlertTriangle, Loader2 } from "lucide-react";
import type { Agent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AgentIcon } from "./AgentIcon";
import { HealthBadge, StatusBadge } from "@/components/ui/StatusBadge";

const ACCENT_GLOW: Record<NonNullable<Agent["accent"]>, string> = {
  cyan: "shadow-glow-cyan",
  purple: "shadow-glow-purple",
  pink: "shadow-glow-pink",
  blue: "shadow-glow-soft",
  violet: "shadow-glow-purple",
  green: "shadow-glow-soft",
  amber: "shadow-glow-soft",
};

const ACCENT_BORDER: Record<NonNullable<Agent["accent"]>, string> = {
  cyan: "border-cyan-400/40 from-cyan-500/15",
  purple: "border-purple-400/40 from-purple-500/15",
  pink: "border-pink-400/40 from-pink-500/15",
  blue: "border-blue-400/40 from-blue-500/15",
  violet: "border-violet-400/40 from-violet-500/15",
  green: "border-emerald-400/40 from-emerald-500/15",
  amber: "border-amber-400/40 from-amber-500/15",
};

const ACCENT_PROGRESS: Record<NonNullable<Agent["accent"]>, string> = {
  cyan: "from-cyan-400 to-blue-500",
  purple: "from-purple-400 to-violet-500",
  pink: "from-pink-400 to-fuchsia-500",
  blue: "from-blue-400 to-cyan-400",
  violet: "from-violet-400 to-purple-500",
  green: "from-emerald-400 to-cyan-400",
  amber: "from-amber-400 to-orange-500",
};

export function AgentTile({
  agent,
  onClick,
  compact = false,
}: {
  agent: Agent;
  onClick?: () => void;
  compact?: boolean;
}) {
  const accentBorder = ACCENT_BORDER[agent.accent];
  const accentGlow = ACCENT_GLOW[agent.accent];
  const accentProgress = ACCENT_PROGRESS[agent.accent];
  const isWorking = agent.status === "working" || agent.status === "thinking";

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-xl border bg-gradient-to-br to-transparent p-4 text-left transition-all duration-300 hover:scale-[1.015]",
        "glass",
        accentBorder,
        isWorking && accentGlow,
      )}
    >
      {/* Scanline */}
      <div className="scan-line" aria-hidden />

      {/* Pulse border */}
      {isWorking && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 rounded-xl border opacity-60",
            agent.accent === "cyan" && "border-cyan-400/30 animate-pulse",
            agent.accent === "purple" && "border-purple-400/30 animate-pulse",
            agent.accent === "pink" && "border-pink-400/30 animate-pulse",
            agent.accent === "blue" && "border-blue-400/30 animate-pulse",
            agent.accent === "violet" && "border-violet-400/30 animate-pulse",
            agent.accent === "green" && "border-emerald-400/30 animate-pulse",
            agent.accent === "amber" && "border-amber-400/30 animate-pulse",
          )}
        />
      )}

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-md border bg-white/[0.02]",
              accentBorder,
            )}
          >
            {isWorking && (
              <span
                aria-hidden
                className="absolute inset-0 animate-ping-soft rounded-md border border-white/20 opacity-40"
              />
            )}
            <AgentIcon iconKey={agent.iconKey} accent={agent.accent} className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-sm tracking-wide text-slate-100">
              {agent.shortName}
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
              {agent.role}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <StatusBadge status={agent.status} />
          {!compact && <HealthBadge health={agent.health} />}
        </div>
      </div>

      {!compact && (
        <div className="relative mt-3 space-y-2">
          <div className="line-clamp-2 text-xs text-slate-300">
            {agent.currentTask}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
              <div
                className={cn("h-full rounded-full bg-gradient-to-r", accentProgress)}
                style={{ width: `${agent.progress}%` }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-[shimmer_1.6s_ease-in-out_infinite]"
                style={{
                  backgroundSize: "200% 100%",
                  animation: isWorking
                    ? "shimmer 2.4s linear infinite"
                    : undefined,
                }}
              />
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              {agent.progress}%
            </span>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span className="truncate pr-2">↳ {agent.lastAction}</span>
            <span className="font-mono">
              Q {agent.queueCount}
            </span>
          </div>
        </div>
      )}

      {agent.alert && (
        <div className="relative mt-3 flex items-start gap-2 rounded-md border border-amber-500/20 bg-amber-500/5 p-2">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-300" />
          <span className="text-[10px] text-amber-200">{agent.alert}</span>
        </div>
      )}

      {/* Activity dots */}
      {isWorking && !compact && (
        <div className="relative mt-3 flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                "h-1 w-1 rounded-full",
                agent.accent === "cyan" && "bg-cyan-400",
                agent.accent === "purple" && "bg-purple-400",
                agent.accent === "pink" && "bg-pink-400",
                agent.accent === "blue" && "bg-blue-400",
                agent.accent === "violet" && "bg-violet-400",
                agent.accent === "green" && "bg-emerald-400",
                agent.accent === "amber" && "bg-amber-400",
              )}
              style={{
                opacity: 0.3,
                animation: "blink 1.6s steps(2, end) infinite",
                animationDelay: `${i * 0.25}s`,
              }}
            />
          ))}
          <Loader2 className="ml-auto h-3 w-3 animate-spin text-slate-500" />
        </div>
      )}
    </button>
  );
}
