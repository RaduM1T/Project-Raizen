import { PageHeader } from '@/components/layout/PageHeader';
import { ActiveSprintSummary } from '@/components/dashboard/ActiveSprintSummary';
import { TeamWorkload } from '@/components/dashboard/TeamWorkload';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { BacklogHealthCard } from '@/components/dashboard/BacklogHealthCard';
import { useSprintStore } from '@/stores/sprintStore';
import { useWorkItemStore, selectBacklogItems, selectSprintItems } from '@/stores/workItemStore';

export function DashboardPage() {
  const { sprints, activeSprintId } = useSprintStore();
  const store = useWorkItemStore();
  const activeSprint = activeSprintId ? sprints[activeSprintId] : null;
  const activeItems  = activeSprintId ? selectSprintItems(store, activeSprintId) : [];
  const backlogItems = selectBacklogItems(store);
  const allItems = Object.values(store.items);

  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Dashboard" description="Overview of your team's current work" />
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {activeSprint ? (
          <ActiveSprintSummary sprint={activeSprint} items={activeItems} />
        ) : (
          <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5 text-center">
            <p className="text-sm text-[--color-text-muted]">No active sprint. Go to Sprints to activate one.</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BacklogHealthCard items={backlogItems} />
          </div>
          <TeamWorkload items={allItems} />
        </div>

        <ActivityFeed />
      </div>
    </div>
  );
}
