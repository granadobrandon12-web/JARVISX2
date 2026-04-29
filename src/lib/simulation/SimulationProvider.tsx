"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ActivityItem,
  Agent,
  AgentStatus,
  AlertItem,
  CoreMetrics,
  Task,
  TaskStage,
  TaskStatus,
} from "@/lib/types";
import { initialAgents } from "@/lib/mock/agents";
import { activityTemplates, initialActivity } from "@/lib/mock/activity";
import { initialAlerts } from "@/lib/mock/alerts";
import { initialTasks } from "@/lib/mock/tasks";
import { initialCoreMetrics } from "@/lib/mock/metrics";

type Speed = "slow" | "normal" | "fast";

type Settings = {
  simulationSpeed: Speed;
  liveMode: boolean;
  enabledAgents: Record<string, boolean>;
  alertThresholds: { followUpsDue: number; queueOverflow: number };
  layout: "orbit" | "grid";
};

type SimulationState = {
  agents: Agent[];
  activity: ActivityItem[];
  alerts: AlertItem[];
  tasks: Task[];
  metrics: CoreMetrics;
  settings: Settings;
  selectedAgentId: string | null;
  setSelectedAgentId: (id: string | null) => void;
  togglePauseAgent: (id: string) => void;
  resumeAgent: (id: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  dismissAlert: (id: string) => void;
  pushActivity: (item: Omit<ActivityItem, "id" | "timestamp">) => void;
};

const SimulationContext = createContext<SimulationState | null>(null);

const DEFAULT_SETTINGS: Settings = {
  simulationSpeed: "normal",
  liveMode: true,
  enabledAgents: Object.fromEntries(initialAgents.map((a) => [a.id, true])),
  alertThresholds: { followUpsDue: 5, queueOverflow: 20 },
  layout: "orbit",
};

const STORAGE_KEY = "titan-mc-settings-v1";

const speedToInterval = (s: Speed) =>
  s === "fast" ? 1500 : s === "slow" ? 5000 : 2600;

const STATUS_PROGRESSION: AgentStatus[] = [
  "idle",
  "thinking",
  "working",
  "waiting",
  "completed",
];

const pickRandom = <T,>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const formatHHMM = (d = new Date()) =>
  `${d.getHours().toString().padStart(2, "0")}:${d
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [activity, setActivity] = useState<ActivityItem[]>(initialActivity);
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [metrics, setMetrics] = useState<CoreMetrics>(initialCoreMetrics);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const pausedRef = useRef<Record<string, boolean>>({});

  // Hydrate settings from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Settings>;
        setSettings((s) => ({ ...s, ...parsed }));
      }
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* noop */
    }
  }, [settings]);

  const pushActivity = useCallback(
    (item: Omit<ActivityItem, "id" | "timestamp">) => {
      setActivity((prev) =>
        [
          {
            ...item,
            id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            timestamp: formatHHMM(),
          },
          ...prev,
        ].slice(0, 60),
      );
    },
    [],
  );

  const tickAgent = useCallback(() => {
    setAgents((prev) =>
      prev.map((agent) => {
        if (!settings.enabledAgents[agent.id]) {
          return { ...agent, status: "idle" as AgentStatus, progress: 0 };
        }
        if (pausedRef.current[agent.id]) {
          return { ...agent, status: "waiting" as AgentStatus };
        }

        let { progress, status, completedToday, queueCount } = agent;
        const r = Math.random();

        if (status === "working" || status === "thinking") {
          progress += Math.floor(Math.random() * 14) + 4;
          if (progress >= 100) {
            progress = 100;
            status = "completed";
            completedToday += 1;
            queueCount = Math.max(0, queueCount - 1);
          } else if (r < 0.08) {
            status = "thinking";
          }
        } else if (status === "completed") {
          progress = 0;
          status = queueCount > 0 ? "thinking" : "idle";
        } else if (status === "idle") {
          if (r < 0.55) {
            status = "thinking";
            progress = Math.floor(Math.random() * 10) + 2;
          }
        } else if (status === "waiting") {
          if (r < 0.4) status = "working";
        } else if (status === "error") {
          if (r < 0.3) status = "working";
        }

        // Random rare error blip
        if (r > 0.985 && agent.health !== "critical") {
          status = "error";
        }

        return {
          ...agent,
          status,
          progress,
          completedToday,
          queueCount,
        };
      }),
    );
  }, [settings.enabledAgents]);

  const tickActivity = useCallback(() => {
    if (Math.random() > 0.6) return;
    const tpl = pickRandom(activityTemplates);
    pushActivity({
      agentId: tpl.agentId,
      agentName: tpl.agentName,
      action: tpl.action,
      detail: tpl.detail,
      status: tpl.status,
    });

    // Bump task progress occasionally
    setTasks((prev) =>
      prev.map((t) => {
        if (t.status === "completed") return t;
        if (Math.random() < 0.18) {
          const inc = Math.floor(Math.random() * 8) + 2;
          let progress = Math.min(100, t.progress + inc);
          let status: TaskStatus = t.status;
          let stage: TaskStage = t.stage;
          if (progress >= 100) {
            progress = 100;
            status = "completed";
            stage = "Completed";
          } else if (progress > 80 && status === "active") {
            status = "review";
            stage = "Review";
          } else if (progress > 10 && status === "queued") {
            status = "active";
            stage = "In Progress";
          }
          return { ...t, progress, status, stage };
        }
        return t;
      }),
    );

    setMetrics((m) => {
      const completed = Math.random() < 0.4 ? m.tasksCompletedToday + 1 : m.tasksCompletedToday;
      const running = Math.max(4, m.tasksRunning + (Math.random() < 0.5 ? 1 : -1));
      const health = Math.max(80, Math.min(99, m.systemHealth + (Math.random() < 0.5 ? 1 : -1)));
      return { ...m, tasksCompletedToday: completed, tasksRunning: running, systemHealth: health };
    });
  }, [pushActivity]);

  useEffect(() => {
    if (!settings.liveMode) return;
    const interval = speedToInterval(settings.simulationSpeed);
    const id = setInterval(() => {
      tickAgent();
      tickActivity();
    }, interval);
    return () => clearInterval(id);
  }, [settings.liveMode, settings.simulationSpeed, tickAgent, tickActivity]);

  const togglePauseAgent = useCallback((id: string) => {
    pausedRef.current[id] = !pausedRef.current[id];
    setAgents((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: pausedRef.current[id] ? "waiting" : "thinking" } : a)),
    );
  }, []);

  const resumeAgent = useCallback((id: string) => {
    pausedRef.current[id] = false;
    setAgents((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "thinking" } : a)),
    );
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((s) => ({ ...s, ...patch }));
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    setMetrics((m) => ({ ...m, openAlerts: Math.max(0, m.openAlerts - 1) }));
  }, []);

  const value = useMemo<SimulationState>(
    () => ({
      agents,
      activity,
      alerts,
      tasks,
      metrics,
      settings,
      selectedAgentId,
      setSelectedAgentId,
      togglePauseAgent,
      resumeAgent,
      updateSettings,
      dismissAlert,
      pushActivity,
    }),
    [
      agents,
      activity,
      alerts,
      tasks,
      metrics,
      settings,
      selectedAgentId,
      togglePauseAgent,
      resumeAgent,
      updateSettings,
      dismissAlert,
      pushActivity,
    ],
  );

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) throw new Error("useSimulation must be used inside SimulationProvider");
  return ctx;
}
