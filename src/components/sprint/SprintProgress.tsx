import type { WorkItem } from '@/types';

interface SprintProgressProps {
  items: WorkItem[];
}

export function SprintProgress({ items }: SprintProgressProps) {
  const total = items.length;
  const done  = items.filter((i) => i.status === 'done').length;
  const pct   = total === 0 ? 0 : Math.round((done / total) * 100);

  const totalPts = items.reduce((s, i) => s + (i.storyPoints ?? 0), 0);
  const donePts  = items.filter((i) => i.status === 'done').reduce((s, i) => s + (i.storyPoints ?? 0), 0);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-[--color-text-muted]">
        <span>{done}/{total} items done</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-[--color-bg-elevated] overflow-hidden">
        <div
          className="h-full rounded-full bg-[--color-accent] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-[--color-text-muted]">
        <span>{donePts} / {totalPts} points</span>
      </div>
    </div>
  );
}
