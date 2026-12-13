import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';

interface StarRatingProps {
  stars: number;
  max?: number;
  size?: number;
  label?: string;
  className?: string;
}

/** Rating bintang yang selalu mengumumkan nilai lengkap ke screen reader. */
export function StarRating({ stars, max = 3, size = 16, label, className }: StarRatingProps) {
  const clamped = Math.max(0, Math.min(max, stars));
  return (
    <span
      role="img"
      aria-label={label ?? `${clamped} dari ${max} bintang`}
      className={cn('inline-flex items-center gap-0.5', className)}
    >
      {Array.from({ length: max }).map((_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          style={{ width: size, height: size }}
          className={cn(
            'shrink-0',
            index < clamped
              ? 'fill-accent-500 text-accent-600'
              : 'fill-transparent text-border-strong',
          )}
        />
      ))}
    </span>
  );
}
