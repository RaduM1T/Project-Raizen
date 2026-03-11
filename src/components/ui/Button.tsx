import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent] disabled:pointer-events-none disabled:opacity-50 cursor-pointer text-sm',
  {
    variants: {
      variant: {
        default:   'bg-[--color-accent] text-white hover:bg-[--color-accent-hover]',
        secondary: 'bg-[--color-bg-elevated] text-[--color-text-primary] hover:bg-[--color-border]',
        ghost:     'text-[--color-text-muted] hover:bg-[--color-bg-elevated] hover:text-[--color-text-primary]',
        danger:    'bg-red-600 text-white hover:bg-red-700',
        outline:   'border border-[--color-border] bg-transparent text-[--color-text-primary] hover:bg-[--color-bg-elevated]',
      },
      size: {
        sm: 'h-7 px-2 text-xs',
        md: 'h-8 px-3',
        lg: 'h-10 px-4',
        icon: 'h-8 w-8 p-0',
        'icon-sm': 'h-6 w-6 p-0',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
