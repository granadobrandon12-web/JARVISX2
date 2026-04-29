import type { PipelineStage, Prospect } from "@/lib/types";

export const pipelineStages: PipelineStage[] = [
  "New Prospect",
  "Audit Needed",
  "Audit Sent",
  "Contacted",
  "Call Booked",
  "Proposal Sent",
  "Closed Won",
  "Closed Lost",
  "Onboarding",
  "Active Client",
];

export const initialProspects: Prospect[] = [
  { id: "p-001", business: "Top Shelf Detailing", industry: "Auto Detailing", city: "Dallas, TX", stage: "Audit Needed", owner: "audit", value: 1500, lastTouch: "10m ago" },
  { id: "p-002", business: "Midland Turf Co", industry: "Landscaping", city: "Midland, TX", stage: "Proposal Sent", owner: "proposal", value: 2200, lastTouch: "32m ago" },
  { id: "p-003", business: "Apex Auto Spa", industry: "Auto Detailing", city: "Plano, TX", stage: "Onboarding", owner: "ghl", value: 1800, lastTouch: "1h ago" },
  { id: "p-004", business: "Lone Star Lawn Care", industry: "Landscaping", city: "Austin, TX", stage: "Active Client", owner: "client-success", value: 1400, lastTouch: "4h ago" },
  { id: "p-005", business: "Brick & Beam Roofing", industry: "Roofing", city: "Houston, TX", stage: "Active Client", owner: "client-success", value: 2400, lastTouch: "5h ago" },
  { id: "p-006", business: "Coastal Pressure Wash", industry: "Pressure Washing", city: "Galveston, TX", stage: "Call Booked", owner: "follow-up", value: 1100, lastTouch: "20m ago" },
  { id: "p-007", business: "Beacon HVAC", industry: "HVAC", city: "Fort Worth, TX", stage: "Audit Sent", owner: "audit", value: 1900, lastTouch: "12m ago" },
  { id: "p-008", business: "Apex Roofing", industry: "Roofing", city: "Arlington, TX", stage: "Proposal Sent", owner: "proposal", value: 2800, lastTouch: "44m ago" },
  { id: "p-009", business: "Skyline Window Pros", industry: "Window Cleaning", city: "Frisco, TX", stage: "Contacted", owner: "follow-up", value: 900, lastTouch: "55m ago" },
  { id: "p-010", business: "Granite Peak Landscapes", industry: "Landscaping", city: "Denver, CO", stage: "New Prospect", owner: "sales-scout", value: 1700, lastTouch: "8m ago" },
  { id: "p-011", business: "Steel City Movers", industry: "Moving", city: "Pittsburgh, PA", stage: "New Prospect", owner: "sales-scout", value: 1300, lastTouch: "14m ago" },
  { id: "p-012", business: "Iron Horse Plumbing", industry: "Plumbing", city: "OKC, OK", stage: "Audit Needed", owner: "audit", value: 2000, lastTouch: "9m ago" },
  { id: "p-013", business: "Shoreline Pool Care", industry: "Pool Service", city: "Tampa, FL", stage: "Audit Sent", owner: "audit", value: 1600, lastTouch: "25m ago" },
  { id: "p-014", business: "Verde Tree Services", industry: "Tree Service", city: "Phoenix, AZ", stage: "Call Booked", owner: "follow-up", value: 1500, lastTouch: "30m ago" },
  { id: "p-015", business: "Bayside Concrete Co", industry: "Concrete", city: "San Diego, CA", stage: "Closed Lost", owner: "follow-up", value: 0, lastTouch: "2d ago" },
  { id: "p-016", business: "Highline Glass Pros", industry: "Glass", city: "Seattle, WA", stage: "Closed Won", owner: "ghl", value: 2100, lastTouch: "6h ago" },
];
