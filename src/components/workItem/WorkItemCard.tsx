import type { WorkItem } from '@/types';
import { WorkItemTypeIcon } from './WorkItemTypeIcon';
import { Avatar } from '@/components/ui/Avatar';
import { useUserStore } from '@/stores/userStore';
import { TYPE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/cn';
import { useUIStore } from '@/stores/uiStore';

interface WorkItemCardProps {
  item: WorkItem;
  onClick: () => void;
}

function getItemKey(id: string): string {
  return `RZN-${id.replace('item-', '')}`;
}

export function WorkItemCard({ item, onClick }: WorkItemCardProps) {
  const users = useUserStore((s) => s.users);
  const setDraggedItemId = useUIStore((s) => s.setDraggedItemId);
  const assignee = item.assigneeId ? users[item.assigneeId] : null;
  const typeColor = TYPE_CONFIG[item.type].color;
  const typeLabel = TYPE_CONFIG[item.type].label.toUpperCase();
  const isDone = item.status === 'done';

  return (
    <div
      draggable
      onDragStart={() => setDraggedItemId(item.id)}
      onDragEnd={() => setDraggedItemId(null)}
      onClick={onClick}
      className="rounded-md border border-[--color-border] bg-white p-3 cursor-pointer hover:shadow-md transition-shadow"
    >
      {/* Title */}
      <p className="text-sm text-[--color-text-primary] leading-snug mb-2.5 line-clamp-2">
        {item.title}
      </p>

      {/* Type badge + story points */}
      <div className="flex items-center gap-1.5 mb-2.5">
        <span
          className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: `color-mix(in srgb, ${typeColor} 15%, white)`,
            color: typeColor,
          }}
        >
          {typeLabel}
        </span>
        {item.storyPoints != null && (
          <span className="text-[10px] text-[--color-text-muted] bg-[--color-bg-elevated] rounded px-1.5 py-0.5">
            {item.storyPoints} pts
          </span>
        )}
      </div>

      {/* Footer: icon + key on left, avatar on right */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {isDone ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="12" height="12" rx="2" fill="#30a46c"/>
              <path d="M4.5 7l2 2L9.5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <WorkItemTypeIcon type={item.type} size={14} />
          )}
          <span className={cn('text-xs text-[--color-text-muted]', isDone && 'line-through')}>
            {getItemKey(item.id)}
          </span>
        </div>
        {assignee && (
          <Avatar name={assignee.name} color={assignee.color} size="sm" />
        )}
      </div>
    </div>
  );
}
