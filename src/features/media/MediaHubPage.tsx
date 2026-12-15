import { Link } from 'react-router-dom';
import { Award, Gamepad2, Lock, Star } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { StarRating } from '@/components/media/StarRating';
import { SoundToggle } from '@/components/media/SoundToggle';
import { useGameProgress } from '@/hooks/useGameProgress';
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_STARS_PER_GAME,
  MAX_TOTAL_STARS,
  pointsForStars,
} from '@/lib/games';
import { gameMeta, gameOrder } from '@/features/media/game-meta';

export default function MediaHubPage() {
  const { byGame, totalStars, points, loading } = useGameProgress();
  const played = [...byGame.values()].filter((entry) => entry.plays > 0).length;
  const certificatePercent = Math.min(
    100,
    Math.round((totalStars / CERTIFICATE_STAR_THRESHOLD) * 100),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Media Digital"
        title="Ruang Bermain & Tantangan"
        description="Kumpulkan bintang lewat mini-game interaksi sosial. Semua tersimpan di perangkat ini."
        actions={
          <Badge variant="terracotta">
            <Gamepad2 className="h-3 w-3" aria-hidden="true" />
            {gameOrder.length} tantangan
          </Badge>
        }
      />

      <Card variant="hero">
        <CardHeader className="gap-3">
          <p className="text-xs font-bold uppercase tracking-wide text-accent-200">
            Koleksi bintang
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <StarRating stars={Math.min(3, Math.ceil(totalStars / 3))} size={24} />
            <p className="font-display text-2xl font-extrabold text-ink-inverse">
              {totalStars}/{MAX_TOTAL_STARS}
            </p>
            <Badge variant="terracotta">{points} poin</Badge>
          </div>
          <CardDescription className="text-accent-100">
            {loading
              ? 'Memuat koleksi bintang...'
              : `${played} dari ${gameOrder.length} tantangan pernah dimainkan. Bintang terbaik per game disimpan untuk profil ini.`}
          </CardDescription>
          <div className="rounded-md bg-primary-950 p-2.5">
            <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-bold text-accent-100">
              <span>Menuju sertifikat</span>
              <span>
                {Math.min(totalStars, CERTIFICATE_STAR_THRESHOLD)}/{CERTIFICATE_STAR_THRESHOLD}{' '}
                bintang
              </span>
            </div>
            <Progress
              value={certificatePercent}
              className="bg-primary-700"
              indicatorClassName="bg-accent-500"
              aria-label={`Progres sertifikat ${certificatePercent}%`}
            />
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link to="/media/bintang" className={buttonVariants({ variant: 'accent' })}>
              <Star className="h-4 w-4" aria-hidden="true" />
              Koleksi bintang
            </Link>
            <Link
              to="/media/sertifikat"
              className={buttonVariants({
                variant: 'outline',
                className: 'border-primary-700 bg-transparent text-ink-inverse hover:bg-primary-700',
              })}
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              Sertifikat
            </Link>
          </div>
        </CardHeader>
      </Card>

      <section aria-labelledby="daftar-game" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="daftar-game" className="font-display text-lg font-bold text-ink">
            Petualangan Game
          </h2>
          <SoundToggle />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gameOrder.map((key) => {
            const meta = gameMeta[key];
            const stars = byGame.get(key)?.bestStars ?? 0;
            const plays = byGame.get(key)?.plays ?? 0;
            return (
              <Card key={key} className="flex h-full flex-col">
                <CardHeader className="gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                      <meta.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    {meta.available ? (
                      <StarRating
                        stars={stars}
                        label={`Bintang terbaik ${stars} dari ${MAX_STARS_PER_GAME}`}
                      />
                    ) : (
                      <Badge variant="neutral">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Segera
                      </Badge>
                    )}
                  </div>
                  <CardTitle>{meta.title}</CardTitle>
                  <CardDescription className="flex-1">{meta.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-2">
                  <p className="text-xs text-ink-muted">
                    {plays > 0
                      ? `Dimainkan ${plays}× • ${pointsForStars(stars)} poin`
                      : 'Belum dimainkan'}
                  </p>
                  {meta.available && meta.to ? (
                    <Link
                      to={meta.to}
                      className={buttonVariants({
                        variant: stars > 0 ? 'outline' : 'primary',
                        className: 'w-full',
                      })}
                    >
                      {stars > 0 ? 'Main lagi' : 'Mainkan'}
                    </Link>
                  ) : (
                    <Button variant="secondary" className="w-full" disabled>
                      Segera hadir
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Card variant="callout">
        <CardContent className="space-y-1.5 pt-5 text-sm text-ink">
          <p className="font-bold">Cara mendapat bintang</p>
          <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
            <li>Setiap tantangan memberi maksimal {MAX_STARS_PER_GAME} bintang.</li>
            <li>Bintang terbaik disimpan; bermain lagi tidak menurunkan koleksimu.</li>
            <li>
              Kumpulkan {CERTIFICATE_STAR_THRESHOLD} bintang untuk membuka sertifikat pencapaian.
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
