"use client";

import { ArrowRight, Layers } from "lucide-react";
import { useMemo } from "react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import type { TaskStage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AgentIcon } from "@/components/agents/AgentIcon";

const STAGES: TaskStage[] = ["New Input", "Assigned", "In Progress", "Review", "Completed"];

const STAGE_ACCENT: Record<TaskStage, string> = {
  "New Input": "text-slate-300 border-slate-500/30",
  Assigned: "text-cyan-300 border-cyan-500/30",
  "In Progress": "text-purple-300 border-purple-500/30",
  Review: "text-amber-300 border-amber-500/30",
  Completed: "text-emerald-300 border-emerald-500/30",
};

export function TaskFlowBoard() {
  const { tasks, agents, setSelectedAgentId } = useSimulation();
  const agentMap = useMemo(
    () => Object.fromEntries(agents.map((a) => [a.id, a])),
    [agents],
  );

  const grouped = useMemo(() => {
    const map: Record<TaskStage, typeof tasks> = {
      "New Input": [],
      Assigned: [],
      "In Progress": [],
      Review: [],
      Completed: [],
    };
    tasks.forEach((t) => map[t.stage].push(t));
    return map;
  }, [tasks]);

  return (
    <div className="glass relative flex flex-col overflow-hidden rounded-xl border border-white/5">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-purple-300" />
          <span className="font-display text-[11px] tracking-[0.25em] text-slate-200">
            TASK FLOW
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          {tasks.length} TOTAL
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-5">
        {STAGES.map((stage, idx) => {
          const list = grouped[stage];
          return (
            <div key={stage} className="relative">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "rounded-md border px-2 py-0.5 font-display text-[10px] tracking-widest",
                    STAGE_ACCENT[stage],
                  )}
                >
                  {stage.toUpperCase()}
                </span>
                <span className="font-mono text-[10px] text-slate-400">{list.length}</span>
              </div>
              <div className="mt-2 space-y-1.5">
                {list.slice(0, 4).map((t) => {
                  const agent = agentMap[t.agentId];
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedAgentId(t.agentId)}
                      className="group w-full rounded-md border border-white/5 bg-white/[0.02] px-2 py-2 text-left transition-colors hover:border-cyan-400/30"
                    >
                      <div className="flex items-center gap-2">
                        <AgentIcon
                          iconKey={agent?.iconKey ?? "activity"}
                          accent={agent?.accent ?? "cyan"}
                          className="h-3 w-3"
                        />
                        <span className="truncate text-[11px] text-slate-200">
                          {t.title}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                          style={{ width: `${t.progress}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
                {list.length === 0 && (
                  <div className="rounded-md border border-dashed border-white/5 px-2 py-3 text-center text-[10px] uppercase tracking-widest text-slate-600">
                    empty
                  </div>
                )}
                {list.length > 4 && (
                  <div className="text-[10px] uppercase tracking-widest text-slate-500">
                    +{list.length - 4} more
                  </div>
                )}
              </div>
              {idx < STAGES.length - 1 && (
                <ArrowRight
                  aria-hidden
                  className="absolute -right-3 top-1.5 hidden h-3 w-3 text-slate-600 lg:block"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
