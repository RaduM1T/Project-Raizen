import { cn } from '@/lib/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: string;
  bg?: string;
}

export function Badge({ className, color, bg, style, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        className
      )}
      style={{ color, backgroundColor: bg, ...style }}
      {...props}
    />
  );
}
