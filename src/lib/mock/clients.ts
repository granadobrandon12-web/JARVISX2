export type ClientRecord = {
  id: string;
  name: string;
  industry: string;
  city: string;
  tier: "Starter" | "Growth" | "Custom";
  monthlyValue: number;
  health: "healthy" | "warning" | "critical";
  callsRecovered30d: number;
  reviewsAdded30d: number;
  reportStatus: "Drafted" | "Sent" | "Pending";
  startedAt: string;
};

export const clients: ClientRecord[] = [
  {
    id: "c-001",
    name: "Lone Star Lawn Care",
    industry: "Landscaping",
    city: "Austin, TX",
    tier: "Growth",
    monthlyValue: 1400,
    health: "healthy",
    callsRecovered30d: 38,
    reviewsAdded30d: 21,
    reportStatus: "Drafted",
    startedAt: "Feb 2026",
  },
  {
    id: "c-002",
    name: "Brick & Beam Roofing",
    industry: "Roofing",
    city: "Houston, TX",
    tier: "Custom",
    monthlyValue: 2400,
    health: "warning",
    callsRecovered30d: 51,
    reviewsAdded30d: 14,
    reportStatus: "Pending",
    startedAt: "Jan 2026",
  },
  {
    id: "c-003",
    name: "Apex Auto Spa",
    industry: "Auto Detailing",
    city: "Plano, TX",
    tier: "Starter",
    monthlyValue: 800,
    health: "healthy",
    callsRecovered30d: 22,
    reviewsAdded30d: 12,
    reportStatus: "Sent",
    startedAt: "Mar 2026",
  },
  {
    id: "c-004",
    name: "Highline Glass Pros",
    industry: "Glass",
    city: "Seattle, WA",
    tier: "Growth",
    monthlyValue: 1700,
    health: "healthy",
    callsRecovered30d: 27,
    reviewsAdded30d: 17,
    reportStatus: "Sent",
    startedAt: "Dec 2025",
  },
  {
    id: "c-005",
    name: "Verde Tree Services",
    industry: "Tree Service",
    city: "Phoenix, AZ",
    tier: "Growth",
    monthlyValue: 1500,
    health: "warning",
    callsRecovered30d: 18,
    reviewsAdded30d: 9,
    reportStatus: "Drafted",
    startedAt: "Mar 2026",
  },
];
