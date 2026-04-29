"use client";

import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { PageHeader, SectionTitle } from "@/components/ui/PageHeader";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { agents, settings, updateSettings } = useSimulation();

  return (
    <div>
      <PageHeader
        eyebrow="CONFIGURATION"
        title="Settings"
        subtitle="Tune the simulation, agent fleet, alert thresholds, and mission control layout."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle>Theme</SectionTitle>
          <Row
            label="Color theme"
            help="Default mission control palette is locked to the 'Cinematic' dark theme."
          >
            <Pill active>Cinematic Dark</Pill>
            <Pill>Stealth (soon)</Pill>
            <Pill>Aurora (soon)</Pill>
          </Row>
        </Card>

        <Card>
          <SectionTitle>Simulation</SectionTitle>
          <Row label="Mode">
            <ToggleButton
              active={settings.liveMode}
              onClick={() => updateSettings({ liveMode: true })}
            >
              Live
            </ToggleButton>
            <ToggleButton
              active={!settings.liveMode}
              onClick={() => updateSettings({ liveMode: false })}
            >
              Paused
            </ToggleButton>
          </Row>
          <Row label="Speed">
            {(["slow", "normal", "fast"] as const).map((s) => (
              <ToggleButton
                key={s}
                active={settings.simulationSpeed === s}
                onClick={() => updateSettings({ simulationSpeed: s })}
              >
                {s}
              </ToggleButton>
            ))}
          </Row>
          <Row
            label="Mock / Live data"
            help="MVP runs entirely in mock mode. Live mode is reserved for future Supabase + GHL integration."
          >
            <Pill active>Mock</Pill>
            <Pill>Live (locked)</Pill>
          </Row>
        </Card>

        <Card>
          <SectionTitle>Agent Toggles</SectionTitle>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {agents.map((a) => {
              const enabled = settings.enabledAgents[a.id];
              return (
                <button
                  key={a.id}
                  onClick={() =>
                    updateSettings({
                      enabledAgents: {
                        ...settings.enabledAgents,
                        [a.id]: !enabled,
                      },
                    })
                  }
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3 py-2 transition-colors",
                    enabled
                      ? "border-cyan-400/30 bg-cyan-500/5 text-cyan-100"
                      : "border-white/10 bg-white/[0.02] text-slate-400",
                  )}
                >
                  <span className="flex items-center gap-2 text-sm">
                    <AgentIcon iconKey={a.iconKey} accent={a.accent} className="h-4 w-4" />
                    {a.shortName}
                  </span>
                  <span className="font-display text-[10px] tracking-widest">
                    {enabled ? "ONLINE" : "OFFLINE"}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card>
          <SectionTitle>Alert Thresholds</SectionTitle>
          <NumberRow
            label="Max overdue follow-ups"
            value={settings.alertThresholds.followUpsDue}
            onChange={(v) =>
              updateSettings({
                alertThresholds: { ...settings.alertThresholds, followUpsDue: v },
              })
            }
          />
          <NumberRow
            label="Queue overflow (per agent)"
            value={settings.alertThresholds.queueOverflow}
            onChange={(v) =>
              updateSettings({
                alertThresholds: { ...settings.alertThresholds, queueOverflow: v },
              })
            }
          />
        </Card>

        <Card>
          <SectionTitle>Layout</SectionTitle>
          <Row label="Mission Control layout">
            <ToggleButton
              active={settings.layout === "orbit"}
              onClick={() => updateSettings({ layout: "orbit" })}
            >
              Orbit
            </ToggleButton>
            <ToggleButton
              active={settings.layout === "grid"}
              onClick={() => updateSettings({ layout: "grid" })}
            >
              Grid
            </ToggleButton>
          </Row>
        </Card>
      </div>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass rounded-xl border border-white/5 p-5">{children}</div>
  );
}

function Row({
  label,
  help,
  children,
}: {
  label: string;
  help?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-display text-[11px] tracking-widest text-slate-300">
          {label.toUpperCase()}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
      {help && <p className="mt-2 text-[11px] text-slate-500">{help}</p>}
    </div>
  );
}

function NumberRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mb-3 last:mb-0 flex items-center justify-between gap-3">
      <span className="font-display text-[11px] tracking-widest text-slate-300">
        {label.toUpperCase()}
      </span>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-24 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-right text-sm text-slate-100 focus:border-cyan-400/40 focus:outline-none"
      />
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-md border px-3 py-1.5 font-display text-[11px] uppercase tracking-widest transition-colors",
        active
          ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
          : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200",
      )}
    >
      {children}
    </button>
  );
}

function Pill({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "rounded-md border px-3 py-1 font-display text-[11px] uppercase tracking-widest",
        active
          ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
          : "border-white/10 bg-white/[0.02] text-slate-500",
      )}
    >
      {children}
    </span>
  );
}
