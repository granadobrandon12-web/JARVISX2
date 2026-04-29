export type AgentId =
  | "sales-scout"
  | "audit"
  | "content"
  | "proposal"
  | "ghl"
  | "client-success"
  | "follow-up"
  | "analytics";

export type AgentStatus =
  | "idle"
  | "thinking"
  | "working"
  | "waiting"
  | "completed"
  | "error";

export type HealthState = "healthy" | "warning" | "critical";

export type Department =
  | "Prospecting"
  | "Sales"
  | "Fulfillment"
  | "Content"
  | "Reporting"
  | "Client Success"
  | "Operations";

export type AgentRecentAction = {
  id: string;
  timestamp: string;
  description: string;
  status: AgentStatus;
};

export type Agent = {
  id: AgentId;
  name: string;
  shortName: string;
  role: string;
  description: string;
  iconKey: string;
  department: Department;
  businessArea: string;
  status: AgentStatus;
  health: HealthState;
  currentTask: string;
  currentObjective: string;
  progress: number;
  lastAction: string;
  queueCount: number;
  completedToday: number;
  errorCount: number;
  uptimePct: number;
  efficiency: number;
  performanceScore: number;
  alert?: string;
  pendingQueue: string[];
  recentOutputs: string[];
  recentActions: AgentRecentAction[];
  accent: "cyan" | "purple" | "pink" | "blue" | "violet" | "green" | "amber";
};

export type ActivityItem = {
  id: string;
  timestamp: string;
  agentId: AgentId;
  agentName: string;
  action: string;
  status: AgentStatus;
  detail: string;
};

export type AlertSeverity = "info" | "warning" | "critical";

export type AlertItem = {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  agentId?: AgentId;
  category:
    | "Missed Follow-up"
    | "Overdue Task"
    | "Agent Error"
    | "Pipeline Bottleneck"
    | "Content Pending"
    | "Proposal Aging"
    | "Client Report Due";
  createdAt: string;
};

export type TaskStage =
  | "New Input"
  | "Assigned"
  | "In Progress"
  | "Review"
  | "Completed";

export type TaskStatus = "queued" | "active" | "review" | "completed" | "blocked";

export type Priority = "Low" | "Medium" | "High" | "Critical";

export type Task = {
  id: string;
  title: string;
  agentId: AgentId;
  department: Department;
  stage: TaskStage;
  status: TaskStatus;
  priority: Priority;
  progress: number;
  dueDate: string;
  createdAt: string;
};

export type PipelineStage =
  | "New Prospect"
  | "Audit Needed"
  | "Audit Sent"
  | "Contacted"
  | "Call Booked"
  | "Proposal Sent"
  | "Closed Won"
  | "Closed Lost"
  | "Onboarding"
  | "Active Client";

export type Prospect = {
  id: string;
  business: string;
  industry: string;
  city: string;
  stage: PipelineStage;
  owner: AgentId;
  value: number;
  lastTouch: string;
};

export type CoreMetrics = {
  activeAgents: number;
  totalAgents: number;
  tasksRunning: number;
  tasksCompletedToday: number;
  openAlerts: number;
  mrr: number;
  revenueGoal: number;
  followUpsDue: number;
  prospectsInPipeline: number;
  activeClients: number;
  systemHealth: number;
};
