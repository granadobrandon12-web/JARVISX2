import { PageHeader } from "@/components/ui/PageHeader";
import { ActivityFeed } from "@/components/mission/ActivityFeed";
import { AgentDetailPanel } from "@/components/agents/AgentDetailPanel";

export default function ActivityPage() {
  return (
    <div>
      <PageHeader
        eyebrow="LIVE STREAM"
        title="Activity Feed"
        subtitle="Every action from every agent — live, in chronological order."
      />
      <div className="grid h-[80vh] grid-cols-1">
        <ActivityFeed limit={60} />
      </div>
      <AgentDetailPanel />
    </div>
  );
}
