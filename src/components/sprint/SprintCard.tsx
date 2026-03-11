import { useState } from 'react';
import type { Sprint, WorkItem } from '@/types';
import { SprintProgress } from './SprintProgress';
import { SprintForm } from './SprintForm';
import { Button } from '@/components/ui/Button';
import {
  DialogRoot, DialogContent, DialogHeader, DialogTitle, DialogBody,
} from '@/components/ui/Dialog';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/formatters';
import { useSprintStore } from '@/stores/sprintStore';
import { useWorkItemStore } from '@/stores/workItemStore';

interface SprintCardProps {
  sprint: Sprint;
  items: WorkItem[];
}

const STATE_COLORS: Record<Sprint['state'], { bg: string; text: string }> = {
  planning:  { bg: 'rgba(99,102,241,0.15)', text: '#6366f1' },
  active:    { bg: 'rgba(34,197,94,0.15)',  text: '#22c55e' },
  completed: { bg: 'rgba(71,85,105,0.15)', text: '#475569' },
};

export function SprintCard({ sprint, items }: SprintCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const { activateSprint, completeSprint, deleteSprint, updateSprint } = useSprintStore();
  const { moveUnfinishedItemsToBacklog } = useWorkItemStore();

  const stateStyle = STATE_COLORS[sprint.state];

  const handleComplete = () => {
    completeSprint(sprint.id, moveUnfinishedItemsToBacklog);
  };

  return (
    <div className="rounded-lg border border-[--color-border] bg-[--color-bg-surface] p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-sm font-semibold text-[--color-text-primary] truncate">{sprint.name}</h3>
            <Badge bg={stateStyle.bg} color={stateStyle.text}>
              {sprint.state}
            </Badge>
          </div>
          {sprint.goal && (
            <p className="text-xs text-[--color-text-muted] truncate">{sprint.goal}</p>
          )}
          <p className="text-xs text-[--color-text-muted] mt-1">
            {formatDate(sprint.startDate)} – {formatDate(sprint.endDate)}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {sprint.state === 'planning' && (
            <>
              <Button size="sm" onClick={() => activateSprint(sprint.id)}>Activate</Button>
              <Button size="sm" variant="secondary" onClick={() => setEditOpen(true)}>Edit</Button>
              <Button size="sm" variant="danger" onClick={() => deleteSprint(sprint.id)}>Delete</Button>
            </>
          )}
          {sprint.state === 'active' && (
            <>
              <Button size="sm" variant="secondary" onClick={() => setEditOpen(true)}>Edit</Button>
              <Button size="sm" variant="danger" onClick={handleComplete}>Complete</Button>
            </>
          )}
        </div>
      </div>

      <SprintProgress items={items} />

      {/* Edit Dialog */}
      <DialogRoot open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[--color-text-primary]">Edit Sprint</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <SprintForm
              initial={sprint}
              onSubmit={(data) => {
                updateSprint(sprint.id, data);
                setEditOpen(false);
              }}
              onCancel={() => setEditOpen(false)}
              submitLabel="Save"
            />
          </DialogBody>
        </DialogContent>
      </DialogRoot>
    </div>
  );
}
