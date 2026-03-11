import type { WorkItem } from '@/types';
import { WorkItemTypeIcon } from './WorkItemTypeIcon';
import { PriorityIcon } from './PriorityIcon';
import { Avatar } from '@/components/ui/Avatar';
import { useUserStore } from '@/stores/userStore';
import { PRIORITY_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/cn';
import { useUIStore } from '@/stores/uiStore';

interface WorkItemCardProps {
  item: WorkItem;
  onClick: () => void;
}

export function WorkItemCard({ item, onClick }: WorkItemCardProps) {
  const users = useUserStore((s) => s.users);
  const setDraggedItemId = useUIStore((s) => s.setDraggedItemId);
  const assignee = item.assigneeId ? users[item.assigneeId] : null;
  const priorityColor = PRIORITY_CONFIG[item.priority].color;

  return (
    <div
      draggable
      onDragStart={() => setDraggedItemId(item.id)}
      onDragEnd={() => setDraggedItemId(null)}
      onClick={onClick}
      className={cn(
        'group relative rounded-lg border bg-[--color-bg-surface] p-3 cursor-pointer',
        'hover:border-[--color-accent]/50 hover:shadow-md transition-all',
        'border-[--color-border]'
      )}
      style={{ borderLeftColor: priorityColor, borderLeftWidth: 3 }}
    >
      {/* Type + Title */}
      <div className="flex items-start gap-2 mb-2">
        <div className="mt-0.5 shrink-0">
          <WorkItemTypeIcon type={item.type} />
        </div>
        <p className="text-sm text-[--color-text-primary] leading-snug line-clamp-2 flex-1">
          {item.title}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-1.5">
          <PriorityIcon priority={item.priority} size={12} />
          {item.storyPoints != null && (
            <span className="text-xs text-[--color-text-muted] bg-[--color-bg-elevated] rounded px-1.5 py-0.5">
              {item.storyPoints}
            </span>
          )}
        </div>
        {assignee && (
          <Avatar name={assignee.name} color={assignee.color} size="sm" />
        )}
      </div>
    </div>
  );
}
