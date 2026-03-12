import type { User } from '@/types/user';
import type { Sprint } from '@/types/sprint';
import type { WorkItem } from '@/types/workItem';

export const mockUsers: Record<string, User> = {
  'user-1': { id: 'user-1', name: 'Alice Chen',    email: 'alice@raizen.dev',   color: '#6366f1' },
  'user-2': { id: 'user-2', name: 'Bob Martinez',  email: 'bob@raizen.dev',     color: '#22c55e' },
  'user-3': { id: 'user-3', name: 'Carol Smith',   email: 'carol@raizen.dev',   color: '#f59e0b' },
  'user-4': { id: 'user-4', name: 'David Kim',     email: 'david@raizen.dev',   color: '#06b6d4' },
  'user-5': { id: 'user-5', name: 'Eva Johnson',   email: 'eva@raizen.dev',     color: '#ef4444' },
};

export const mockSprints: Record<string, Sprint> = {
  'sprint-1': {
    id: 'sprint-1',
    name: 'Sprint 1',
    goal: '',
    state: 'planning',
    startDate: '2026-03-16',
    endDate: '2026-03-27',
    createdAt: '2026-03-12T09:00:00Z',
  },
};

export const mockWorkItems: Record<string, WorkItem> = {
  'item-1': {
    id: 'item-1', type: 'epic', title: 'Raizen PMO',
    description: '',
    priority: 'medium', status: 'backlog', assigneeId: null, parentId: null,
    sprintId: null, storyPoints: null, tags: [],
    order: 1000, comments: [], createdAt: '2026-03-12T09:00:00Z', updatedAt: '2026-03-12T09:00:00Z',
  },
};
