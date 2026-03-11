import { useUIStore } from '@/stores/uiStore';
import { useUserStore } from '@/stores/userStore';
import {
  SelectRoot, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/Select';
import type { WorkItemType, Priority } from '@/types';

const TYPES: WorkItemType[] = ['epic', 'feature', 'story', 'task', 'bug'];
const PRIORITIES: Priority[] = ['critical', 'high', 'medium', 'low'];

export function BacklogFilters() {
  const { backlogFilters, setBacklogFilter } = useUIStore();
  const users = useUserStore((s) => s.users);

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <SelectRoot
        value={backlogFilters.type ?? 'all'}
        onValueChange={(v) => setBacklogFilter('type', v === 'all' ? null : v)}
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

      <SelectRoot
        value={backlogFilters.priority ?? 'all'}
        onValueChange={(v) => setBacklogFilter('priority', v === 'all' ? null : v)}
      >
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          {PRIORITIES.map((p) => (
            <SelectItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>

      <SelectRoot
        value={backlogFilters.assigneeId ?? 'all'}
        onValueChange={(v) => setBacklogFilter('assigneeId', v === 'all' ? null : v)}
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
    </div>
  );
}
