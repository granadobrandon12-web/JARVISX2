import type { AlertItem } from "@/lib/types";

export const initialAlerts: AlertItem[] = [
  {
    id: "al-001",
    severity: "critical",
    title: "5 follow-ups overdue",
    message:
      "Follow-Up Agent flagged 5 prospects past SLA. Top: Top Shelf Detailing, Apex Roofing.",
    agentId: "follow-up",
    category: "Missed Follow-up",
    createdAt: "10:36",
  },
  {
    id: "al-002",
    severity: "warning",
    title: "Proposal queue aging",
    message: "3 proposals waiting > 36h. Bottleneck risk in Sales pipeline.",
    agentId: "proposal",
    category: "Proposal Aging",
    createdAt: "10:44",
  },
  {
    id: "al-003",
    severity: "warning",
    title: "Monthly reports due",
    message: "Brick & Beam Roofing and Lone Star Lawn drafts not yet started.",
    agentId: "client-success",
    category: "Client Report Due",
    createdAt: "10:30",
  },
  {
    id: "al-004",
    severity: "info",
    title: "Content cadence on track",
    message: "6 posts queued · 4 published today · 2 awaiting approval.",
    agentId: "content",
    category: "Content Pending",
    createdAt: "10:18",
  },
  {
    id: "al-005",
    severity: "warning",
    title: "Pipeline bottleneck · Audit Sent",
    message: "11 prospects parked at Audit Sent for > 48h.",
    agentId: "audit",
    category: "Pipeline Bottleneck",
    createdAt: "10:09",
  },
  {
    id: "al-006",
    severity: "info",
    title: "Sales Scout streak +18% WoW",
    message: "Throughput up vs last week · ICP scores trending higher.",
    agentId: "analytics",
    category: "Overdue Task",
    createdAt: "10:01",
  },
];
