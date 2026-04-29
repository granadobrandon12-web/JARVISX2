"use client";

import { useMemo } from "react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { initialProspects, pipelineStages } from "@/lib/mock/pipeline";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { AgentDetailPanel } from "@/components/agents/AgentDetailPanel";
import { formatCurrency } from "@/lib/utils";

const STAGE_ACCENT: Record<string, string> = {
  "New Prospect": "border-slate-400/30 text-slate-200",
  "Audit Needed": "border-cyan-400/40 text-cyan-200",
  "Audit Sent": "border-blue-400/40 text-blue-200",
  Contacted: "border-violet-400/40 text-violet-200",
  "Call Booked": "border-purple-400/40 text-purple-200",
  "Proposal Sent": "border-pink-400/40 text-pink-200",
  "Closed Won": "border-emerald-400/40 text-emerald-200",
  "Closed Lost": "border-rose-400/40 text-rose-200",
  Onboarding: "border-amber-400/40 text-amber-200",
  "Active Client": "border-emerald-400/40 text-emerald-200",
};

export default function PipelinePage() {
  const { agents, setSelectedAgentId } = useSimulation();
  const agentMap = useMemo(
    () => Object.fromEntries(agents.map((a) => [a.id, a])),
    [agents],
  );

  const grouped = useMemo(() => {
    const map: Record<string, typeof initialProspects> = {};
    pipelineStages.forEach((s) => (map[s] = []));
    initialProspects.forEach((p) => map[p.stage].push(p));
    return map;
  }, []);

  const totalValue = initialProspects
    .filter((p) => p.stage !== "Closed Lost")
    .reduce((acc, p) => acc + p.value, 0);

  return (
    <div>
      <PageHeader
        eyebrow="GROWTH"
        title="Pipeline"
        subtitle={`Visual sales pipeline · projected value ${formatCurrency(totalValue)}`}
      />

      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max gap-3">
          {pipelineStages.map((stage) => {
            const list = grouped[stage] ?? [];
            return (
              <div key={stage} className="w-72 shrink-0">
                <div
                  className={`mb-2 rounded-md border bg-white/[0.02] px-3 py-2 ${STAGE_ACCENT[stage]}`}
                >
                  <div className="font-display text-[10px] tracking-[0.18em]">
                    {stage.toUpperCase()}
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{list.length} prospects</span>
                    <span className="font-mono">
                      {formatCurrency(list.reduce((a, p) => a + p.value, 0))}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  {list.map((p) => {
                    const agent = agentMap[p.owner];
                    return (
                      <button
                        key={p.id}
                        onClick={() => setSelectedAgentId(p.owner)}
                        className="glass relative w-full overflow-hidden rounded-lg border border-white/5 p-3 text-left transition-all hover:border-cyan-400/30 hover:shadow-glow-soft"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-slate-100">
                              {p.business}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {p.industry} · {p.city}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-display text-xs text-cyan-200">
                              {formatCurrency(p.value)}
                            </div>
                            <div className="text-[10px] text-slate-500">{p.lastTouch}</div>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400">
                          <AgentIcon
                            iconKey={agent?.iconKey ?? "activity"}
                            accent={agent?.accent ?? "cyan"}
                            className="h-3 w-3"
                          />
                          <span className="uppercase tracking-widest">
                            {agent?.shortName ?? "Unassigned"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                  {list.length === 0 && (
                    <div className="rounded-md border border-dashed border-white/5 px-3 py-4 text-center text-[10px] uppercase tracking-widest text-slate-600">
                      empty stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AgentDetailPanel />
    </div>
  );
}
