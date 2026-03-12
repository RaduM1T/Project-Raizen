import { useUIStore } from '@/stores/uiStore';
import { useUserStore } from '@/stores/userStore';
import { useSprintStore } from '@/stores/sprintStore';
import {
  SelectRoot, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/Select';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/cn';
import type { WorkItemType } from '@/types';

const TYPES: WorkItemType[] = ['epic', 'feature', 'story', 'task', 'bug'];

export function BoardFilters() {
  const { boardFilters, setBoardFilter, setBoardSearch } = useUIStore();
  const users = useUserStore((s) => s.users);
  const sprints = useSprintStore((s) => s.sprints);

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* Search */}
      <div className="relative">
        <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[--color-text-muted]" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search"
          value={boardFilters.search}
          onChange={(e) => setBoardSearch(e.target.value)}
          className="w-36 rounded-md border border-[--color-border] bg-white pl-8 pr-3 py-1.5 text-sm text-[--color-text-primary] placeholder:text-[--color-text-muted] focus:border-[--color-accent] focus:outline-none focus:ring-1 focus:ring-[--color-accent]"
        />
      </div>

      {/* Avatar group filter */}
      <div className="flex items-center gap-1">
        {Object.values(users).map((u) => {
          const active = boardFilters.assigneeId === u.id;
          return (
            <button
              key={u.id}
              title={u.name}
              onClick={() => setBoardFilter('assigneeId', active ? null : u.id)}
              className={cn(
                'rounded-full transition-all focus:outline-none',
                active ? 'ring-2 ring-[--color-accent] ring-offset-1' : 'opacity-60 hover:opacity-100'
              )}
            >
              <Avatar name={u.name} color={u.color} size="sm" />
            </button>
          );
        })}
      </div>

      {/* Type filter */}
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

      {/* Sprint filter */}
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
    </div>
  );
}
