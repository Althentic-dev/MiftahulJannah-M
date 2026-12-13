import { Target } from 'lucide-react';
import { tujuanPembelajaran } from '@/data/modul';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function TujuanPembelajaranCard() {
  return (
    <Card>
      <CardHeader className="gap-1.5">
        <CardTitle className="flex items-center gap-2">
          <Target className="h-4 w-4 text-accent-600" aria-hidden="true" />
          Tujuan Pembelajaran
        </CardTitle>
        <CardDescription>Yang akan kamu capai setelah mengikuti dua pertemuan ini.</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="grid gap-2 sm:grid-cols-2">
          {tujuanPembelajaran.map((tujuan, index) => (
            <li
              key={index}
              className="flex gap-2.5 rounded-md bg-subtle p-3 text-sm leading-relaxed text-ink-secondary"
            >
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-xs font-bold text-ink-inverse"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span>{tujuan}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
