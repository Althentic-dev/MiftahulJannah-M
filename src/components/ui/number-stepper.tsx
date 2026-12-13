import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

interface NumberStepperProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
}

/** Pengganti input number bawaan: tombol minus/plus kustom + input teks. */
export function NumberStepper({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 10,
  step = 1,
  disabled = false,
  className,
}: NumberStepperProps) {
  const clampValue = (next: number) => onChange(Math.min(max, Math.max(min, next)));

  return (
    <div
      className={cn(
        'inline-flex items-stretch overflow-hidden rounded-md border border-border-strong bg-card focus-within:ring-2 focus-within:ring-accent-600 focus-within:ring-offset-2 focus-within:ring-offset-canvas',
        disabled && 'opacity-60',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => clampValue(value - step)}
        disabled={disabled || value <= min}
        aria-label={`Kurangi ${label}`}
        className="inline-flex h-11 w-11 items-center justify-center text-primary-700 transition-colors hover:bg-primary-50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value.replace(/[^0-9]/g, '')) || 0)}
        onBlur={(event) => clampValue(Number(event.target.value) || min)}
        className="w-14 min-w-0 border-x border-border bg-transparent text-center text-sm font-bold text-ink outline-none"
      />
      <button
        type="button"
        onClick={() => clampValue(value + step)}
        disabled={disabled || value >= max}
        aria-label={`Tambah ${label}`}
        className="inline-flex h-11 w-11 items-center justify-center text-primary-700 transition-colors hover:bg-primary-50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
