import type { ID } from './common';

export type WorkItemType = 'epic' | 'feature' | 'story' | 'task' | 'bug';
export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type Status = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'testing' | 'done';

export interface Comment {
  id: ID;
  authorId: ID;
  content: string;
  createdAt: string;
}

export interface WorkItem {
  id: ID;
  type: WorkItemType;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assigneeId: ID | null;
  parentId: ID | null;
  sprintId: ID | null;
  storyPoints: number | null;
  tags: string[];
  order: number;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}
