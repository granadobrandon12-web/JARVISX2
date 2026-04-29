"use client";

import { BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { PageHeader, SectionTitle } from "@/components/ui/PageHeader";
import { MetricCard } from "@/components/ui/MetricCard";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function ReportsPage() {
  const { agents, metrics } = useSimulation();

  const completedToday = metrics.tasksCompletedToday;
  const completedWeek = completedToday * 6 + 38;

  // Lightweight bar chart helper
  const departmentTotals = agents.reduce<Record<string, number>>((acc, a) => {
    acc[a.department] = (acc[a.department] ?? 0) + a.completedToday;
    return acc;
  }, {});
  const maxDept = Math.max(...Object.values(departmentTotals), 1);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="ANALYTICS"
        title="Reports"
        subtitle="Performance pulse across agents, departments, and revenue."
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Tasks Today" value={formatNumber(completedToday)} icon={Sparkles} accent="cyan" />
        <MetricCard label="Tasks This Week" value={formatNumber(completedWeek)} icon={TrendingUp} accent="purple" />
        <MetricCard label="MRR" value={formatCurrency(metrics.mrr)} icon={BarChart3} accent="green" hint={`Goal ${formatCurrency(metrics.revenueGoal)}`} />
        <MetricCard label="Pipeline" value={formatNumber(metrics.prospectsInPipeline)} icon={TrendingUp} accent="pink" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass rounded-xl border border-white/5 p-5">
          <SectionTitle>Agent Performance</SectionTitle>
          <ul className="space-y-2.5">
            {[...agents]
              .sort((a, b) => b.performanceScore - a.performanceScore)
              .map((a) => (
                <li key={a.id} className="flex items-center gap-3">
                  <AgentIcon iconKey={a.iconKey} accent={a.accent} className="h-4 w-4" />
                  <span className="w-32 truncate text-xs text-slate-200">{a.shortName}</span>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400"
                      style={{ width: `${a.performanceScore}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-[11px] text-slate-400">
                    {a.performanceScore}
                  </span>
                </li>
              ))}
          </ul>
        </div>

        <div className="glass rounded-xl border border-white/5 p-5">
          <SectionTitle>Department Throughput (today)</SectionTitle>
          <ul className="space-y-2.5">
            {Object.entries(departmentTotals).map(([dept, count]) => (
              <li key={dept} className="flex items-center gap-3">
                <span className="w-32 truncate text-xs text-slate-200">{dept}</span>
                <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
                    style={{ width: `${(count / maxDept) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] text-slate-400">
                  {count}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-xl border border-white/5 p-5">
          <SectionTitle>Operational Snapshot</SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            <Snapshot label="Prospecting Output (today)" value={`${agents.find((a) => a.id === "sales-scout")?.completedToday ?? 0} prospects`} />
            <Snapshot label="Audit Output (today)" value={`${agents.find((a) => a.id === "audit")?.completedToday ?? 0} audits`} />
            <Snapshot label="Proposal Output (today)" value={`${agents.find((a) => a.id === "proposal")?.completedToday ?? 0} proposals`} />
            <Snapshot label="Follow-up Completion" value={`${Math.min(99, 60 + (agents.find((a) => a.id === "follow-up")?.completedToday ?? 0))}%`} />
            <Snapshot label="Client Reporting Completion" value={`${Math.min(99, 50 + (agents.find((a) => a.id === "client-success")?.completedToday ?? 0) * 6)}%`} />
            <Snapshot label="Open Alerts" value={`${metrics.openAlerts}`} />
          </div>
        </div>

        <div className="glass rounded-xl border border-white/5 p-5">
          <SectionTitle>Revenue</SectionTitle>
          <div className="flex flex-col gap-2">
            <div className="text-xs text-slate-400">MRR vs Goal</div>
            <div className="relative h-3 overflow-hidden rounded-full bg-white/[0.04]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400"
                style={{ width: `${Math.min(100, (metrics.mrr / metrics.revenueGoal) * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>{formatCurrency(metrics.mrr)} current</span>
              <span>{formatCurrency(metrics.revenueGoal)} goal</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Snapshot label="Active Clients" value={metrics.activeClients} />
              <Snapshot label="ARPU (est)" value={formatCurrency(Math.round(metrics.mrr / Math.max(1, metrics.activeClients)))} />
              <Snapshot label="Forecast Mo." value={formatCurrency(metrics.mrr + 2400)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Snapshot({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border border-white/5 bg-white/[0.02] p-3">
      <div className="font-display text-[9px] tracking-widest text-slate-400">
        {label.toUpperCase()}
      </div>
      <div className="mt-1 font-display text-base text-slate-100">{value}</div>
    </div>
  );
}
