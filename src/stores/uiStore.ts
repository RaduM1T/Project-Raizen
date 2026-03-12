import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { WorkItemType, Priority } from '@/types';

interface BoardFilters {
  sprintId: string | null;
  assigneeId: string | null;
  type: WorkItemType | null;
  search: string;
}

interface BacklogFilters {
  type: WorkItemType | null;
  priority: Priority | null;
  assigneeId: string | null;
}

interface UIState {
  boardFilters: BoardFilters;
  backlogFilters: BacklogFilters;
  reportsSprintId: string | null;
  draggedItemId: string | null;
}

interface UIActions {
  setBoardFilter: (key: keyof BoardFilters, value: string | null) => void;
  setBoardSearch: (search: string) => void;
  setBacklogFilter: (key: keyof BacklogFilters, value: string | null) => void;
  setReportsSprintId: (id: string | null) => void;
  setDraggedItemId: (id: string | null) => void;
}

export const useUIStore = create<UIState & UIActions>()(
  immer((set) => ({
    boardFilters: { sprintId: null, assigneeId: null, type: null, search: '' },
    backlogFilters: { type: null, priority: null, assigneeId: null },
    reportsSprintId: null,
    draggedItemId: null,

    setBoardFilter: (key, value) => set((state) => {
      (state.boardFilters as Record<string, string | null>)[key] = value;
    }),
    setBoardSearch: (search) => set((state) => { state.boardFilters.search = search; }),
    setBacklogFilter: (key, value) => set((state) => {
      (state.backlogFilters as Record<string, string | null>)[key] = value;
    }),
    setReportsSprintId: (id) => set((state) => { state.reportsSprintId = id; }),
    setDraggedItemId: (id) => set((state) => { state.draggedItemId = id; }),
  }))
);
