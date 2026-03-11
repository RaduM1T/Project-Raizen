import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useWorkItemStore } from '@/stores/workItemStore';
import { useUserStore } from '@/stores/userStore';

export function QuickAddItem() {
  const [title, setTitle] = useState('');
  const { addItem, items } = useWorkItemStore();
  const currentUserId = useUserStore((s) => s.currentUserId);

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;

    const maxOrder = Math.max(0, ...Object.values(items).map((i) => i.order));
    addItem({
      title: trimmed,
      description: '',
      type: 'task',
      priority: 'medium',
      status: 'backlog',
      assigneeId: currentUserId,
      parentId: null,
      sprintId: null,
      storyPoints: null,
      tags: [],
      order: maxOrder + 1000,
    });
    setTitle('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
    if (e.key === 'Escape') setTitle('');
  };

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-t border-[--color-border]">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="+ Quick add task (press Enter)"
        className="flex-1"
      />
      <Button size="sm" onClick={handleAdd} disabled={!title.trim()}>Add</Button>
    </div>
  );
}
