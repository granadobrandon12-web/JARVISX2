"use client";

import { useEffect } from "react";
import {
  CheckCircle2,
  ClipboardList,
  FileSignature,
  Pause,
  Play,
  ScrollText,
  X,
  Zap,
} from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { AgentIcon } from "./AgentIcon";
import { HealthBadge, StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

export function AgentDetailPanel() {
  const { agents, selectedAgentId, setSelectedAgentId, togglePauseAgent } =
    useSimulation();
  const agent = agents.find((a) => a.id === selectedAgentId);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAgentId(null);
    };
    if (selectedAgentId) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [selectedAgentId, setSelectedAgentId]);

  if (!agent) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-black/60 backdrop-blur-sm"
      onClick={() => setSelectedAgentId(null)}
    >
      <div
        className="glass-strong relative flex h-full w-full max-w-2xl flex-col border-l border-white/10 shadow-glow-purple"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-neon-line"
        />

        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-start gap-4">
            <div
              className={cn(
                "relative flex h-14 w-14 items-center justify-center rounded-xl border bg-white/[0.03]",
                agent.accent === "cyan" && "border-cyan-400/40",
                agent.accent === "purple" && "border-purple-400/40",
                agent.accent === "pink" && "border-pink-400/40",
                agent.accent === "blue" && "border-blue-400/40",
                agent.accent === "violet" && "border-violet-400/40",
                agent.accent === "green" && "border-emerald-400/40",
                agent.accent === "amber" && "border-amber-400/40",
              )}
            >
              <span
                aria-hidden
                className="absolute inset-0 animate-ping-soft rounded-xl border border-white/15 opacity-30"
              />
              <AgentIcon iconKey={agent.iconKey} accent={agent.accent} className="h-7 w-7" />
            </div>
            <div>
              <div className="font-display text-lg tracking-wide text-slate-100">
                {agent.name}
              </div>
              <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
                {agent.role} · {agent.department}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={agent.status} />
                <HealthBadge health={agent.health} />
                <span className="rounded-full border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[10px] uppercase tracking-widest text-slate-300">
                  {agent.businessArea}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedAgentId(null)}
            className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-200"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat label="Performance" value={`${agent.performanceScore}`} accent="cyan" />
            <Stat label="Efficiency" value={`${agent.efficiency}%`} accent="purple" />
            <Stat label="Uptime" value={`${agent.uptimePct}%`} accent="green" />
            <Stat label="Completed Today" value={`${agent.completedToday}`} accent="cyan" />
            <Stat label="Queue" value={`${agent.queueCount}`} accent="amber" />
            <Stat label="Errors" value={`${agent.errorCount}`} accent="pink" />
          </div>

          <Section title="Description">
            <p className="text-sm text-slate-300">{agent.description}</p>
          </Section>

          <Section title="Current Objective">
            <div className="flex items-start gap-2 rounded-md border border-white/5 bg-white/[0.02] p-3">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <div>
                <div className="text-sm text-slate-100">{agent.currentObjective}</div>
                <div className="mt-1 text-xs text-slate-400">
                  Now: {agent.currentTask}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400"
                      style={{ width: `${agent.progress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{agent.progress}%</span>
                </div>
              </div>
            </div>
          </Section>

          <Section title="Pending Queue">
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {agent.pendingQueue.map((q, i) => (
                <li
                  key={i}
                  className="rounded-md border border-white/5 bg-white/[0.02] px-3 py-2 text-xs text-slate-300"
                >
                  ›  {q}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Recent Outputs">
            <ul className="space-y-1.5">
              {agent.recentOutputs.map((o, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 rounded-md border border-emerald-500/10 bg-emerald-500/[0.04] px-3 py-2 text-xs text-emerald-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                  {o}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Last 10 Actions">
            <ol className="relative space-y-2 border-l border-white/10 pl-4">
              {agent.recentActions.map((a) => (
                <li key={a.id} className="relative">
                  <span className="absolute -left-[19px] top-1 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="font-mono">{a.timestamp}</span>
                    <StatusBadge status={a.status} />
                  </div>
                  <div className="text-sm text-slate-200">{a.description}</div>
                </li>
              ))}
            </ol>
          </Section>

          {agent.alert && (
            <Section title="Active Alert">
              <div className="rounded-md border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs text-amber-200">
                {agent.alert}
              </div>
            </Section>
          )}
        </div>

        {/* Action bar */}
        <div className="border-t border-white/10 bg-black/30 px-6 py-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            <ActionButton icon={ScrollText} label="View Outputs" />
            <ActionButton icon={ClipboardList} label="Assign Task" />
            <ActionButton
              icon={agent.status === "waiting" ? Play : Pause}
              label={agent.status === "waiting" ? "Resume" : "Pause"}
              onClick={() => togglePauseAgent(agent.id)}
            />
            <ActionButton icon={FileSignature} label="Open Logs" />
            <ActionButton icon={Zap} label="Trigger Run" accent="cyan" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <div className="font-display text-[10px] tracking-[0.25em] text-slate-400">
        {title.toUpperCase()}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "cyan" | "purple" | "green" | "amber" | "pink";
}) {
  const map: Record<string, string> = {
    cyan: "text-cyan-200",
    purple: "text-purple-200",
    green: "text-emerald-200",
    amber: "text-amber-200",
    pink: "text-pink-200",
  };
  return (
    <div className="glass rounded-md border border-white/5 px-3 py-2">
      <div className="font-display text-[9px] tracking-[0.2em] text-slate-400">
        {label.toUpperCase()}
      </div>
      <div className={cn("mt-0.5 font-display text-lg", map[accent])}>{value}</div>
    </div>
  );
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick?: () => void;
  accent?: "cyan";
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-2 rounded-md border bg-white/[0.02] px-3 py-2 font-display text-[10px] tracking-widest transition-colors",
        accent === "cyan"
          ? "border-cyan-400/30 text-cyan-200 hover:border-cyan-300/60 hover:bg-cyan-500/10"
          : "border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/[0.05]",
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label.toUpperCase()}
    </button>
  );
}
