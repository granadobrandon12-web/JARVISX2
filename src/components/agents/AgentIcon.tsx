"use client";

import {
  Activity,
  BarChart3,
  FileText,
  MessageSquare,
  Radar,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Agent } from "@/lib/types";

const ICON_MAP = {
  radar: Radar,
  scan: ScanLine,
  sparkles: Sparkles,
  file: FileText,
  workflow: Workflow,
  shield: ShieldCheck,
  messages: MessageSquare,
  chart: BarChart3,
  activity: Activity,
} as const;

const ACCENT_TO_TEXT: Record<NonNullable<Agent["accent"]>, string> = {
  cyan: "text-cyan-300",
  purple: "text-purple-300",
  pink: "text-pink-300",
  blue: "text-blue-300",
  violet: "text-violet-300",
  green: "text-emerald-300",
  amber: "text-amber-300",
};

export function AgentIcon({
  iconKey,
  accent = "cyan",
  className,
}: {
  iconKey: string;
  accent?: Agent["accent"];
  className?: string;
}) {
  const Icon = (ICON_MAP as Record<string, typeof Radar>)[iconKey] ?? Activity;
  return <Icon className={cn(ACCENT_TO_TEXT[accent], className)} />;
}

export const AGENT_ICON_KEYS = Object.keys(ICON_MAP);
