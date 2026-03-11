import { useState } from 'react';
import type { WorkItem } from '@/types';
import {
  DialogRoot, DialogContent, DialogHeader, DialogTitle, DialogBody,
} from '@/components/ui/Dialog';
import { WorkItemTypeIcon } from './WorkItemTypeIcon';
import { PriorityIcon } from './PriorityIcon';
import { StatusBadge } from './StatusBadge';
import { CommentThread } from './CommentThread';
import { WorkItemForm } from './WorkItemForm';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/Separator';
import { useUserStore } from '@/stores/userStore';
import { useSprintStore } from '@/stores/sprintStore';
import { useWorkItemStore } from '@/stores/workItemStore';
import { TYPE_CONFIG, PRIORITY_CONFIG } from '@/lib/constants';
import { formatDate } from '@/lib/formatters';

interface WorkItemDetailProps {
  item: WorkItem;
  open: boolean;
  onClose: () => void;
}

export function WorkItemDetail({ item, open, onClose }: WorkItemDetailProps) {
  const [editing, setEditing] = useState(false);
  const users = useUserStore((s) => s.users);
  const sprints = useSprintStore((s) => s.sprints);
  const { updateItem, addComment, deleteItem } = useWorkItemStore();

  const assignee = item.assigneeId ? users[item.assigneeId] : null;
  const sprint = item.sprintId ? sprints[item.sprintId] : null;

  const handleUpdate = (data: Partial<WorkItem>) => {
    updateItem(item.id, data);
    setEditing(false);
  };

  const handleDelete = () => {
    deleteItem(item.id);
    onClose();
  };

  return (
    <DialogRoot open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent wide className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <WorkItemTypeIcon type={item.type} size={16} />
            <span className="text-xs text-[--color-text-muted]">{TYPE_CONFIG[item.type].label}</span>
          </div>
          <DialogTitle className="mt-1 text-lg font-semibold text-[--color-text-primary] pr-8">
            {item.title}
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          {editing ? (
            <WorkItemForm
              initial={item}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(false)}
              submitLabel="Save"
            />
          ) : (
            <div className="space-y-5">
              {/* Actions */}
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={handleDelete}>Delete</Button>
              </div>

              {/* Meta grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <MetaRow label="Status">
                  <StatusBadge status={item.status} />
                </MetaRow>
                <MetaRow label="Priority">
                  <div className="flex items-center gap-1.5">
                    <PriorityIcon priority={item.priority} showTooltip={false} />
                    <span className="text-[--color-text-primary]">{PRIORITY_CONFIG[item.priority].label}</span>
                  </div>
                </MetaRow>
                <MetaRow label="Assignee">
                  {assignee ? (
                    <div className="flex items-center gap-1.5">
                      <Avatar name={assignee.name} color={assignee.color} size="sm" />
                      <span className="text-[--color-text-primary]">{assignee.name}</span>
                    </div>
                  ) : (
                    <span className="text-[--color-text-muted]">Unassigned</span>
                  )}
                </MetaRow>
                <MetaRow label="Story Points">
                  <span className="text-[--color-text-primary]">
                    {item.storyPoints ?? '—'}
                  </span>
                </MetaRow>
                <MetaRow label="Sprint">
                  <span className="text-[--color-text-primary]">{sprint?.name ?? 'Backlog'}</span>
                </MetaRow>
                <MetaRow label="Created">
                  <span className="text-[--color-text-primary]">{formatDate(item.createdAt)}</span>
                </MetaRow>
              </div>

              {/* Tags */}
              {item.tags.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[--color-text-muted] mb-1.5">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <Badge key={tag} className="bg-[--color-bg-elevated] text-[--color-text-muted]">{tag}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              {item.description && (
                <div>
                  <p className="text-xs font-medium text-[--color-text-muted] mb-1.5">Description</p>
                  <p className="text-sm text-[--color-text-primary] whitespace-pre-wrap leading-relaxed">
                    {item.description}
                  </p>
                </div>
              )}

              <Separator />

              {/* Comments */}
              <CommentThread
                comments={item.comments}
                onAddComment={(authorId, content) => addComment(item.id, authorId, content)}
              />
            </div>
          )}
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
}

function MetaRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-[--color-text-muted] mb-0.5">{label}</p>
      {children}
    </div>
  );
}
