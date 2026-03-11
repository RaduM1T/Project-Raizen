import type { WorkItem } from '@/types';
import { useUserStore } from '@/stores/userStore';
import { Avatar } from '@/components/ui/Avatar';

interface TeamWorkloadProps {
  items: WorkItem[];
}

export function TeamWorkload({ items }: TeamWorkloadProps) {
  const users = useUserStore((s) => s.users);

  const workload = Object.values(users).map((user) => ({
    user,
    count: items.filter((i) => i.assigneeId === user.id).length,
  })).sort((a, b) => b.count - a.count);

  const maxCount = Math.max(1, ...workload.map((w) => w.count));

  return (
    <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5">
      <h3 className="text-sm font-semibold text-[--color-text-primary] mb-4">Team Workload</h3>
      <div className="space-y-3">
        {workload.map(({ user, count }) => (
          <div key={user.id} className="flex items-center gap-3">
            <Avatar name={user.name} color={user.color} size="sm" className="shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-[--color-text-primary] truncate">{user.name}</span>
                <span className="text-xs text-[--color-text-muted] ml-2">{count}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[--color-bg-elevated] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${(count / maxCount) * 100}%`,
                    backgroundColor: user.color,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
