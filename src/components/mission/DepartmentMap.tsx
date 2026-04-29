"use client";

import { useMemo } from "react";
import {
  Cog,
  HeartPulse,
  Megaphone,
  PackageCheck,
  Telescope,
  Trophy,
  Users,
} from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { AgentIcon } from "@/components/agents/AgentIcon";
import type { Department } from "@/lib/types";
import { cn } from "@/lib/utils";

const DEPARTMENT_META: Record<Department, { icon: typeof Cog; color: string; description: string }> = {
  Prospecting: { icon: Telescope, color: "from-cyan-500/15 border-cyan-400/30 text-cyan-200", description: "Find & score local service leads" },
  Sales: { icon: Trophy, color: "from-purple-500/15 border-purple-400/30 text-purple-200", description: "Audits, proposals, follow-ups" },
  Fulfillment: { icon: PackageCheck, color: "from-blue-500/15 border-blue-400/30 text-blue-200", description: "GHL workflows & client builds" },
  Content: { icon: Megaphone, color: "from-pink-500/15 border-pink-400/30 text-pink-200", description: "Posts, ads, marketing content" },
  Reporting: { icon: HeartPulse, color: "from-emerald-500/15 border-emerald-400/30 text-emerald-200", description: "Monthly performance reports" },
  "Client Success": { icon: Users, color: "from-emerald-500/15 border-emerald-400/30 text-emerald-200", description: "Retention, updates, risk flags" },
  Operations: { icon: Cog, color: "from-slate-500/15 border-slate-400/30 text-slate-200", description: "KPIs, anomalies, system health" },
};

export function DepartmentMap() {
  const { agents, setSelectedAgentId } = useSimulation();

  const grouped = useMemo(() => {
    const map = new Map<Department, typeof agents>();
    agents.forEach((a) => {
      const current = map.get(a.department) ?? [];
      current.push(a);
      map.set(a.department, current);
    });
    return Array.from(map.entries());
  }, [agents]);

  return (
    <div className="glass relative flex flex-col overflow-hidden rounded-xl border border-white/5">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <Cog className="h-3.5 w-3.5 text-violet-300" />
          <span className="font-display text-[11px] tracking-[0.25em] text-slate-200">
            DEPARTMENT MAP
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          AGENT ↔ BUSINESS AREA
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
        {grouped.map(([dept, list]) => {
          const meta = DEPARTMENT_META[dept];
          const Icon = meta.icon;
          return (
            <div
              key={dept}
              className={cn(
                "relative overflow-hidden rounded-lg border bg-gradient-to-br to-transparent p-3",
                meta.color,
              )}
            >
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4" />
                <div>
                  <div className="font-display text-[11px] tracking-[0.18em]">
                    {dept.toUpperCase()}
                  </div>
                  <div className="text-[10px] text-slate-300/80">{meta.description}</div>
                </div>
                <span className="ml-auto font-mono text-[10px] text-slate-300/60">
                  {list.length}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {list.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedAgentId(a.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-2 py-1 text-[10px] tracking-wide text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10"
                  >
                    <AgentIcon iconKey={a.iconKey} accent={a.accent} className="h-3 w-3" />
                    {a.shortName}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
