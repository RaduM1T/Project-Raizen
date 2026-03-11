import { STATUS_CONFIG } from '@/lib/constants';
import type { Status } from '@/types';
import { cn } from '@/lib/cn';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, color, bgColor } = STATUS_CONFIG[status];
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', className)}
      style={{ color, backgroundColor: bgColor }}
    >
      {label}
    </span>
  );
}
