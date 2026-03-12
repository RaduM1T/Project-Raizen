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
  const isDone = status === 'done';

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
      className={cn('flex flex-col rounded-lg min-h-0 transition-colors', isDragOver && 'ring-2 ring-[--color-accent]/40')}
      style={{ backgroundColor: isDragOver ? '#eaecf0' : '#f4f5f7' }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <span className="text-xs font-bold text-[--color-text-muted] uppercase tracking-wider">
          {config.label}
        </span>
        <span className="text-xs font-bold text-[--color-text-muted]">
          {items.length}
        </span>
        {isDone && items.length > 0 && (
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2 6.5l3.5 3.5 5.5-6" stroke="#30a46c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>

      {/* Cards */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="px-2 pb-2 space-y-2">
          {items.map((item) => (
            <WorkItemCard key={item.id} item={item} onClick={() => onItemClick(item)} />
          ))}
          {items.length === 0 && (
            <div className="text-center py-8 text-xs text-[--color-text-muted]">
              Drop items here
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
