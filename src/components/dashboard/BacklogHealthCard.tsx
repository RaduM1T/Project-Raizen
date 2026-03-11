import type { WorkItem } from '@/types';
import { TYPE_CONFIG, PRIORITY_CONFIG } from '@/lib/constants';
import type { WorkItemType, Priority } from '@/types';

interface BacklogHealthCardProps {
  items: WorkItem[];
}

export function BacklogHealthCard({ items }: BacklogHealthCardProps) {
  const total = items.length;

  const byType: Record<WorkItemType, number> = {
    epic: 0, feature: 0, story: 0, task: 0, bug: 0,
  };
  const byPriority: Record<Priority, number> = {
    critical: 0, high: 0, medium: 0, low: 0,
  };

  items.forEach((i) => {
    byType[i.type]++;
    byPriority[i.priority]++;
  });

  return (
    <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5">
      <h3 className="text-sm font-semibold text-[--color-text-primary] mb-4">
        Backlog Health <span className="text-[--color-text-muted] font-normal ml-1">({total} items)</span>
      </h3>

      <div className="space-y-4">
        <div>
          <p className="text-xs text-[--color-text-muted] mb-2">By Type</p>
          <div className="space-y-1.5">
            {(Object.keys(byType) as WorkItemType[]).map((type) => {
              const count = byType[type];
              const pct = total === 0 ? 0 : (count / total) * 100;
              const { color, label } = TYPE_CONFIG[type];
              return (
                <div key={type} className="flex items-center gap-2">
                  <span className="text-xs text-[--color-text-muted] w-14">{label}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-[--color-bg-elevated] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                  <span className="text-xs text-[--color-text-muted] w-5 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs text-[--color-text-muted] mb-2">By Priority</p>
          <div className="space-y-1.5">
            {(Object.keys(byPriority) as Priority[]).map((priority) => {
              const count = byPriority[priority];
              const pct = total === 0 ? 0 : (count / total) * 100;
              const { color, label } = PRIORITY_CONFIG[priority];
              return (
                <div key={priority} className="flex items-center gap-2">
                  <span className="text-xs text-[--color-text-muted] w-14">{label}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-[--color-bg-elevated] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                  <span className="text-xs text-[--color-text-muted] w-5 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
