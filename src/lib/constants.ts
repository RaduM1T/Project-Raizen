import type { Status, Priority, WorkItemType } from '@/types';

export const STATUS_CONFIG: Record<Status, { label: string; color: string; bgColor: string }> = {
  backlog:     { label: 'Backlog',     color: '#475569', bgColor: 'rgba(71,85,105,0.15)' },
  todo:        { label: 'To Do',       color: '#3b82f6', bgColor: 'rgba(59,130,246,0.15)' },
  in_progress: { label: 'In Progress', color: '#f59e0b', bgColor: 'rgba(245,158,11,0.15)' },
  in_review:   { label: 'In Review',   color: '#8b5cf6', bgColor: 'rgba(139,92,246,0.15)' },
  testing:     { label: 'Testing',     color: '#06b6d4', bgColor: 'rgba(6,182,212,0.15)' },
  done:        { label: 'Done',        color: '#22c55e', bgColor: 'rgba(34,197,94,0.15)' },
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string }> = {
  critical: { label: 'Critical', color: '#ef4444' },
  high:     { label: 'High',     color: '#f97316' },
  medium:   { label: 'Medium',   color: '#eab308' },
  low:      { label: 'Low',      color: '#94a3b8' },
};

export const TYPE_CONFIG: Record<WorkItemType, { label: string; color: string }> = {
  epic:    { label: 'Epic',    color: '#8b5cf6' },
  feature: { label: 'Feature', color: '#3b82f6' },
  story:   { label: 'Story',   color: '#22c55e' },
  task:    { label: 'Task',    color: '#06b6d4' },
  bug:     { label: 'Bug',     color: '#ef4444' },
};

export const BOARD_COLUMNS: Status[] = ['todo', 'in_progress', 'in_review', 'testing', 'done'];
