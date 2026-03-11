import type { WorkItem } from '@/types';
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { TYPE_CONFIG, STATUS_CONFIG, PRIORITY_CONFIG } from '@/lib/constants';
import type { WorkItemType, Status, Priority } from '@/types';

interface BreakdownChartProps {
  items: WorkItem[];
}

function BarGroup<T extends string>({
  data,
  config,
}: {
  data: Record<string, number>;
  config: Record<T, { label: string; color: string }>;
}) {
  const keys = Object.keys(config) as T[];
  const max  = Math.max(1, ...keys.map((k) => data[k] ?? 0));

  return (
    <div className="space-y-2 pt-3">
      {keys.map((key) => {
        const count = data[key] ?? 0;
        const { label, color } = config[key];
        return (
          <div key={key} className="flex items-center gap-3">
            <span className="text-xs text-[--color-text-muted] w-20 text-right">{label}</span>
            <div className="flex-1 h-5 rounded bg-[--color-bg-elevated] overflow-hidden">
              <div
                className="h-full rounded flex items-center justify-end pr-2 transition-all"
                style={{ width: `${(count / max) * 100}%`, backgroundColor: color }}
              >
                {count > 0 && (
                  <span className="text-xs font-medium text-white">{count}</span>
                )}
              </div>
            </div>
            {count === 0 && (
              <span className="text-xs text-[--color-text-muted]">0</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function BreakdownChart({ items }: BreakdownChartProps) {
  const byType: Record<string, number>     = {};
  const byStatus: Record<string, number>   = {};
  const byPriority: Record<string, number> = {};

  items.forEach((i) => {
    byType[i.type]         = (byType[i.type] ?? 0) + 1;
    byStatus[i.status]     = (byStatus[i.status] ?? 0) + 1;
    byPriority[i.priority] = (byPriority[i.priority] ?? 0) + 1;
  });

  return (
    <TabsRoot defaultValue="type">
      <TabsList>
        <TabsTrigger value="type">By Type</TabsTrigger>
        <TabsTrigger value="status">By Status</TabsTrigger>
        <TabsTrigger value="priority">By Priority</TabsTrigger>
      </TabsList>
      <TabsContent value="type">
        <BarGroup<WorkItemType> data={byType} config={TYPE_CONFIG} />
      </TabsContent>
      <TabsContent value="status">
        <BarGroup<Status> data={byStatus} config={STATUS_CONFIG} />
      </TabsContent>
      <TabsContent value="priority">
        <BarGroup<Priority> data={byPriority} config={PRIORITY_CONFIG} />
      </TabsContent>
    </TabsRoot>
  );
}
