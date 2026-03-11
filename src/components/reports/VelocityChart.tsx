import type { Sprint, WorkItem } from '@/types';

interface VelocityChartProps {
  sprints: Sprint[];
  items: WorkItem[];
}

export function VelocityChart({ sprints, items }: VelocityChartProps) {
  const completed = sprints.filter((s) => s.state === 'completed');

  const data = completed.map((sprint) => {
    const pts = items
      .filter((i) => i.sprintId === sprint.id && i.status === 'done')
      .reduce((s, i) => s + (i.storyPoints ?? 0), 0);
    return { sprint, pts };
  });

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-sm text-[--color-text-muted]">
        No completed sprints yet
      </div>
    );
  }

  const maxPts = Math.max(1, ...data.map((d) => d.pts));
  const W = 600, H = 240, PAD = 40;
  const barW = Math.min(60, (W - PAD * 2) / data.length - 10);

  return (
    <svg viewBox={`0 0 ${W} ${H + 40}`} className="w-full" aria-label="Velocity chart">
      {/* Y axis labels */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const y = PAD + (1 - t) * H;
        const val = Math.round(t * maxPts);
        return (
          <g key={t}>
            <line x1={PAD} x2={W - PAD} y1={y} y2={y} stroke="#2e3347" strokeWidth={1} />
            <text x={PAD - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#94a3b8">{val}</text>
          </g>
        );
      })}

      {/* Bars */}
      {data.map(({ sprint, pts }, i) => {
        const barH = (pts / maxPts) * H;
        const x = PAD + i * ((W - PAD * 2) / data.length) + (W - PAD * 2) / data.length / 2 - barW / 2;
        const y = PAD + H - barH;
        return (
          <g key={sprint.id}>
            <rect x={x} y={y} width={barW} height={barH} rx={4} fill="#6366f1" />
            <text x={x + barW / 2} y={PAD + H + 16} textAnchor="middle" fontSize={10} fill="#94a3b8">
              {sprint.name.split('—')[0].trim()}
            </text>
            <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize={11} fontWeight="600" fill="#e2e8f0">
              {pts}
            </text>
          </g>
        );
      })}

      {/* Axes */}
      <line x1={PAD} x2={PAD} y1={PAD} y2={PAD + H} stroke="#2e3347" strokeWidth={1} />
      <line x1={PAD} x2={W - PAD} y1={PAD + H} y2={PAD + H} stroke="#2e3347" strokeWidth={1} />
    </svg>
  );
}
