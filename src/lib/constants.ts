import type { Status, Priority, WorkItemType } from '@/types';

export const STATUS_CONFIG: Record<Status, { label: string; color: string; bgColor: string }> = {
  backlog:     { label: 'Backlog',     color: 'var(--color-status-backlog)',     bgColor: 'color-mix(in srgb, var(--color-status-backlog) 15%, transparent)' },
  todo:        { label: 'To Do',       color: 'var(--color-status-todo)',        bgColor: 'color-mix(in srgb, var(--color-status-todo) 15%, transparent)' },
  in_progress: { label: 'In Progress', color: 'var(--color-status-in-progress)', bgColor: 'color-mix(in srgb, var(--color-status-in-progress) 15%, transparent)' },
  in_review:   { label: 'In Review',   color: 'var(--color-status-in-review)',   bgColor: 'color-mix(in srgb, var(--color-status-in-review) 15%, transparent)' },
  testing:     { label: 'Testing',     color: 'var(--color-status-testing)',     bgColor: 'color-mix(in srgb, var(--color-status-testing) 15%, transparent)' },
  done:        { label: 'Done',        color: 'var(--color-status-done)',        bgColor: 'color-mix(in srgb, var(--color-status-done) 15%, transparent)' },
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string }> = {
  critical: { label: 'Critical', color: 'var(--color-priority-critical)' },
  high:     { label: 'High',     color: 'var(--color-priority-high)' },
  medium:   { label: 'Medium',   color: 'var(--color-priority-medium)' },
  low:      { label: 'Low',      color: 'var(--color-priority-low)' },
};

export const TYPE_CONFIG: Record<WorkItemType, { label: string; color: string }> = {
  epic:    { label: 'Epic',    color: 'var(--color-type-epic)' },
  feature: { label: 'Feature', color: 'var(--color-type-feature)' },
  story:   { label: 'Story',   color: 'var(--color-type-story)' },
  task:    { label: 'Task',    color: 'var(--color-type-task)' },
  bug:     { label: 'Bug',     color: 'var(--color-type-bug)' },
};

export const BOARD_COLUMNS: Status[] = ['todo', 'in_progress', 'in_review', 'testing', 'done'];
