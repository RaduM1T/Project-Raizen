import { useUIStore } from '@/stores/uiStore';
import { useUserStore } from '@/stores/userStore';
import { useSprintStore } from '@/stores/sprintStore';
import {
  SelectRoot, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/Select';
import type { WorkItemType } from '@/types';

const TYPES: WorkItemType[] = ['epic', 'feature', 'story', 'task', 'bug'];

export function BoardFilters() {
  const { boardFilters, setBoardFilter } = useUIStore();
  const users = useUserStore((s) => s.users);
  const sprints = useSprintStore((s) => s.sprints);

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <SelectRoot
        value={boardFilters.sprintId ?? 'all'}
        onValueChange={(v) => setBoardFilter('sprintId', v === 'all' ? null : v)}
      >
        <SelectTrigger className="w-44">
          <SelectValue placeholder="All sprints" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All sprints</SelectItem>
          {Object.values(sprints).map((s) => (
            <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>

      <SelectRoot
        value={boardFilters.assigneeId ?? 'all'}
        onValueChange={(v) => setBoardFilter('assigneeId', v === 'all' ? null : v)}
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Assignee" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All members</SelectItem>
          {Object.values(users).map((u) => (
            <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>

      <SelectRoot
        value={boardFilters.type ?? 'all'}
        onValueChange={(v) => setBoardFilter('type', v === 'all' ? null : v)}
      >
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          {TYPES.map((t) => (
            <SelectItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </div>
  );
}
