import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/cn';

interface BrandProps {
  className?: string;
  compact?: boolean;
  to?: string;
}

export function Brand({ className, compact = false, to = '/' }: BrandProps) {
  return (
    <Link
      to={to}
      aria-label="Harmoni Sekitar, kembali ke Beranda"
      className={cn('flex min-h-touch items-center gap-2.5 rounded-md', className)}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-900 shadow-sm">
        <BookOpen className="h-5 w-5 text-accent-200" aria-hidden="true" />
      </span>
      {!compact ? (
        <span className="flex min-w-0 flex-col">
          <span className="truncate font-display text-base font-extrabold leading-tight text-ink">
            Harmoni Sekitar
          </span>
          <span className="truncate text-xs font-medium text-ink-muted">IPAS Kelas IV</span>
        </span>
      ) : null}
    </Link>
  );
}
