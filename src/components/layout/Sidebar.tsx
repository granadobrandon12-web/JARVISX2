"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Box,
  Cpu,
  Crosshair,
  GitBranch,
  LayoutDashboard,
  ListChecks,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Mission Control", icon: LayoutDashboard, primary: true },
  { href: "/agents", label: "Agents", icon: Cpu },
  { href: "/activity", label: "Activity Feed", icon: Activity },
  { href: "/tasks", label: "Tasks", icon: ListChecks },
  { href: "/pipeline", label: "Pipeline", icon: GitBranch },
  { href: "/prospects", label: "Prospects", icon: Crosshair },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
      <div className="glass-strong relative flex h-full flex-col border-r border-white/5">
        <div className="flex items-center gap-3 px-5 py-6">
          <div className="relative">
            <div className="absolute inset-0 animate-glow-pulse rounded-md" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-md border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
              <Box className="h-5 w-5 text-cyan-300" />
            </div>
          </div>
          <div>
            <div className="font-display text-sm tracking-[0.18em] text-slate-200">
              TITAN
            </div>
            <div className="font-display text-[10px] tracking-[0.3em] text-cyan-300/80">
              MISSION CONTROL
            </div>
          </div>
        </div>

        <div className="px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>

        <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all duration-200",
                  active
                    ? "bg-gradient-to-r from-cyan-500/15 via-purple-500/10 to-transparent text-white shadow-glow-soft"
                    : "text-slate-400 hover:bg-white/[0.03] hover:text-slate-100",
                  item.primary && !active && "text-cyan-200/80",
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-6 w-[2px] -translate-y-1/2 rounded-r bg-gradient-to-b from-cyan-400 to-purple-400 shadow-glow-cyan" />
                )}
                <Icon
                  className={cn(
                    "h-4 w-4 transition-colors",
                    active ? "text-cyan-300" : "group-hover:text-cyan-300",
                  )}
                />
                <span
                  className={cn(
                    "tracking-wide",
                    active && "font-display tracking-[0.12em]",
                  )}
                >
                  {item.label}
                </span>
                {item.primary && (
                  <span className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-glow-cyan" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 pb-5">
          <div className="glass rounded-lg border border-white/5 p-4">
            <div className="font-display text-[10px] tracking-[0.25em] text-slate-400">
              SYSTEM
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="dot animate-pulse bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
              <span className="text-xs text-slate-300">All systems nominal</span>
            </div>
            <div className="mt-3 text-[10px] uppercase tracking-widest text-slate-500">
              Titan Automation · v0.1
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
