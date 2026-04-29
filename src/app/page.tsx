import { PageHeader, SectionTitle } from "@/components/ui/PageHeader";
import { AgentEcosystem } from "@/components/mission/AgentEcosystem";
import { ActivityFeed } from "@/components/mission/ActivityFeed";
import { AlertPanel } from "@/components/mission/AlertPanel";
import { TaskFlowBoard } from "@/components/mission/TaskFlowBoard";
import { CommandBar } from "@/components/mission/CommandBar";
import { DepartmentMap } from "@/components/mission/DepartmentMap";
import { AgentDetailPanel } from "@/components/agents/AgentDetailPanel";

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="TITAN AUTOMATION"
        title="Mission Control"
        subtitle="Live operations console — every AI agent, every task, every signal across the agency, in one room."
      />

      <CommandBar />

      <SectionTitle>Agent Ecosystem</SectionTitle>
      <AgentEcosystem />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.15fr_1fr_1fr]">
        <div className="min-h-[420px]">
          <SectionTitle>Task Flow</SectionTitle>
          <TaskFlowBoard />
        </div>
        <div className="min-h-[420px]">
          <SectionTitle>Live Activity</SectionTitle>
          <ActivityFeed limit={14} />
        </div>
        <div className="min-h-[420px]">
          <SectionTitle>Alerts</SectionTitle>
          <AlertPanel />
        </div>
      </div>

      <div>
        <SectionTitle>Departments × Agents</SectionTitle>
        <DepartmentMap />
      </div>

      <AgentDetailPanel />
    </div>
  );
}
