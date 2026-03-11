import { PageHeader } from '@/components/layout/PageHeader';
import { VelocityChart } from '@/components/reports/VelocityChart';
import { BurndownChart } from '@/components/reports/BurndownChart';
import { BreakdownChart } from '@/components/reports/BreakdownChart';
import { useSprintStore } from '@/stores/sprintStore';
import { useWorkItemStore, selectSprintItems } from '@/stores/workItemStore';
import { useUIStore } from '@/stores/uiStore';
import {
  SelectRoot, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/Select';

export function ReportsPage() {
  const { sprints } = useSprintStore();
  const store = useWorkItemStore();
  const { reportsSprintId, setReportsSprintId } = useUIStore();

  const allSprints = Object.values(sprints).sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  const selectedSprint = reportsSprintId ? sprints[reportsSprintId] : allSprints[0];
  const sprintItems = selectedSprint ? selectSprintItems(store, selectedSprint.id) : [];
  const allItems    = Object.values(store.items);

  return (
    <div className="h-full flex flex-col">
      <PageHeader
        title="Reports"
        description="Sprint velocity, burndown, and breakdowns"
        actions={
          <SelectRoot
            value={reportsSprintId ?? selectedSprint?.id ?? ''}
            onValueChange={(v) => setReportsSprintId(v)}
          >
            <SelectTrigger className="w-52">
              <SelectValue placeholder="Select sprint" />
            </SelectTrigger>
            <SelectContent>
              {allSprints.map((s) => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </SelectRoot>
        }
      />

      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Velocity */}
        <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5">
          <h3 className="text-sm font-semibold text-[--color-text-primary] mb-4">Sprint Velocity</h3>
          <VelocityChart sprints={allSprints} items={allItems} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Burndown */}
          <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5">
            <h3 className="text-sm font-semibold text-[--color-text-primary] mb-4">
              Burndown — {selectedSprint?.name ?? 'No sprint'}
            </h3>
            {selectedSprint ? (
              <BurndownChart sprint={selectedSprint} items={sprintItems} />
            ) : (
              <p className="text-sm text-[--color-text-muted] text-center py-8">Select a sprint</p>
            )}
          </div>

          {/* Breakdown */}
          <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5">
            <h3 className="text-sm font-semibold text-[--color-text-primary] mb-4">
              Item Breakdown — {selectedSprint?.name ?? 'All'}
            </h3>
            <BreakdownChart items={selectedSprint ? sprintItems : allItems} />
          </div>
        </div>
      </div>
    </div>
  );
}
