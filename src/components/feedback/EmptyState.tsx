import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border-strong bg-card px-6 py-10 text-center',
        className,
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-pill bg-primary-50">
        <Icon className="h-7 w-7 text-primary-700" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h3 className="font-display text-base font-bold text-ink">{title}</h3>
        {description ? (
          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
