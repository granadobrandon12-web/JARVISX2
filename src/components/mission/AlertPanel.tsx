"use client";

import { AlertTriangle, ShieldAlert, X } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { SeverityBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

export function AlertPanel({ limit }: { limit?: number }) {
  const { alerts, dismissAlert } = useSimulation();
  const items = limit ? alerts.slice(0, limit) : alerts;

  return (
    <div className="glass relative flex h-full flex-col overflow-hidden rounded-xl border border-white/5">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-3.5 w-3.5 text-pink-300" />
          <span className="font-display text-[11px] tracking-[0.25em] text-slate-200">
            ALERTS
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-pink-200">
          {alerts.length} OPEN
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {items.length === 0 ? (
          <div className="p-4 text-xs text-slate-500">No active alerts. All clear.</div>
        ) : (
          <ul className="space-y-2">
            {items.map((al) => (
              <li
                key={al.id}
                className={cn(
                  "group relative rounded-md border bg-white/[0.02] p-3",
                  al.severity === "critical"
                    ? "border-rose-500/25"
                    : al.severity === "warning"
                      ? "border-amber-500/25"
                      : "border-cyan-500/20",
                )}
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className={cn(
                      "mt-0.5 h-3.5 w-3.5 shrink-0",
                      al.severity === "critical"
                        ? "text-rose-300"
                        : al.severity === "warning"
                          ? "text-amber-300"
                          : "text-cyan-300",
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-slate-500">
                        {al.createdAt}
                      </span>
                      <SeverityBadge severity={al.severity} />
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-100">
                      {al.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{al.message}</div>
                    <div className="mt-1.5 text-[10px] uppercase tracking-widest text-slate-500">
                      {al.category}
                    </div>
                  </div>
                  <button
                    onClick={() => dismissAlert(al.id)}
                    className="rounded-md p-1 text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-200"
                    aria-label="Dismiss alert"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
