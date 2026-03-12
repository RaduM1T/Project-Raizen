import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { WorkItem, Status, ActivityEvent } from '@/types';
import { mockWorkItems } from '@/lib/mockData';

interface WorkItemState {
  items: Record<string, WorkItem>;
  activityEvents: ActivityEvent[];
}

interface WorkItemActions {
  addItem: (data: Omit<WorkItem, 'id' | 'createdAt' | 'updatedAt' | 'comments'>) => string;
  updateItem: (id: string, data: Partial<Omit<WorkItem, 'id' | 'createdAt'>>) => void;
  deleteItem: (id: string) => void;
  updateStatus: (id: string, status: Status, userId?: string) => void;
  moveToSprint: (ids: string[], sprintId: string | null, userId?: string) => void;
  reorderBacklog: (id: string, direction: 'up' | 'down') => void;
  reorderBacklogByIndex: (fromIndex: number, toIndex: number) => void;
  addComment: (itemId: string, authorId: string, content: string) => void;
  moveUnfinishedItemsToBacklog: (sprintId: string) => void;
  clearBacklog: () => void;
}

function now() { return new Date().toISOString(); }

export const useWorkItemStore = create<WorkItemState & WorkItemActions>()(
  persist(
    immer((set) => ({
      items: mockWorkItems,
      activityEvents: [],

      addItem: (data) => {
        const id = `item-${Date.now()}`;
        set((state) => {
          state.items[id] = {
            ...data,
            id,
            comments: [],
            createdAt: now(),
            updatedAt: now(),
          };
          state.activityEvents.unshift({
            id: `evt-${Date.now()}`,
            type: 'created',
            workItemId: id,
            userId: data.assigneeId ?? 'user-1',
            payload: { title: data.title },
            createdAt: now(),
          });
        });
        return id;
      },

      updateItem: (id, data) => set((state) => {
        if (state.items[id]) {
          Object.assign(state.items[id], data, { updatedAt: now() });
        }
      }),

      deleteItem: (id) => set((state) => {
        delete state.items[id];
        // orphan children
        Object.values(state.items).forEach((item) => {
          if (item.parentId === id) {
            item.parentId = null;
          }
        });
      }),

      updateStatus: (id, status, userId = 'user-1') => set((state) => {
        const item = state.items[id];
        if (!item) return;
        const oldStatus = item.status;
        item.status = status;
        item.updatedAt = now();
        state.activityEvents.unshift({
          id: `evt-${Date.now()}-${Math.random()}`,
          type: 'status_changed',
          workItemId: id,
          userId,
          payload: { from: oldStatus, to: status },
          createdAt: now(),
        });
      }),

      moveToSprint: (ids, sprintId, userId = 'user-1') => set((state) => {
        ids.forEach((id) => {
          const item = state.items[id];
          if (!item) return;
          item.sprintId = sprintId;
          item.status = sprintId ? 'todo' : 'backlog';
          item.updatedAt = now();
          state.activityEvents.unshift({
            id: `evt-${Date.now()}-${Math.random()}`,
            type: 'moved_to_sprint',
            workItemId: id,
            sprintId: sprintId ?? undefined,
            userId,
            payload: { sprintId },
            createdAt: now(),
          });
        });
      }),

      reorderBacklog: (id, direction) => set((state) => {
        const backlogItems = Object.values(state.items)
          .filter((i) => i.sprintId === null)
          .sort((a, b) => a.order - b.order);

        const idx = backlogItems.findIndex((i) => i.id === id);
        if (idx === -1) return;

        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= backlogItems.length) return;

        const itemA = state.items[backlogItems[idx].id];
        const itemB = state.items[backlogItems[swapIdx].id];
        const tmpOrder = itemA.order;
        itemA.order = itemB.order;
        itemB.order = tmpOrder;
      }),

      reorderBacklogByIndex: (fromIndex, toIndex) => set((state) => {
        const backlogItems = Object.values(state.items)
          .filter((i) => i.sprintId === null)
          .sort((a, b) => a.order - b.order);

        if (fromIndex < 0 || fromIndex >= backlogItems.length) return;
        if (toIndex < 0 || toIndex >= backlogItems.length) return;

        const moved = backlogItems.splice(fromIndex, 1)[0];
        backlogItems.splice(toIndex, 0, moved);

        backlogItems.forEach((item, i) => {
          state.items[item.id].order = (i + 1) * 1000;
        });
      }),

      addComment: (itemId, authorId, content) => set((state) => {
        const item = state.items[itemId];
        if (!item) return;
        const comment = {
          id: `c-${Date.now()}`,
          authorId,
          content,
          createdAt: now(),
        };
        item.comments.push(comment);
        item.updatedAt = now();
        state.activityEvents.unshift({
          id: `evt-${Date.now()}-${Math.random()}`,
          type: 'commented',
          workItemId: itemId,
          userId: authorId,
          payload: { preview: content.slice(0, 100) },
          createdAt: now(),
        });
      }),

      clearBacklog: () => set((state) => {
        Object.keys(state.items).forEach((id) => {
          if (state.items[id].sprintId === null) {
            delete state.items[id];
          }
        });
      }),

      moveUnfinishedItemsToBacklog: (sprintId) => set((state) => {
        Object.values(state.items).forEach((item) => {
          if (item.sprintId === sprintId && item.status !== 'done') {
            item.sprintId = null;
            item.status = 'backlog';
            item.updatedAt = now();
          }
        });
      }),
    })),
    { name: 'raizen-work-items' }
  )
);

// Selectors
export function selectBacklogItems(state: WorkItemState) {
  return Object.values(state.items)
    .filter((i) => i.sprintId === null)
    .sort((a, b) => a.order - b.order);
}

export function selectSprintItems(state: WorkItemState, sprintId: string) {
  return Object.values(state.items)
    .filter((i) => i.sprintId === sprintId)
    .sort((a, b) => a.order - b.order);
}

export function selectItemsByStatus(state: WorkItemState, sprintId?: string) {
  const items = sprintId
    ? Object.values(state.items).filter((i) => i.sprintId === sprintId)
    : Object.values(state.items);

  const byStatus: Record<string, WorkItem[]> = {};
  items.forEach((item) => {
    if (!byStatus[item.status]) byStatus[item.status] = [];
    byStatus[item.status].push(item);
  });
  return byStatus;
}

export function selectChildren(state: WorkItemState, parentId: string) {
  return Object.values(state.items)
    .filter((i) => i.parentId === parentId)
    .sort((a, b) => a.order - b.order);
}

// Grab a snapshot for use outside hooks (for completeSprint callback)
export function getWorkItemActions() {
  return useWorkItemStore.getState();
}
