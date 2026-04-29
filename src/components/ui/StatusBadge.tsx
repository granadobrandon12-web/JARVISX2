"use client";

import { cn } from "@/lib/utils";
import type { AgentStatus, AlertSeverity, HealthState } from "@/lib/types";

const STATUS_STYLES: Record<AgentStatus, { dot: string; text: string; ring: string }> = {
  idle: { dot: "bg-slate-400", text: "text-slate-300", ring: "ring-slate-400/30" },
  thinking: {
    dot: "bg-cyan-400 animate-pulse",
    text: "text-cyan-300",
    ring: "ring-cyan-400/30",
  },
  working: {
    dot: "bg-emerald-400 animate-pulse",
    text: "text-emerald-300",
    ring: "ring-emerald-400/30",
  },
  waiting: {
    dot: "bg-amber-400 animate-pulse",
    text: "text-amber-300",
    ring: "ring-amber-400/30",
  },
  completed: {
    dot: "bg-emerald-400",
    text: "text-emerald-300",
    ring: "ring-emerald-400/30",
  },
  error: {
    dot: "bg-rose-400 animate-pulse",
    text: "text-rose-300",
    ring: "ring-rose-400/30",
  },
};

const HEALTH_STYLES: Record<HealthState, { text: string; bg: string }> = {
  healthy: { text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-500/20" },
  warning: { text: "text-amber-300", bg: "bg-amber-500/10 border-amber-500/20" },
  critical: { text: "text-rose-300", bg: "bg-rose-500/10 border-rose-500/20" },
};

const SEVERITY_STYLES: Record<AlertSeverity, { text: string; bg: string }> = {
  info: { text: "text-cyan-300", bg: "bg-cyan-500/10 border-cyan-500/20" },
  warning: { text: "text-amber-300", bg: "bg-amber-500/10 border-amber-500/25" },
  critical: { text: "text-rose-300", bg: "bg-rose-500/10 border-rose-500/30" },
};

export function StatusBadge({
  status,
  className,
}: {
  status: AgentStatus;
  className?: string;
}) {
  const s = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/5 bg-white/[0.02] px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest ring-1",
        s.text,
        s.ring,
        className,
      )}
    >
      <span className={cn("dot", s.dot)} />
      {status}
    </span>
  );
}

export function HealthBadge({
  health,
  className,
}: {
  health: HealthState;
  className?: string;
}) {
  const s = HEALTH_STYLES[health];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest",
        s.text,
        s.bg,
        className,
      )}
    >
      {health}
    </span>
  );
}

export function SeverityBadge({
  severity,
  className,
}: {
  severity: AlertSeverity;
  className?: string;
}) {
  const s = SEVERITY_STYLES[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest",
        s.text,
        s.bg,
        className,
      )}
    >
      {severity}
    </span>
  );
}
