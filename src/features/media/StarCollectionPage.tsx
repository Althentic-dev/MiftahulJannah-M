import { Link } from 'react-router-dom';
import { Award, Crown, Flag, Star } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { StarRating } from '@/components/media/StarRating';
import { useGameProgress } from '@/hooks/useGameProgress';
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_STARS_PER_GAME,
  MAX_TOTAL_STARS,
  isCertificateEligible,
  pointsForStars,
} from '@/lib/games';
import { gameMeta, gameOrder } from '@/features/media/game-meta';

export default function StarCollectionPage() {
  const { byGame, totalStars, points, loading } = useGameProgress();
  const played = [...byGame.values()].filter((entry) => entry.plays > 0).length;

  const achievements = [
    {
      id: 'first-step',
      title: 'Langkah Pertama',
      description: 'Mainkan satu tantangan Media Digital.',
      icon: Flag,
      unlocked: played > 0,
    },
    {
      id: 'collector',
      title: 'Kolektor Bintang',
      description: 'Kumpulkan 3 bintang.',
      icon: Star,
      unlocked: totalStars >= 3,
    },
    {
      id: 'certificate-ready',
      title: 'Siap Sertifikat',
      description: `Kumpulkan ${CERTIFICATE_STAR_THRESHOLD} bintang untuk membuka sertifikat.`,
      icon: Award,
      unlocked: isCertificateEligible(totalStars),
    },
    {
      id: 'full-stars',
      title: 'Bintang Penuh',
      description: `Kumpulkan ${MAX_TOTAL_STARS} bintang dari semua tantangan.`,
      icon: Crown,
      unlocked: totalStars >= MAX_TOTAL_STARS,
    },
  ];
  const unlockedCount = achievements.filter((item) => item.unlocked).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Media Digital"
        title="Koleksi Bintang"
        description="Semua bintang dan lencana dari mini-game, tersimpan di perangkat ini."
        actions={
          <Badge variant="terracotta">
            {unlockedCount}/{achievements.length} lencana
          </Badge>
        }
      />

      <Card variant="hero">
        <CardHeader className="gap-2">
          <p className="text-xs font-bold uppercase tracking-wide text-accent-200">
            Total koleksi
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Star className="h-7 w-7 fill-accent-500 text-accent-600" aria-hidden="true" />
            <p className="font-display text-3xl font-extrabold text-ink-inverse">
              {totalStars}
              <span className="text-base font-semibold text-accent-100"> / {MAX_TOTAL_STARS} bintang</span>
            </p>
          </div>
          <CardDescription className="text-accent-100">
            {points} poin • {played}/{gameOrder.length} tantangan dimainkan
          </CardDescription>
          <Progress
            value={(totalStars / MAX_TOTAL_STARS) * 100}
            className="bg-primary-700"
            indicatorClassName="bg-accent-500"
            aria-label="Progres total bintang"
          />
          <div className="pt-1">
            <Link
              to="/media/sertifikat"
              className={buttonVariants({
                variant: 'outline',
                className: 'border-primary-700 bg-transparent text-ink-inverse hover:bg-primary-700',
              })}
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              Buka sertifikat
            </Link>
          </div>
        </CardHeader>
      </Card>

      <section aria-labelledby="per-game" className="space-y-3">
        <h2 id="per-game" className="font-display text-lg font-bold text-ink">
          Bintang per tantangan
        </h2>
        {loading ? (
          <Skeleton className="h-20 w-full rounded-lg" />
        ) : (
          <div className="space-y-2">
            {gameOrder.map((key) => {
              const meta = gameMeta[key];
              const progress = byGame.get(key);
              const stars = progress?.bestStars ?? 0;
              return (
                <Card key={key}>
                  <CardContent className="flex flex-wrap items-center gap-3 p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                      <meta.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-ink">{meta.title}</h3>
                      <p className="text-xs text-ink-muted">
                        {progress?.plays
                          ? `${progress.plays}× dimainkan • skor terbaik ${progress.bestScore} • ${pointsForStars(stars)} poin`
                          : meta.available
                            ? 'Belum dimainkan'
                            : 'Segera hadir'}
                      </p>
                    </div>
                    <StarRating
                      stars={stars}
                      label={`Bintang terbaik ${stars} dari ${MAX_STARS_PER_GAME}`}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section aria-labelledby="achievements" className="space-y-3">
        <h2 id="achievements" className="font-display text-lg font-bold text-ink">
          Lencana pencapaian
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? 'border-accent-200 bg-accent-50' : 'opacity-80'}
            >
              <CardContent className="flex items-start gap-2 p-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-pill ${
                    achievement.unlocked
                      ? 'bg-accent-600 text-ink-inverse'
                      : 'bg-subtle text-ink-muted'
                  }`}
                >
                  <achievement.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink">{achievement.title}</h3>
                  <p className="text-xs leading-snug text-ink-secondary">
                    {achievement.description}
                  </p>
                  <p
                    className={`mt-1 text-[10px] font-bold uppercase ${
                      achievement.unlocked ? 'text-primary-700' : 'text-ink-muted'
                    }`}
                  >
                    {achievement.unlocked ? 'Terbuka' : 'Terkunci'}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
