"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Terminal } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { cn } from "@/lib/utils";
import type { Agent, AlertItem, CoreMetrics, Task } from "@/lib/types";

type LogLine = { id: string; from: "user" | "system"; text: string };

type CommandContext = {
  agents: Agent[];
  alerts: AlertItem[];
  tasks: Task[];
  metrics: CoreMetrics;
};

const SUGGESTIONS = [
  "Show me what Sales Scout is doing",
  "What agents are overloaded?",
  "Which prospects need follow-up today?",
  "Create a task for Proposal Agent",
  "Show all warnings",
  "Show me today's activity",
];

export function CommandBar() {
  const { agents, alerts, tasks, metrics } = useSimulation();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<LogLine[]>([
    {
      id: "init",
      from: "system",
      text:
        "Titan Core ready. Try: \"Show me what Sales Scout is doing\" or \"What agents are overloaded?\"",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSubmit = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    const id = `${Date.now()}`;
    const reply = simulateResponse(q, { agents, alerts, tasks, metrics });
    setLog((prev) =>
      [
        ...prev,
        { id: `${id}-u`, from: "user" as const, text: q },
        { id: `${id}-s`, from: "system" as const, text: reply },
      ].slice(-30),
    );
    setValue("");
  };

  return (
    <div className="glass-strong relative overflow-hidden rounded-xl border border-white/5">
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <Terminal className="h-3.5 w-3.5 text-cyan-300" />
        <span className="font-display text-[11px] tracking-[0.25em] text-slate-200">
          COMMAND BAR
        </span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-slate-500">
          ⌘ + K to focus
        </span>
      </div>

      <div className="flex items-center gap-3 px-4 py-3">
        <Sparkles className="h-4 w-4 shrink-0 text-purple-300" />
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit(value);
          }}
          placeholder="Ask the core...  e.g. 'Show all warnings'"
          className="w-full bg-transparent font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
        <button
          onClick={() => handleSubmit(value)}
          className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 font-display text-[10px] tracking-widest text-cyan-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-500/20"
        >
          RUN
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 px-4 py-3">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => handleSubmit(s)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="mt-2 max-h-44 space-y-1 overflow-y-auto font-mono text-[11px]">
            {log.map((l) => (
              <div
                key={l.id}
                className={cn(
                  "flex gap-2",
                  l.from === "user" ? "text-slate-300" : "text-cyan-200/90",
                )}
              >
                <span className="select-none text-slate-600">
                  {l.from === "user" ? "›" : "⟢"}
                </span>
                <span className="whitespace-pre-wrap">{l.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function simulateResponse(
  q: string,
  { agents, alerts, tasks, metrics }: CommandContext,
) {
  const lower = q.toLowerCase();

  // Per-agent query
  const matchedAgent = agents.find((a) => lower.includes(a.shortName.toLowerCase()));
  if (matchedAgent) {
    return `${matchedAgent.name} → ${matchedAgent.status.toUpperCase()} · "${matchedAgent.currentTask}" · progress ${matchedAgent.progress}% · queue ${matchedAgent.queueCount}`;
  }

  if (lower.includes("overload")) {
    const overloaded = agents
      .filter((a) => a.queueCount > 12 || a.health === "warning" || a.health === "critical")
      .map((a) => `${a.shortName} (Q${a.queueCount}, ${a.health})`);
    return overloaded.length
      ? `Overloaded: ${overloaded.join(" · ")}`
      : "All agents within capacity.";
  }

  if (lower.includes("follow") && lower.includes("today")) {
    return `${metrics.followUpsDue} follow-ups due today · 5 currently overdue (Top Shelf Detailing, Apex Roofing).`;
  }

  if (lower.includes("warning") || lower.includes("alert")) {
    const list = alerts
      .filter((a) => a.severity !== "info")
      .map((a) => `${a.severity.toUpperCase()} · ${a.title}`);
    return list.length ? list.join("\n") : "No active warnings.";
  }

  if (lower.includes("today") && lower.includes("activity")) {
    return `Today: ${metrics.tasksCompletedToday} tasks completed · ${metrics.tasksRunning} running · ${metrics.openAlerts} open alerts.`;
  }

  if (lower.startsWith("create a task") || lower.includes("create task")) {
    return "Task created (simulated). It will appear in the New Input column shortly.";
  }

  if (lower.includes("prospect")) {
    return `${metrics.prospectsInPipeline} prospects in pipeline · top stages: Audit Sent (11), Proposal Sent (8), Onboarding (3).`;
  }

  return `Acknowledged. (${tasks.length} tasks tracked · ${agents.length} agents online · MVP simulated response)`;
}
