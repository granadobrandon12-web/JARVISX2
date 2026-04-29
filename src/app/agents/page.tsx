"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { AgentDetailPanel } from "@/components/agents/AgentDetailPanel";
import { HealthBadge, StatusBadge } from "@/components/ui/StatusBadge";
import type { Department } from "@/lib/types";
import { cn } from "@/lib/utils";

const DEPARTMENTS: (Department | "All")[] = [
  "All",
  "Prospecting",
  "Sales",
  "Fulfillment",
  "Content",
  "Reporting",
  "Client Success",
  "Operations",
];

export default function AgentsPage() {
  const { agents, setSelectedAgentId } = useSimulation();
  const [filter, setFilter] = useState<(typeof DEPARTMENTS)[number]>("All");

  const filtered = filter === "All" ? agents : agents.filter((a) => a.department === filter);

  return (
    <div>
      <PageHeader
        eyebrow="TITAN AGENTS"
        title="AI Agents"
        subtitle="Each agent is a specialist on the team. Tap a card to inspect its mission, queue, and outputs."
        actions={
          <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">
            <Filter className="h-3.5 w-3.5 text-cyan-300" />
            <span>{filtered.length} agents</span>
          </div>
        }
      />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {DEPARTMENTS.map((d) => (
          <button
            key={d}
            onClick={() => setFilter(d)}
            className={cn(
              "rounded-full border px-3 py-1 text-[11px] uppercase tracking-widest transition-colors",
              filter === d
                ? "border-cyan-400/50 bg-cyan-500/10 text-cyan-200"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200",
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((agent) => (
          <button
            key={agent.id}
            onClick={() => setSelectedAgentId(agent.id)}
            className={cn(
              "glass relative overflow-hidden rounded-xl border border-white/5 p-5 text-left transition-all hover:border-cyan-400/30 hover:shadow-glow-soft",
            )}
          >
            <div className="scan-line" aria-hidden />
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-lg border bg-white/[0.03]",
                    agent.accent === "cyan" && "border-cyan-400/40",
                    agent.accent === "purple" && "border-purple-400/40",
                    agent.accent === "pink" && "border-pink-400/40",
                    agent.accent === "blue" && "border-blue-400/40",
                    agent.accent === "violet" && "border-violet-400/40",
                    agent.accent === "green" && "border-emerald-400/40",
                    agent.accent === "amber" && "border-amber-400/40",
                  )}
                >
                  <AgentIcon iconKey={agent.iconKey} accent={agent.accent} className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-base tracking-wide text-slate-100">
                    {agent.name}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    {agent.role} · {agent.department}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <StatusBadge status={agent.status} />
                <HealthBadge health={agent.health} />
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-300 line-clamp-2">
              {agent.currentTask}
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              <Stat label="Queue" value={agent.queueCount} />
              <Stat label="Today" value={agent.completedToday} />
              <Stat label="Eff." value={`${agent.efficiency}%`} />
              <Stat label="Errors" value={agent.errorCount} accent={agent.errorCount > 0 ? "rose" : undefined} />
            </div>

            <div className="mt-3 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                  style={{ width: `${agent.progress}%` }}
                />
              </div>
              <span className="font-mono text-[10px] text-slate-400">{agent.progress}%</span>
            </div>
          </button>
        ))}
      </div>

      <AgentDetailPanel />
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string | number;
  accent?: "rose";
}) {
  return (
    <div className="rounded-md border border-white/5 bg-white/[0.02] px-2 py-1.5">
      <div className="font-display text-[9px] tracking-widest text-slate-500">
        {label.toUpperCase()}
      </div>
      <div
        className={cn(
          "font-display text-sm",
          accent === "rose" ? "text-rose-300" : "text-slate-100",
        )}
      >
        {value}
      </div>
    </div>
  );
}
