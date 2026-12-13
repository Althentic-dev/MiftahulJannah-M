import { Link } from 'react-router-dom';
import { Award, Info, LockKeyhole, Printer, Star } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { StarRating } from '@/components/media/StarRating';
import { useProfile } from '@/features/home/ProfileProvider';
import { useGameProgress } from '@/hooks/useGameProgress';
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_TOTAL_STARS,
  isCertificateEligible,
} from '@/lib/games';
import { formatTanggal, nowIso } from '@/lib/id';
import { gameMeta, gameOrder } from '@/features/media/game-meta';

export default function CertificatePage() {
  const { profile } = useProfile();
  const { byGame, totalStars, points, loading } = useGameProgress();
  const eligible = isCertificateEligible(totalStars);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Media Digital"
        title="Sertifikat Pencapaian"
        description={`Kumpulkan minimal ${CERTIFICATE_STAR_THRESHOLD} dari ${MAX_TOTAL_STARS} bintang untuk membuka sertifikat belajar.`}
        className="print:hidden"
        actions={
          eligible ? (
            <Button onClick={() => window.print()} variant="primary">
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak / simpan PDF
            </Button>
          ) : (
            <Badge variant="amber">Belum terbuka</Badge>
          )
        }
      />

      {loading ? (
        <Skeleton className="h-72 w-full rounded-xl" />
      ) : !eligible ? (
        <Card className="mx-auto max-w-2xl text-center">
          <CardHeader className="items-center gap-2">
            <span className="flex h-16 w-16 items-center justify-center rounded-pill bg-subtle text-ink-muted">
              <LockKeyhole className="h-8 w-8" aria-hidden="true" />
            </span>
            <CardTitle className="text-xl">Sertifikat masih terkunci</CardTitle>
            <CardDescription>
              Kamu punya <strong>{totalStars}</strong> bintang. Butuh {CERTIFICATE_STAR_THRESHOLD}{' '}
              bintang untuk membukanya.
            </CardDescription>
            <Progress
              value={(totalStars / CERTIFICATE_STAR_THRESHOLD) * 100}
              className="mt-2 w-full max-w-sm"
              aria-label="Progres menuju sertifikat"
            />
          </CardHeader>
          <CardContent className="space-y-2 text-left">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">
              Tantangan yang tersedia
            </p>
            <ul className="space-y-1.5">
              {gameOrder.map((key) => {
                const meta = gameMeta[key];
                const Icon = meta.icon;
                const stars = byGame.get(key)?.bestStars ?? 0;
                return (
                  <li
                    key={key}
                    className="flex items-center gap-2 rounded-md bg-subtle px-3 py-2 text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary-700" aria-hidden="true" />
                    <span className="min-w-0 flex-1 font-semibold text-ink">{meta.title}</span>
                    <StarRating stars={stars} size={13} label={`Bintang ${stars} dari 3`} />
                    {meta.available && meta.to ? (
                      <Link to={meta.to} className="text-xs font-bold text-primary-700 underline">
                        Main
                      </Link>
                    ) : (
                      <span className="text-xs text-ink-muted">Segera</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="pt-2">
              <Link to="/media" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                Kembali ke Media Digital
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <article
            aria-label="Sertifikat pencapaian"
            className="relative mx-auto max-w-3xl overflow-hidden rounded-xl border-[10px] border-double border-primary-900 bg-card p-5 text-center shadow-lg sm:p-10 print:max-w-none print:border-4 print:shadow-none"
          >
            <div
              className="pointer-events-none absolute inset-3 rounded-lg border border-accent-200"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-pill bg-accent-100"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-pill bg-primary-50"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-pill bg-primary-900 text-accent-200">
                <Award className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-600">
                Harmoni Sekitar
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-primary-900 sm:text-4xl">
                Sertifikat Pencapaian
              </h2>
              <p className="mt-3 text-xs text-ink-muted">Diberikan dengan bangga kepada</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-primary-900 sm:text-3xl">
                {profile?.namaSiswa ?? 'Siswa'}
              </p>
              {profile ? (
                <p className="text-sm font-bold text-ink-muted">
                  Kelas {profile.kelas} • {profile.namaKelompok}
                </p>
              ) : null}
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink">
                atas keberhasilan menyelesaikan rangkaian <strong>Media Digital</strong> pembelajaran
                “Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat” dengan koleksi{' '}
                <strong>
                  {totalStars} dari {MAX_TOTAL_STARS} bintang
                </strong>{' '}
                ({points} poin).
              </p>
              <div className="mx-auto mt-4 flex max-w-md flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-pill bg-accent-100 px-3 py-1.5 text-xs font-extrabold text-accent-700">
                  <Star className="h-3.5 w-3.5" aria-hidden="true" /> {totalStars} bintang
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-pill bg-primary-50 px-3 py-1.5 text-xs font-extrabold text-primary-700">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" /> {points} poin
                </span>
              </div>
              <div className="mt-8 flex flex-col items-center justify-between gap-5 text-xs sm:flex-row sm:items-end">
                <div className="text-center sm:text-left">
                  <p className="font-bold text-ink-muted">Tanggal</p>
                  <p className="font-extrabold text-primary-900">{formatTanggal(nowIso())}</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-lg italic text-primary-900">Harmoni Sekitar</p>
                  <div className="mx-auto mt-0.5 h-px w-44 bg-border" />
                  <p className="mt-0.5 font-bold text-ink-muted">Sertifikat belajar digital</p>
                </div>
              </div>
            </div>
          </article>

          <p className="mx-auto flex max-w-3xl items-start gap-1.5 text-[11px] leading-relaxed text-ink-muted print:hidden">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Ini adalah sertifikat pencapaian belajar dari aplikasi, bukan sertifikat resmi sekolah.
            Bintang tersimpan di perangkat ini; gunakan tombol cetak untuk menyimpan sebagai PDF.
          </p>

          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2 print:hidden">
            <Button onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak / simpan PDF
            </Button>
            <Link to="/media/bintang" className={buttonVariants({ variant: 'outline' })}>
              <Star className="h-4 w-4" aria-hidden="true" />
              Koleksi bintang
            </Link>
            <Link to="/media" className={buttonVariants({ variant: 'ghost' })}>
              Kembali ke Media Digital
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
