import { useState } from 'react';
import type { WorkItem } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { BacklogFilters } from '@/components/backlog/BacklogFilters';
import { WorkItemRow } from '@/components/workItem/WorkItemRow';
import { WorkItemDetail } from '@/components/workItem/WorkItemDetail';
import { QuickAddItem } from '@/components/backlog/QuickAddItem';
import { Button } from '@/components/ui/Button';
import {
  DialogRoot, DialogContent, DialogHeader, DialogTitle, DialogBody,
} from '@/components/ui/Dialog';
import { WorkItemForm } from '@/components/workItem/WorkItemForm';
import { useWorkItemStore, selectBacklogItems } from '@/stores/workItemStore';
import { useUIStore } from '@/stores/uiStore';
import { useUserStore } from '@/stores/userStore';
import { useSprintStore } from '@/stores/sprintStore';
import {
  DropdownMenuRoot, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel,
} from '@/components/ui/DropdownMenu';

export function BacklogPage() {
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [dragFromIdx, setDragFromIdx] = useState<number | null>(null);
  const { backlogFilters } = useUIStore();
  const store = useWorkItemStore();
  const { addItem, reorderBacklog, reorderBacklogByIndex, moveToSprint } = store;
  const currentUserId = useUserStore((s) => s.currentUserId);
  const { sprints } = useSprintStore();
  const assignableSprints = Object.values(sprints).filter((s) => s.state !== 'completed');

  const allBacklog = selectBacklogItems(store);

  const filtered = allBacklog.filter((item) => {
    if (backlogFilters.type && item.type !== backlogFilters.type) return false;
    if (backlogFilters.priority && item.priority !== backlogFilters.priority) return false;
    if (backlogFilters.assigneeId && item.assigneeId !== backlogFilters.assigneeId) return false;
    return true;
  });

  const handleCreate = (data: Partial<WorkItem>) => {
    const maxOrder = Math.max(0, ...allBacklog.map((i) => i.order));
    addItem({
      title: data.title ?? '',
      description: data.description ?? '',
      type: data.type ?? 'task',
      priority: data.priority ?? 'medium',
      status: 'backlog',
      assigneeId: data.assigneeId ?? currentUserId,
      parentId: null,
      sprintId: null,
      storyPoints: data.storyPoints ?? null,
      tags: [],
      order: maxOrder + 1000,
    });
    setCreateOpen(false);
  };

  return (
    <div className="h-full flex flex-col">
      <PageHeader
        title="Backlog"
        description={`${allBacklog.length} items`}
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            + New Item
          </Button>
        }
      />

      <div className="px-6 py-3 border-b border-[--color-border]">
        <BacklogFilters />
      </div>

      <div className="flex-1 overflow-auto flex flex-col">
        <div className="flex-1">
          {filtered.map((item, idx) => (
            <div key={item.id} className="flex items-center group">
              <div className="flex-1 min-w-0">
                <WorkItemRow
                  item={item}
                  index={idx}
                  showReorder={!backlogFilters.type && !backlogFilters.priority && !backlogFilters.assigneeId}
                  onMoveUp={idx > 0 ? () => reorderBacklog(item.id, 'up') : undefined}
                  onMoveDown={idx < filtered.length - 1 ? () => reorderBacklog(item.id, 'down') : undefined}
                  onClick={() => setSelectedItem(item)}
                  dragProps={{
                    draggable: true,
                    onDragStart: () => setDragFromIdx(idx),
                    onDragOver: (e: React.DragEvent) => e.preventDefault(),
                    onDrop: () => {
                      if (dragFromIdx !== null && dragFromIdx !== idx) {
                        reorderBacklogByIndex(dragFromIdx, idx);
                        setDragFromIdx(null);
                      }
                    },
                  }}
                />
              </div>
              {assignableSprints.length > 0 && (
                <DropdownMenuRoot>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      className="mx-2 shrink-0 opacity-0 group-hover:opacity-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      →
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Add to sprint</DropdownMenuLabel>
                    {assignableSprints.map((sprint) => (
                      <DropdownMenuItem key={sprint.id} onSelect={() => moveToSprint([item.id], sprint.id)}>
                        {sprint.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenuRoot>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="flex items-center justify-center py-16">
              <p className="text-sm text-[--color-text-muted]">No backlog items match your filters.</p>
            </div>
          )}
        </div>
        <QuickAddItem />
      </div>

      {selectedItem && (
        <WorkItemDetail
          item={selectedItem}
          open={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}

      <DialogRoot open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[--color-text-primary]">Create Work Item</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <WorkItemForm
              onSubmit={handleCreate}
              onCancel={() => setCreateOpen(false)}
            />
          </DialogBody>
        </DialogContent>
      </DialogRoot>
    </div>
  );
}
