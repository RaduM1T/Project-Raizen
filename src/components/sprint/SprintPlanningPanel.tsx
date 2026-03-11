import { useState } from 'react';
import type { Sprint, WorkItem } from '@/types';
import { WorkItemRow } from '@/components/workItem/WorkItemRow';
import { Button } from '@/components/ui/Button';
import { useWorkItemStore, selectBacklogItems, selectSprintItems } from '@/stores/workItemStore';
import { ScrollArea } from '@/components/ui/ScrollArea';

interface SprintPlanningPanelProps {
  sprint: Sprint;
  onItemClick: (item: WorkItem) => void;
}

export function SprintPlanningPanel({ sprint, onItemClick }: SprintPlanningPanelProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const { moveToSprint, items } = useWorkItemStore();
  const backlogItems = selectBacklogItems({ items, activityEvents: [] });
  const sprintItems  = selectSprintItems({ items, activityEvents: [] }, sprint.id);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addSelected = () => {
    moveToSprint([...selected], sprint.id);
    setSelected(new Set());
  };

  return (
    <div className="grid grid-cols-2 gap-4 h-[60vh]">
      {/* Left: backlog */}
      <div className="flex flex-col border border-[--color-border] rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[--color-border] bg-[--color-bg-elevated]">
          <span className="text-xs font-semibold text-[--color-text-muted] uppercase tracking-wide">
            Backlog ({backlogItems.length})
          </span>
          {selected.size > 0 && (
            <Button size="sm" onClick={addSelected}>
              Add {selected.size} to sprint →
            </Button>
          )}
        </div>
        <ScrollArea className="flex-1">
          {backlogItems.map((item) => (
            <div key={item.id} className="flex items-center">
              <input
                type="checkbox"
                className="mx-3 shrink-0"
                checked={selected.has(item.id)}
                onChange={() => toggleSelect(item.id)}
                onClick={(e) => e.stopPropagation()}
              />
              <div className="flex-1 min-w-0">
                <WorkItemRow
                  item={item}
                  onClick={() => onItemClick(item)}
                />
              </div>
              <Button
                size="icon-sm"
                variant="ghost"
                className="mx-2 shrink-0"
                onClick={() => moveToSprint([item.id], sprint.id)}
              >
                →
              </Button>
            </div>
          ))}
          {backlogItems.length === 0 && (
            <p className="text-xs text-[--color-text-muted] text-center py-8">Backlog is empty</p>
          )}
        </ScrollArea>
      </div>

      {/* Right: sprint items */}
      <div className="flex flex-col border border-[--color-border] rounded-lg overflow-hidden">
        <div className="flex items-center px-4 py-2.5 border-b border-[--color-border] bg-[--color-bg-elevated]">
          <span className="text-xs font-semibold text-[--color-text-muted] uppercase tracking-wide">
            {sprint.name} ({sprintItems.length})
          </span>
        </div>
        <ScrollArea className="flex-1">
          {sprintItems.map((item) => (
            <div key={item.id} className="flex items-center">
              <Button
                size="icon-sm"
                variant="ghost"
                className="mx-2 shrink-0"
                onClick={() => moveToSprint([item.id], null)}
              >
                ←
              </Button>
              <div className="flex-1 min-w-0">
                <WorkItemRow item={item} onClick={() => onItemClick(item)} />
              </div>
            </div>
          ))}
          {sprintItems.length === 0 && (
            <p className="text-xs text-[--color-text-muted] text-center py-8">No items in sprint yet</p>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
