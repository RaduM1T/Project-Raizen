import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { Sprint, SprintState } from '@/types';
import { mockSprints } from '@/lib/mockData';

interface SprintStoreState {
  sprints: Record<string, Sprint>;
  activeSprintId: string | null;
}

interface SprintActions {
  createSprint: (data: Omit<Sprint, 'id' | 'createdAt'>) => string;
  updateSprint: (id: string, data: Partial<Omit<Sprint, 'id' | 'createdAt'>>) => void;
  activateSprint: (id: string) => void;
  completeSprint: (id: string, moveUnfinished: (sprintId: string) => void) => void;
  deleteSprint: (id: string) => void;
}

export const useSprintStore = create<SprintStoreState & SprintActions>()(
  persist(
    immer((set) => ({
      sprints: mockSprints,
      activeSprintId: 'sprint-2',

      createSprint: (data) => {
        const id = `sprint-${Date.now()}`;
        set((state) => {
          state.sprints[id] = { ...data, id, createdAt: new Date().toISOString() };
        });
        return id;
      },

      updateSprint: (id, data) => set((state) => {
        if (state.sprints[id]) {
          Object.assign(state.sprints[id], data);
        }
      }),

      activateSprint: (id) => set((state) => {
        // Deactivate any currently active sprint back to planning
        Object.values(state.sprints).forEach((s) => {
          if (s.state === 'active') {
            (s as Sprint).state = 'planning' as SprintState;
          }
        });
        state.sprints[id].state = 'active';
        state.activeSprintId = id;
      }),

      completeSprint: (id, moveUnfinished) => {
        moveUnfinished(id);
        set((state) => {
          state.sprints[id].state = 'completed';
          if (state.activeSprintId === id) {
            state.activeSprintId = null;
          }
        });
      },

      deleteSprint: (id) => set((state) => {
        if (state.sprints[id]?.state === 'planning') {
          delete state.sprints[id];
        }
      }),
    })),
    { name: 'raizen-sprints' }
  )
);
