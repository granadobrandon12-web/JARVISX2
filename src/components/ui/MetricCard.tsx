"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function MetricCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = "cyan",
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  accent?: "cyan" | "purple" | "pink" | "blue" | "amber" | "green";
  className?: string;
}) {
  const accentMap: Record<string, string> = {
    cyan: "text-cyan-300 from-cyan-500/15",
    purple: "text-purple-300 from-purple-500/15",
    pink: "text-pink-300 from-pink-500/15",
    blue: "text-blue-300 from-blue-500/15",
    amber: "text-amber-300 from-amber-500/15",
    green: "text-emerald-300 from-emerald-500/15",
  };
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-lg border border-white/5 p-4",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br to-transparent opacity-60 blur-2xl",
          accentMap[accent],
        )}
      />
      <div className="flex items-center justify-between">
        <div className="font-display text-[10px] tracking-[0.2em] text-slate-400">
          {label.toUpperCase()}
        </div>
        {Icon && <Icon className={cn("h-4 w-4", accentMap[accent])} />}
      </div>
      <div className="mt-2 font-display text-2xl font-medium tracking-wide text-slate-50">
        {value}
      </div>
      {hint && <div className="mt-1 text-xs text-slate-400">{hint}</div>}
    </div>
  );
}
