"use client";

import { useMemo, useState } from "react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { AgentDetailPanel } from "@/components/agents/AgentDetailPanel";
import type { Priority, TaskStage } from "@/lib/types";
import { cn } from "@/lib/utils";

const STAGES: ("All" | TaskStage)[] = [
  "All",
  "New Input",
  "Assigned",
  "In Progress",
  "Review",
  "Completed",
];

const PRIORITY_STYLES: Record<Priority, string> = {
  Low: "text-slate-300 border-slate-500/30 bg-slate-500/10",
  Medium: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
  High: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  Critical: "text-rose-300 border-rose-500/40 bg-rose-500/15",
};

export default function TasksPage() {
  const { tasks, agents, setSelectedAgentId } = useSimulation();
  const [stage, setStage] = useState<(typeof STAGES)[number]>("All");
  const [search, setSearch] = useState("");

  const agentMap = useMemo(
    () => Object.fromEntries(agents.map((a) => [a.id, a])),
    [agents],
  );

  const filtered = tasks.filter(
    (t) =>
      (stage === "All" || t.stage === stage) &&
      (!search || t.title.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <div>
      <PageHeader
        eyebrow="OPERATIONS"
        title="Tasks"
        subtitle="Every task currently flowing through the agent ecosystem."
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {STAGES.map((s) => (
            <button
              key={s}
              onClick={() => setStage(s)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] uppercase tracking-widest transition-colors",
                stage === s
                  ? "border-cyan-400/50 bg-cyan-500/10 text-cyan-200"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200",
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="ml-auto w-full rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none sm:w-72"
        />
      </div>

      <div className="glass overflow-hidden rounded-xl border border-white/5">
        <div className="grid grid-cols-[1.6fr_1fr_0.8fr_0.6fr_1fr_0.8fr_0.8fr] gap-3 border-b border-white/5 px-4 py-3 font-display text-[10px] tracking-[0.18em] text-slate-400">
          <span>TASK</span>
          <span>AGENT</span>
          <span>STAGE</span>
          <span>PRIORITY</span>
          <span>PROGRESS</span>
          <span>DEPARTMENT</span>
          <span>DUE</span>
        </div>
        <ul>
          {filtered.map((t) => {
            const agent = agentMap[t.agentId];
            return (
              <li
                key={t.id}
                className="grid cursor-pointer grid-cols-[1.6fr_1fr_0.8fr_0.6fr_1fr_0.8fr_0.8fr] items-center gap-3 border-b border-white/5 px-4 py-3 text-xs transition-colors hover:bg-white/[0.025]"
                onClick={() => setSelectedAgentId(t.agentId)}
              >
                <span className="truncate text-slate-100">{t.title}</span>
                <span className="flex items-center gap-2 text-slate-300">
                  <AgentIcon
                    iconKey={agent?.iconKey ?? "activity"}
                    accent={agent?.accent ?? "cyan"}
                    className="h-3.5 w-3.5"
                  />
                  {agent?.shortName}
                </span>
                <span className="text-slate-300">{t.stage}</span>
                <span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-widest",
                      PRIORITY_STYLES[t.priority],
                    )}
                  >
                    {t.priority}
                  </span>
                </span>
                <span className="flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                      style={{ width: `${t.progress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{t.progress}%</span>
                </span>
                <span className="text-slate-400">{t.department}</span>
                <span className="text-slate-400">{t.dueDate}</span>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-xs text-slate-500">No matching tasks.</li>
          )}
        </ul>
      </div>

      <AgentDetailPanel />
    </div>
  );
}
