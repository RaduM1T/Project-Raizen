import { useState } from 'react';
import type { WorkItem } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { BoardFilters } from '@/components/board/BoardFilters';
import { BoardColumn } from '@/components/board/BoardColumn';
import { WorkItemDetail } from '@/components/workItem/WorkItemDetail';
import { BOARD_COLUMNS } from '@/lib/constants';
import { useWorkItemStore } from '@/stores/workItemStore';
import { useUIStore } from '@/stores/uiStore';

export function BoardPage() {
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);
  const { items } = useWorkItemStore();
  const { boardFilters } = useUIStore();

  const allItems = Object.values(items);

  const filtered = allItems.filter((item) => {
    if (boardFilters.sprintId && item.sprintId !== boardFilters.sprintId) return false;
    if (boardFilters.assigneeId && item.assigneeId !== boardFilters.assigneeId) return false;
    if (boardFilters.type && item.type !== boardFilters.type) return false;
    if (boardFilters.search && !item.title.toLowerCase().includes(boardFilters.search.toLowerCase())) return false;
    return true;
  });

  const byStatus: Record<string, WorkItem[]> = {};
  BOARD_COLUMNS.forEach((s) => { byStatus[s] = []; });
  filtered.forEach((item) => {
    if (byStatus[item.status]) byStatus[item.status].push(item);
  });

  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Board" description="Kanban board for your team" />
      <div className="px-6 py-3 border-b border-[--color-border]">
        <BoardFilters />
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="grid h-full gap-3" style={{ gridTemplateColumns: `repeat(${BOARD_COLUMNS.length}, minmax(220px, 1fr))` }}>
          {BOARD_COLUMNS.map((status) => (
            <BoardColumn
              key={status}
              status={status}
              items={byStatus[status] ?? []}
              onItemClick={setSelectedItem}
            />
          ))}
        </div>
      </div>

      {selectedItem && (
        <WorkItemDetail
          item={selectedItem}
          open={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
