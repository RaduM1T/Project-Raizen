import type { Sprint, WorkItem } from '@/types';
import { SprintProgress } from '@/components/sprint/SprintProgress';
import { StatusBadge } from '@/components/workItem/StatusBadge';
import { STATUS_CONFIG } from '@/lib/constants';
import type { Status } from '@/types';
import { formatDate } from '@/lib/formatters';

interface ActiveSprintSummaryProps {
  sprint: Sprint;
  items: WorkItem[];
}

const BOARD_STATUSES: Status[] = ['todo', 'in_progress', 'in_review', 'testing', 'done'];

export function ActiveSprintSummary({ sprint, items }: ActiveSprintSummaryProps) {
  const today = new Date();
  const end   = new Date(sprint.endDate);
  const daysLeft = Math.max(0, Math.ceil((end.getTime() - today.getTime()) / 86400000));

  const countByStatus: Record<string, number> = {};
  items.forEach((i) => {
    countByStatus[i.status] = (countByStatus[i.status] ?? 0) + 1;
  });

  return (
    <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-[--color-text-muted]">Active Sprint</p>
          <h3 className="text-base font-semibold text-[--color-text-primary] mt-0.5">{sprint.name}</h3>
          {sprint.goal && (
            <p className="text-xs text-[--color-text-muted] mt-1">{sprint.goal}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-[--color-text-primary]">{daysLeft}</p>
          <p className="text-xs text-[--color-text-muted]">days left</p>
          <p className="text-xs text-[--color-text-muted] mt-1">
            {formatDate(sprint.startDate)} – {formatDate(sprint.endDate)}
          </p>
        </div>
      </div>

      <SprintProgress items={items} />

      <div className="grid grid-cols-5 gap-2">
        {BOARD_STATUSES.map((status) => {
          const count = countByStatus[status] ?? 0;
          const { color } = STATUS_CONFIG[status];
          return (
            <div key={status} className="text-center p-2 rounded-md bg-[--color-bg-elevated]">
              <div className="text-lg font-bold" style={{ color }}>{count}</div>
              <StatusBadge status={status} className="text-[10px]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
