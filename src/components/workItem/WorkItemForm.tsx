import { useState } from 'react';
import type { WorkItem, WorkItemType, Priority, Status } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import {
  SelectRoot, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/Select';
import { useUserStore } from '@/stores/userStore';
import { useSprintStore } from '@/stores/sprintStore';

interface WorkItemFormProps {
  initial?: Partial<WorkItem>;
  onSubmit: (data: Partial<WorkItem>) => void;
  onCancel: () => void;
  submitLabel?: string;
}

const TYPES: WorkItemType[] = ['epic', 'feature', 'story', 'task', 'bug'];
const PRIORITIES: Priority[] = ['critical', 'high', 'medium', 'low'];
const STATUSES: Status[] = ['backlog', 'todo', 'in_progress', 'in_review', 'testing', 'done'];

export function WorkItemForm({ initial = {}, onSubmit, onCancel, submitLabel = 'Create' }: WorkItemFormProps) {
  const [title, setTitle] = useState(initial.title ?? '');
  const [description, setDescription] = useState(initial.description ?? '');
  const [type, setType] = useState<WorkItemType>(initial.type ?? 'task');
  const [priority, setPriority] = useState<Priority>(initial.priority ?? 'medium');
  const [status, setStatus] = useState<Status>(initial.status ?? 'backlog');
  const [assigneeId, setAssigneeId] = useState<string>(initial.assigneeId ?? '__none__');
  const [storyPoints, setStoryPoints] = useState<string>(
    initial.storyPoints != null ? String(initial.storyPoints) : ''
  );
  const [sprintId, setSprintId] = useState<string>(initial.sprintId ?? '__none__');

  const users = useUserStore((s) => s.users);
  const sprints = useSprintStore((s) => s.sprints);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description,
      type,
      priority,
      status,
      assigneeId: assigneeId === '__none__' ? null : assigneeId,
      storyPoints: storyPoints ? Number(storyPoints) : null,
      sprintId: sprintId === '__none__' ? null : sprintId,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Title *</label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Item title" autoFocus />
      </div>

      <div>
        <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Description</label>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the work..." rows={3} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Type</label>
          <SelectRoot value={type} onValueChange={(v) => setType(v as WorkItemType)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TYPES.map((t) => <SelectItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>)}
            </SelectContent>
          </SelectRoot>
        </div>

        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Priority</label>
          <SelectRoot value={priority} onValueChange={(v) => setPriority(v as Priority)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</SelectItem>)}
            </SelectContent>
          </SelectRoot>
        </div>

        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Status</label>
          <SelectRoot value={status} onValueChange={(v) => setStatus(v as Status)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((s) => <SelectItem key={s} value={s}>{s.replace('_', ' ')}</SelectItem>)}
            </SelectContent>
          </SelectRoot>
        </div>

        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Story Points</label>
          <Input
            type="number"
            min="0"
            max="100"
            value={storyPoints}
            onChange={(e) => setStoryPoints(e.target.value)}
            placeholder="—"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Assignee</label>
          <SelectRoot value={assigneeId} onValueChange={setAssigneeId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Unassigned" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__none__">Unassigned</SelectItem>
              {Object.values(users).map((u) => (
                <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
              ))}
            </SelectContent>
          </SelectRoot>
        </div>

        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Sprint</label>
          <SelectRoot value={sprintId} onValueChange={setSprintId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Backlog" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__none__">Backlog</SelectItem>
              {Object.values(sprints).map((s) => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </SelectRoot>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={!title.trim()}>{submitLabel}</Button>
      </div>
    </form>
  );
}
