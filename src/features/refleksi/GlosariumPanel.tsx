import { useMemo, useState } from 'react';
import { Search, SearchX } from 'lucide-react';
import { glosarium } from '@/data/modul';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Input } from '@/components/ui/input';

export function GlosariumPanel() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      glosarium.filter(
        (item) =>
          item.istilah.toLowerCase().includes(q) || item.definisi.toLowerCase().includes(q),
      ),
    [q],
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari istilah, misalnya: norma"
          className="pl-10"
          aria-label="Cari istilah glosarium"
        />
      </div>

      <p aria-live="polite" className="text-xs text-ink-muted">
        {filtered.length} dari {glosarium.length} istilah
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Istilah tidak ditemukan"
          description={`Tidak ada istilah yang cocok dengan "${query}". Coba kata lain.`}
        />
      ) : (
        <dl className="grid gap-3 sm:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-md border border-border bg-card p-4">
              <dt className="font-display text-sm font-bold text-primary-900">{item.istilah}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-secondary">{item.definisi}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
