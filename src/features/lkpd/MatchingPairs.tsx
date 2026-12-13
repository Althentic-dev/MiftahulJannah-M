import { useState } from 'react';
import { AlertCircle, Check, Link2, MousePointerClick } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/cn';

type DampakKode = 'a' | 'b';

interface MatchingPairsProps {
  kegiatan: ReadonlyArray<{ no: number; teks: string }>;
  dampak: ReadonlyArray<{ kode: DampakKode; teks: string }>;
  assignments: Partial<Record<1 | 2, DampakKode>>;
  onAssign: (kegiatanNo: 1 | 2, kode: DampakKode) => void;
  errors?: Partial<Record<1 | 2, string>>;
}

/**
 * Pencocokan klik-pasangkan: pilih kartu kegiatan, lalu pilih kartu dampaknya.
 * Alternatif aksesibel dari "tarik garis" pada modul cetak.
 */
export function MatchingPairs({ kegiatan, dampak, assignments, onAssign, errors }: MatchingPairsProps) {
  const [selected, setSelected] = useState<1 | 2 | null>(null);

  function handleDampakClick(kode: DampakKode) {
    if (!selected) return;
    onAssign(selected, kode);
    setSelected(null);
  }

  return (
    <div className="space-y-3">
      <p className="flex items-start gap-1.5 rounded-md bg-info-bg p-2.5 text-xs font-medium text-ink">
        <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-info" aria-hidden="true" />
        Ketuk satu kegiatan, lalu ketuk dampak yang cocok. Pilihan bisa diganti kapan saja.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">Kegiatan</p>
          {kegiatan.map((item) => {
            const no = item.no as 1 | 2;
            const assigned = assignments[no];
            const isSelected = selected === no;
            return (
              <div key={item.no}>
                <button
                  type="button"
                  onClick={() => setSelected(isSelected ? null : no)}
                  aria-pressed={isSelected}
                  className={cn(
                    'flex min-h-touch w-full items-center gap-2 rounded-md border p-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
                    isSelected
                      ? 'border-accent-600 bg-accent-50 shadow-sm'
                      : 'border-border bg-card hover:bg-subtle',
                  )}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-xs font-bold text-ink-inverse">
                    {item.no}
                  </span>
                  <span className="min-w-0 flex-1 leading-snug text-ink">{item.teks}</span>
                  {assigned ? (
                    <Badge variant="indigo">
                      <Link2 className="h-3 w-3" aria-hidden="true" />
                      {assigned}
                    </Badge>
                  ) : (
                    <Badge variant="neutral">Belum</Badge>
                  )}
                </button>
                {errors?.[no] ? (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs font-medium text-danger">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors[no]}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">Dampak</p>
          {dampak.map((item) => {
            const terpakai = Object.values(assignments).includes(item.kode);
            return (
              <button
                key={item.kode}
                type="button"
                onClick={() => handleDampakClick(item.kode)}
                disabled={!selected}
                className={cn(
                  'flex min-h-touch w-full items-center gap-2 rounded-md border p-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 disabled:cursor-not-allowed disabled:opacity-60',
                  terpakai
                    ? 'border-primary-100 bg-primary-50'
                    : 'border-border bg-card hover:bg-subtle',
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-accent-100 text-xs font-bold uppercase text-accent-700">
                  {item.kode}
                </span>
                <span className="min-w-0 flex-1 leading-snug text-ink">{item.teks}</span>
                {terpakai ? <Check className="h-4 w-4 shrink-0 text-primary-700" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
