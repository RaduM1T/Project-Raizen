import { useState } from 'react';
import type { Status, WorkItem } from '@/types';
import { STATUS_CONFIG } from '@/lib/constants';
import { WorkItemCard } from '@/components/workItem/WorkItemCard';
import { ScrollArea } from '@/components/ui/ScrollArea';
import { cn } from '@/lib/cn';
import { useUIStore } from '@/stores/uiStore';
import { useWorkItemStore } from '@/stores/workItemStore';

interface BoardColumnProps {
  status: Status;
  items: WorkItem[];
  onItemClick: (item: WorkItem) => void;
}

export function BoardColumn({ status, items, onItemClick }: BoardColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const draggedItemId = useUIStore((s) => s.draggedItemId);
  const updateStatus = useWorkItemStore((s) => s.updateStatus);
  const config = STATUS_CONFIG[status];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (draggedItemId) {
      updateStatus(draggedItemId, status);
    }
  };

  return (
    <div
      className={cn(
        'flex flex-col rounded-lg border transition-colors min-h-0',
        isDragOver ? 'border-[--color-accent] ring-1 ring-[--color-accent]/40' : 'border-[--color-border]'
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-[--color-border]">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: config.color }} />
          <span className="text-xs font-semibold text-[--color-text-primary] uppercase tracking-wide">
            {config.label}
          </span>
        </div>
        <span className="text-xs text-[--color-text-muted] bg-[--color-bg-elevated] rounded-full px-2 py-0.5">
          {items.length}
        </span>
      </div>

      {/* Cards */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="p-2 space-y-2">
          {items.map((item) => (
            <WorkItemCard key={item.id} item={item} onClick={() => onItemClick(item)} />
          ))}
          {items.length === 0 && (
            <div className="text-center py-8 text-xs text-[--color-text-muted]">
              No items
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
