import { BookKey, EyeOff } from 'lucide-react';
import { evaluasiSumatif, rubrikKinerja } from '@/data/modul';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function KunciJawabanPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 rounded-md border border-warning bg-warning-bg p-3 text-sm text-ink">
        <EyeOff className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
        <p>
          <strong>Khusus guru/pendamping.</strong> Jangan menampilkan halaman ini kepada siswa saat
          mereka sedang mengerjakan evaluasi.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookKey className="h-4 w-4 text-primary-700" aria-hidden="true" />
            Kunci Evaluasi Sumatif
          </CardTitle>
          <CardDescription>Lampiran D.1 MODUL_AJAR.md.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
              Pilihan Ganda
            </p>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {evaluasiSumatif.pg.map((soal) => (
                <li
                  key={soal.id}
                  className="flex items-center justify-between rounded-md border border-border px-2.5 py-2 text-sm"
                >
                  <span className="text-ink-secondary">No. {soal.id}</span>
                  <Badge variant="indigo">{soal.kunci}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">
              Uraian & Rincian Skor
            </p>
            {evaluasiSumatif.uraian.map((soal) => (
              <div key={soal.id} className="rounded-md border border-border p-3 text-sm">
                <p className="font-semibold text-ink">
                  {soal.id}. {soal.pertanyaan}
                </p>
                <p className="mt-1 whitespace-pre-line text-ink-secondary">
                  {soal.jawabanDiharapkan}
                </p>
                <p className="mt-1 whitespace-pre-line text-xs text-ink-secondary">
                  {soal.rincianSkor}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card variant="callout">
        <CardContent className="space-y-1.5 pt-5 text-sm text-ink">
          <p className="font-bold">Pedoman Penskoran</p>
          <p>{evaluasiSumatif.pedomanPenskoran}</p>
          <p>{rubrikKinerja.perhitungan}</p>
        </CardContent>
      </Card>
    </div>
  );
}
