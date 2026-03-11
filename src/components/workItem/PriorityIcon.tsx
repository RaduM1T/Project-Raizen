import { PRIORITY_CONFIG } from '@/lib/constants';
import type { Priority } from '@/types';
import { Tooltip } from '@/components/ui/Tooltip';

interface PriorityIconProps {
  priority: Priority;
  size?: number;
  showTooltip?: boolean;
}

export function PriorityIcon({ priority, size = 14, showTooltip = true }: PriorityIconProps) {
  const { color, label } = PRIORITY_CONFIG[priority];

  const bars: Record<Priority, number[]> = {
    critical: [3, 5, 7, 9],
    high:     [3, 5, 7],
    medium:   [3, 5],
    low:      [3],
  };

  const icon = (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className="shrink-0">
      {bars[priority].map((h, i) => (
        <rect
          key={i}
          x={2 + i * 3}
          y={14 - h}
          width="2"
          height={h}
          rx="0.5"
          fill={color}
        />
      ))}
    </svg>
  );

  if (!showTooltip) return icon;

  return <Tooltip content={label}>{icon}</Tooltip>;
}
