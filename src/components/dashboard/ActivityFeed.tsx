import type { ActivityEvent } from '@/types';
import { useUserStore } from '@/stores/userStore';
import { useWorkItemStore } from '@/stores/workItemStore';
import { formatRelativeTime } from '@/lib/formatters';
import { Avatar } from '@/components/ui/Avatar';

const EVENT_LABELS: Record<ActivityEvent['type'], string> = {
  created:          'created',
  status_changed:   'changed status',
  assigned:         'was assigned',
  commented:        'commented on',
  moved_to_sprint:  'moved to sprint',
  sprint_started:   'started sprint',
  sprint_completed: 'completed sprint',
};

export function ActivityFeed() {
  const users = useUserStore((s) => s.users);
  const { activityEvents, items } = useWorkItemStore();

  const recent = activityEvents.slice(0, 20);

  return (
    <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-5">
      <h3 className="text-sm font-semibold text-[--color-text-primary] mb-4">Recent Activity</h3>

      {recent.length === 0 ? (
        <p className="text-xs text-[--color-text-muted] text-center py-4">No activity yet</p>
      ) : (
        <div className="space-y-3">
          {recent.map((event) => {
            const user = users[event.userId];
            const item = event.workItemId ? items[event.workItemId] : null;
            return (
              <div key={event.id} className="flex items-start gap-2.5">
                {user && <Avatar name={user.name} color={user.color} size="sm" className="mt-0.5 shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[--color-text-primary]">
                    <span className="font-medium">{user?.name ?? 'Someone'}</span>
                    {' '}{EVENT_LABELS[event.type]}{' '}
                    {item && (
                      <span className="text-[--color-accent] truncate">{item.title}</span>
                    )}
                  </p>
                  <p className="text-xs text-[--color-text-muted] mt-0.5">
                    {formatRelativeTime(event.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
