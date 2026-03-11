import type { WorkItem } from '@/types';
import { WorkItemTypeIcon } from './WorkItemTypeIcon';
import { PriorityIcon } from './PriorityIcon';
import { StatusBadge } from './StatusBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { useUserStore } from '@/stores/userStore';

interface WorkItemRowProps {
  item: WorkItem;
  index?: number;
  showReorder?: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onClick: () => void;
  dragProps?: Partial<React.HTMLAttributes<HTMLDivElement>>;
}

export function WorkItemRow({
  item, showReorder = false, onMoveUp, onMoveDown, onClick, dragProps
}: WorkItemRowProps) {
  const users = useUserStore((s) => s.users);
  const assignee = item.assigneeId ? users[item.assigneeId] : null;

  return (
    <div
      className="flex items-center gap-2 px-4 py-2 hover:bg-[--color-bg-elevated] cursor-pointer group border-b border-[--color-border] last:border-0"
      onClick={onClick}
      {...dragProps}
    >
      <WorkItemTypeIcon type={item.type} />

      <span className="flex-1 text-sm text-[--color-text-primary] truncate min-w-0">
        {item.title}
      </span>

      <div className="flex items-center gap-2 shrink-0">
        <StatusBadge status={item.status} />
        <PriorityIcon priority={item.priority} size={12} />
        {item.storyPoints != null && (
          <span className="text-xs text-[--color-text-muted] w-6 text-center">
            {item.storyPoints}
          </span>
        )}
        {assignee && <Avatar name={assignee.name} color={assignee.color} size="sm" />}

        {showReorder && (
          <div className="flex gap-0.5 opacity-0 group-hover:opacity-100" onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon-sm" onClick={onMoveUp} disabled={!onMoveUp}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 8l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={onMoveDown} disabled={!onMoveDown}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
