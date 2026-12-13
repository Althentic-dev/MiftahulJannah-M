import { opsiPG } from '@/data/modul/evaluasi';
import type { PgKey, SoalPG } from '@/data/modul/types';
import { cn } from '@/lib/cn';

interface PgOptionsProps {
  soal: SoalPG;
  name: string;
  value: PgKey | undefined;
  onChange: (value: PgKey) => void;
  error?: string;
}

/** Pilihan jawaban PG berupa kartu A–D dengan teks opsi lengkap. */
export function PgOptions({ soal, name, value, onChange, error }: PgOptionsProps) {
  return (
    <fieldset
      className="min-w-0"
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className="mb-2 text-sm font-semibold leading-snug text-ink">
        {soal.id}. {soal.pertanyaan}
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {opsiPG.map((letter) => {
          const checked = value === letter;
          return (
            <label
              key={letter}
              className={cn(
                'flex min-h-touch cursor-pointer items-start gap-2.5 rounded-md border p-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-accent-600 focus-within:ring-offset-2 focus-within:ring-offset-canvas',
                checked
                  ? 'border-accent-600 bg-accent-50 text-ink'
                  : 'border-border-strong bg-card text-ink-secondary hover:bg-subtle',
              )}
            >
              <input
                type="radio"
                name={name}
                value={letter}
                checked={checked}
                onChange={() => onChange(letter)}
                className="sr-only"
              />
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-pill text-xs font-bold',
                  checked
                    ? 'bg-accent-600 text-ink-inverse'
                    : 'bg-subtle text-ink-secondary',
                )}
                aria-hidden="true"
              >
                {letter}
              </span>
              <span className="leading-relaxed">{soal.pilihan[letter]}</span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
