import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

export const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-pill border px-2.5 py-1 text-xs font-semibold leading-none',
  {
    variants: {
      variant: {
        indigo: 'border-primary-100 bg-primary-50 text-primary-700',
        terracotta: 'border-accent-200 bg-accent-100 text-accent-700',
        amber: 'border-warning bg-warning-bg text-warning',
        crimson: 'border-danger bg-danger-bg text-danger',
        neutral: 'border-border bg-subtle text-ink-secondary',
        info: 'border-info bg-info-bg text-info',
        outline: 'border-border-strong bg-transparent text-ink-secondary',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  ),
);
Badge.displayName = 'Badge';
