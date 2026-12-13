import type { LucideIcon } from 'lucide-react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ChoiceTone = 'neutral' | 'positive' | 'negative' | 'warning';

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
  icon?: LucideIcon;
  tone?: ChoiceTone;
}

interface ChoiceGroupProps<T extends string> {
  name: string;
  legend: string;
  options: ChoiceOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
  error?: string;
  hint?: string;
  className?: string;
}

const checkedTone: Record<ChoiceTone, string> = {
  neutral: 'border-accent-600 bg-accent-100 text-accent-700',
  positive: 'border-primary-600 bg-primary-50 text-primary-700',
  negative: 'border-danger bg-danger-bg text-danger',
  warning: 'border-warning bg-warning-bg text-warning',
};

/** Radio card kustom: input radio asli (tersembunyi) + label besar ramah sentuh. */
export function ChoiceGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  hint,
  className,
}: ChoiceGroupProps<T>) {
  const errorId = `${name}-error`;
  return (
    <fieldset
      className={cn('min-w-0', className)}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="mb-1.5 text-sm font-semibold text-ink">{legend}</legend>
      {hint ? <p className="mb-1.5 text-xs leading-relaxed text-ink-muted">{hint}</p> : null}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value === option.value;
          const Icon = option.icon;
          return (
            <label
              key={option.value}
              className={cn(
                'flex min-h-touch min-w-touch flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-center text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-accent-600 focus-within:ring-offset-2 focus-within:ring-offset-canvas',
                checked
                  ? checkedTone[option.tone ?? 'neutral']
                  : 'border-border-strong bg-card text-ink-secondary hover:bg-subtle',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-danger"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
