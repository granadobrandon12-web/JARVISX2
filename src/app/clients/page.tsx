"use client";

import { CheckCircle2, Star } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { clients } from "@/lib/mock/clients";
import { HealthBadge } from "@/components/ui/StatusBadge";
import { formatCurrency } from "@/lib/utils";

export default function ClientsPage() {
  const totalMRR = clients.reduce((acc, c) => acc + c.monthlyValue, 0);
  return (
    <div>
      <PageHeader
        eyebrow="CLIENT SUCCESS"
        title="Active Clients"
        subtitle={`${clients.length} clients · ${formatCurrency(totalMRR)} MRR · monitored by Client Success + Analytics agents.`}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((c) => (
          <div
            key={c.id}
            className="glass relative overflow-hidden rounded-xl border border-white/5 p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-display text-base text-slate-100">{c.name}</div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                  {c.industry} · {c.city}
                </div>
              </div>
              <HealthBadge health={c.health} />
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2 py-0.5 text-purple-200">
                {c.tier} Tier
              </span>
              <span className="font-mono text-emerald-200">
                {formatCurrency(c.monthlyValue)} / mo
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-center">
              <Stat label="Calls Recovered (30d)" value={c.callsRecovered30d} />
              <Stat label="Reviews Added (30d)" value={c.reviewsAdded30d} />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Started {c.startedAt}</span>
              <span
                className={
                  c.reportStatus === "Sent"
                    ? "flex items-center gap-1 text-emerald-300"
                    : c.reportStatus === "Drafted"
                      ? "text-cyan-300"
                      : "text-amber-300"
                }
              >
                {c.reportStatus === "Sent" && <CheckCircle2 className="h-3 w-3" />}
                {c.reportStatus === "Drafted" && <Star className="h-3 w-3" />}
                {c.reportStatus} report
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border border-white/5 bg-white/[0.02] px-3 py-2">
      <div className="font-display text-[9px] tracking-widest text-slate-400">
        {label.toUpperCase()}
      </div>
      <div className="font-display text-lg text-slate-100">{value}</div>
    </div>
  );
}
