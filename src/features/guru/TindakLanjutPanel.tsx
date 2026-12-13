import { Link } from 'react-router-dom';
import { LifeBuoy, Sparkles } from 'lucide-react';
import { rencanaAsesmen } from '@/data/modul';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function TindakLanjutPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card variant="callout">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Pengayaan
          </CardTitle>
          <CardDescription>Untuk peserta didik yang sudah mencapai TP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm leading-relaxed text-ink-secondary">{rencanaAsesmen.pengayaan}</p>
          <Link to="/lkpd/3" className={buttonVariants({ variant: 'accent', size: 'sm' })}>
            Buka Studio Poster LKPD 3
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LifeBuoy className="h-4 w-4 text-primary-700" aria-hidden="true" />
            Remedial
          </CardTitle>
          <CardDescription>Untuk peserta didik yang belum mencapai TP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm leading-relaxed text-ink-secondary">{rencanaAsesmen.remedial}</p>
          <Link to="/belajar" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Ulas Bahan Ajar
          </Link>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Alur Tindak Lanjut</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="grid gap-2 sm:grid-cols-3">
            {[
              'Cek skor LKPD 1, LKPD 2, dan evaluasi sumatif di tiap profil.',
              'Tandai siswa pada rubrik sikap & kinerja, lalu pilih tindak lanjut.',
              'Arahkan ke Pengayaan (LKPD 3) atau Remedial dengan kartu gambar.',
            ].map((langkah, index) => (
              <li key={index} className="flex gap-2 rounded-md bg-subtle p-3 text-sm text-ink-secondary">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-xs font-bold text-ink-inverse">
                  {index + 1}
                </span>
                {langkah}
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
