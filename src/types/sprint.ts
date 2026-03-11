import type { ID } from './common';

export type SprintState = 'planning' | 'active' | 'completed';

export interface Sprint {
  id: ID;
  name: string;
  goal: string;
  state: SprintState;
  startDate: string;
  endDate: string;
  createdAt: string;
}
