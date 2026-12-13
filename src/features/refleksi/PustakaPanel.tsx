import { daftarPustaka } from '@/data/modul';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function PustakaPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daftar Pustaka</CardTitle>
        <CardDescription>Sumber referensi modul ajar Harmoni Sekitar.</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="space-y-3">
          {daftarPustaka.map((referensi, index) => (
            <li
              key={index}
              className="flex gap-3 rounded-md border border-border bg-card p-4"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-primary-50 text-sm font-bold text-primary-700"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed text-ink-secondary">{referensi}</p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
