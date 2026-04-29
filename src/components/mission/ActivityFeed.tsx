"use client";

import { useState } from "react";
import { ChevronRight, Radio } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AgentIcon } from "@/components/agents/AgentIcon";
import type { ActivityItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ActivityFeed({ limit = 12 }: { limit?: number }) {
  const { activity, agents, setSelectedAgentId } = useSimulation();
  const [openId, setOpenId] = useState<string | null>(null);
  const items = activity.slice(0, limit);
  const agentMap = Object.fromEntries(agents.map((a) => [a.id, a]));

  return (
    <div className="glass relative flex h-full flex-col overflow-hidden rounded-xl border border-white/5">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-cyan-300" />
          <span className="font-display text-[11px] tracking-[0.25em] text-slate-200">
            LIVE ACTIVITY FEED
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-emerald-300">
          <span className="dot animate-pulse bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
          streaming
        </span>
      </div>

      <div className="relative flex-1 overflow-y-auto px-2 py-2">
        {items.length === 0 && (
          <div className="p-4 text-xs text-slate-500">No activity yet.</div>
        )}
        <ul className="space-y-1.5">
          {items.map((it) => {
            const agent = agentMap[it.agentId];
            const open = openId === it.id;
            return (
              <li key={it.id}>
                <button
                  onClick={() => setOpenId(open ? null : it.id)}
                  className={cn(
                    "group w-full rounded-md border border-transparent px-2.5 py-2 text-left transition-colors hover:border-white/5 hover:bg-white/[0.025]",
                    open && "border-white/5 bg-white/[0.03]",
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5">
                      <AgentIcon
                        iconKey={agent?.iconKey ?? "activity"}
                        accent={agent?.accent ?? "cyan"}
                        className="h-3.5 w-3.5"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-slate-500">
                          {it.timestamp}
                        </span>
                        <span className="font-display text-[10px] tracking-widest text-slate-300">
                          {agent?.shortName ?? it.agentName}
                        </span>
                        <StatusBadge status={it.status} className="ml-auto" />
                      </div>
                      <div className="mt-0.5 truncate text-xs text-slate-200">
                        {it.action}
                      </div>
                      {open && (
                        <ActivityDetail item={it} onJump={() => setSelectedAgentId(it.agentId)} />
                      )}
                    </div>
                    <ChevronRight
                      className={cn(
                        "mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform",
                        open && "rotate-90",
                      )}
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function ActivityDetail({ item, onJump }: { item: ActivityItem; onJump: () => void }) {
  return (
    <div className="mt-2 rounded-md border border-white/5 bg-black/30 px-3 py-2">
      <div className="text-[11px] text-slate-300">{item.detail}</div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onJump();
        }}
        className="mt-2 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-cyan-300 hover:text-cyan-200"
      >
        Open agent →
      </button>
    </div>
  );
}
