import type { Sprint, WorkItem } from '@/types';

interface BurndownChartProps {
  sprint: Sprint;
  items: WorkItem[];
}

export function BurndownChart({ sprint, items }: BurndownChartProps) {
  const totalPts = items.reduce((s, i) => s + (i.storyPoints ?? 0), 0);
  const donePts  = items.filter((i) => i.status === 'done').reduce((s, i) => s + (i.storyPoints ?? 0), 0);

  const start = new Date(sprint.startDate).getTime();
  const end   = new Date(sprint.endDate).getTime();
  const today = Date.now();
  const totalDays = Math.max(1, Math.ceil((end - start) / 86400000));
  const daysElapsed = Math.min(totalDays, Math.max(0, Math.ceil((today - start) / 86400000)));

  const W = 600, H = 240, PAD = 40;

  // Ideal line: from (0, totalPts) to (totalDays, 0)
  const idealPoints = [
    `${PAD},${PAD}`,
    `${W - PAD},${PAD + H}`,
  ].join(' ');

  // Actual line: from (0, totalPts) to (today, remaining)
  const remaining = totalPts - donePts;
  const x0 = PAD;
  const y0 = PAD;
  const x1 = PAD + (daysElapsed / totalDays) * (W - PAD * 2);
  const y1 = PAD + ((remaining) / Math.max(1, totalPts)) * H;

  const actualPoints = `${x0},${y0} ${x1},${y1}`;

  const yLabels = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    y: PAD + (1 - t) * H,
    val: Math.round(t * totalPts),
  }));

  const dayLabels = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    x: PAD + t * (W - PAD * 2),
    day: Math.round(t * totalDays),
  }));

  return (
    <svg viewBox={`0 0 ${W} ${H + 40}`} className="w-full" aria-label="Burndown chart">
      {/* Grid */}
      {yLabels.map(({ y, val }) => (
        <g key={y}>
          <line x1={PAD} x2={W - PAD} y1={y} y2={y} stroke="#2e3347" strokeWidth={1} />
          <text x={PAD - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#94a3b8">{val}</text>
        </g>
      ))}

      {dayLabels.map(({ x, day }) => (
        <text key={day} x={x} y={PAD + H + 16} textAnchor="middle" fontSize={10} fill="#94a3b8">
          Day {day}
        </text>
      ))}

      {/* Ideal */}
      <polyline points={idealPoints} fill="none" stroke="#475569" strokeWidth={2} strokeDasharray="6 4" />

      {/* Actual */}
      <polyline points={actualPoints} fill="none" stroke="#6366f1" strokeWidth={2.5} />

      {/* Axes */}
      <line x1={PAD} x2={PAD} y1={PAD} y2={PAD + H} stroke="#2e3347" strokeWidth={1} />
      <line x1={PAD} x2={W - PAD} y1={PAD + H} y2={PAD + H} stroke="#2e3347" strokeWidth={1} />

      {/* Legend */}
      <g>
        <line x1={W - 160} x2={W - 140} y1={PAD + 12} y2={PAD + 12} stroke="#475569" strokeWidth={2} strokeDasharray="4 3" />
        <text x={W - 135} y={PAD + 16} fontSize={11} fill="#94a3b8">Ideal</text>
        <line x1={W - 100} x2={W - 80} y1={PAD + 12} y2={PAD + 12} stroke="#6366f1" strokeWidth={2.5} />
        <text x={W - 75} y={PAD + 16} fontSize={11} fill="#94a3b8">Actual</text>
      </g>
    </svg>
  );
}
