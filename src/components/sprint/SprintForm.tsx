import { useState } from 'react';
import type { Sprint } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

interface SprintFormProps {
  initial?: Partial<Sprint>;
  onSubmit: (data: Omit<Sprint, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function SprintForm({ initial = {}, onSubmit, onCancel, submitLabel = 'Create Sprint' }: SprintFormProps) {
  const [name, setName]           = useState(initial.name ?? '');
  const [goal, setGoal]           = useState(initial.goal ?? '');
  const [startDate, setStartDate] = useState(initial.startDate ?? '');
  const [endDate, setEndDate]     = useState(initial.endDate ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      name: name.trim(),
      goal,
      startDate,
      endDate,
      state: initial.state ?? 'planning',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Sprint Name *</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Sprint 4 — ..." autoFocus />
      </div>
      <div>
        <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Goal</label>
        <Textarea value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="What will this sprint achieve?" rows={2} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">Start Date</label>
          <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-[--color-text-muted] mb-1">End Date</label>
          <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={!name.trim()}>{submitLabel}</Button>
      </div>
    </form>
  );
}
