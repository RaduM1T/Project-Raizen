import * as SelectPrimitive from '@radix-ui/react-select';
import { cn } from '@/lib/cn';

export const SelectRoot = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;
export const SelectGroup = SelectPrimitive.Group;

interface SelectTriggerProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> {
  className?: string;
}

export function SelectTrigger({ className, children, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        'flex h-8 items-center justify-between gap-1 rounded-md border border-[--color-border] bg-[--color-bg-elevated] px-3 py-1 text-sm text-[--color-text-primary] focus:outline-none focus:ring-1 focus:ring-[--color-accent] disabled:opacity-50 cursor-pointer whitespace-nowrap',
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

interface SelectContentProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> {
  className?: string;
}

export function SelectContent({ className, children, ...props }: SelectContentProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        className={cn(
          'z-50 min-w-[8rem] overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-bg-surface)] shadow-lg',
          className
        )}
        position="popper"
        sideOffset={4}
        {...props}
      >
        <SelectPrimitive.Viewport className="p-1">
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

interface SelectItemProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> {
  className?: string;
}

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex cursor-pointer select-none items-center rounded px-2 py-1.5 text-sm text-[--color-text-primary] outline-none hover:bg-[--color-bg-elevated] data-[highlighted]:bg-[--color-bg-elevated] data-[state=checked]:text-[--color-accent]',
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export function SelectLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <SelectPrimitive.Label className={cn('px-2 py-1 text-xs text-[--color-text-muted]', className)}>
      {children}
    </SelectPrimitive.Label>
  );
}
