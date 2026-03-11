export type ID = string;

export interface ActivityEvent {
  id: ID;
  type: 'created' | 'status_changed' | 'assigned' | 'commented' | 'moved_to_sprint' | 'sprint_started' | 'sprint_completed';
  workItemId?: ID;
  sprintId?: ID;
  userId: ID;
  payload: Record<string, unknown>;
  createdAt: string;
}
