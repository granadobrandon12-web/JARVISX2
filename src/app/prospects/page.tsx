"use client";

import { useMemo, useState } from "react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { initialProspects } from "@/lib/mock/pipeline";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { AgentDetailPanel } from "@/components/agents/AgentDetailPanel";
import { formatCurrency } from "@/lib/utils";

export default function ProspectsPage() {
  const { agents, setSelectedAgentId } = useSimulation();
  const [search, setSearch] = useState("");
  const agentMap = useMemo(
    () => Object.fromEntries(agents.map((a) => [a.id, a])),
    [agents],
  );

  const filtered = initialProspects.filter(
    (p) =>
      !search ||
      [p.business, p.industry, p.city, p.stage]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="LEADS"
        title="Prospects"
        subtitle="Every business in the funnel — surfaced and scored by Sales Scout."
        actions={
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prospects..."
            className="w-64 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none"
          />
        }
      />

      <div className="glass overflow-hidden rounded-xl border border-white/5">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr_0.8fr_0.8fr] gap-3 border-b border-white/5 px-4 py-3 font-display text-[10px] tracking-[0.18em] text-slate-400">
          <span>BUSINESS</span>
          <span>INDUSTRY</span>
          <span>CITY</span>
          <span>STAGE</span>
          <span>OWNER AGENT</span>
          <span>VALUE</span>
          <span>LAST TOUCH</span>
        </div>
        <ul>
          {filtered.map((p) => {
            const agent = agentMap[p.owner];
            return (
              <li
                key={p.id}
                onClick={() => setSelectedAgentId(p.owner)}
                className="grid cursor-pointer grid-cols-[1.6fr_1fr_1fr_1fr_1fr_0.8fr_0.8fr] items-center gap-3 border-b border-white/5 px-4 py-3 text-xs transition-colors hover:bg-white/[0.025]"
              >
                <span className="text-slate-100">{p.business}</span>
                <span className="text-slate-300">{p.industry}</span>
                <span className="text-slate-400">{p.city}</span>
                <span className="text-cyan-200">{p.stage}</span>
                <span className="flex items-center gap-2 text-slate-300">
                  <AgentIcon
                    iconKey={agent?.iconKey ?? "activity"}
                    accent={agent?.accent ?? "cyan"}
                    className="h-3.5 w-3.5"
                  />
                  {agent?.shortName}
                </span>
                <span className="font-mono text-emerald-200">{formatCurrency(p.value)}</span>
                <span className="text-slate-500">{p.lastTouch}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <AgentDetailPanel />
    </div>
  );
}
