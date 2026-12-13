import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowRight, BookOpen, Gamepad2, Target, type LucideIcon } from 'lucide-react';
import { db } from '@/db/database';
import { skenarioPertemuan1, skenarioPertemuan2 } from '@/data/modul';
import { MAX_TOTAL_STARS, sumStars } from '@/lib/games';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';

interface ProgressCardProps {
  to: string;
  label: string;
  icon: LucideIcon;
  value: number;
  max: number;
  detail: string;
  badge: string;
  badgeVariant: NonNullable<BadgeProps['variant']>;
}

function ProgressCard({
  to,
  label,
  icon: Icon,
  value,
  max,
  detail,
  badge,
  badgeVariant,
}: ProgressCardProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <Link to={to} className="group rounded-lg">
      <Card className="h-full transition-shadow group-hover:shadow-md">
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Icon className="h-4 w-4 text-primary-700" aria-hidden="true" />
              {label}
            </span>
            <Badge variant={badgeVariant}>{badge}</Badge>
          </div>
          <Progress value={percent} aria-label={`Progres ${label}: ${percent}%`} />
          <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
            <span>{detail}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ProgressOverview({ profileId }: { profileId: string }) {
  const data = useLiveQuery(async () => {
    const [progress, attempts, gameProgress] = await Promise.all([
      db.pertemuanProgress.where('profileId').equals(profileId).toArray(),
      db.evaluasiAttempts.where('profileId').equals(profileId).toArray(),
      db.gameProgress.where('profileId').equals(profileId).toArray(),
    ]);
    return { progress, attempts, gameProgress };
  }, [profileId]);

  if (!data) {
    return (
      <div className="grid gap-4 sm:grid-cols-2" aria-busy="true" aria-label="Memuat progres">
        <Skeleton className="h-[118px] w-full rounded-lg" />
        <Skeleton className="h-[118px] w-full rounded-lg" />
        <Skeleton className="h-[118px] w-full rounded-lg" />
      </div>
    );
  }

  const p1Done =
    data.progress.find((item) => item.pertemuan === 1)?.completedStepIds.length ?? 0;
  const p2Done =
    data.progress.find((item) => item.pertemuan === 2)?.completedStepIds.length ?? 0;
  const bestScore = data.attempts.length
    ? Math.max(...data.attempts.map((attempt) => attempt.nilaiAkhir))
    : null;
  const totalStars = sumStars(data.gameProgress);

  const progressState = (done: number, total: number) => {
    if (done >= total) return { badge: 'Selesai', variant: 'indigo' as const };
    if (done > 0) return { badge: 'Berjalan', variant: 'terracotta' as const };
    return { badge: 'Belum', variant: 'neutral' as const };
  };

  const p1 = progressState(p1Done, skenarioPertemuan1.length);
  const p2 = progressState(p2Done, skenarioPertemuan2.length);

  return (
    <section aria-labelledby="progres-belajar" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="progres-belajar" className="font-display text-lg font-bold text-ink">
          Progres Belajarmu
        </h2>
        <Badge variant="indigo">Tersimpan lokal</Badge>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ProgressCard
          to="/belajar"
          label="Pertemuan 1"
          icon={BookOpen}
          value={p1Done}
          max={skenarioPertemuan1.length}
          detail={`${p1Done} dari ${skenarioPertemuan1.length} langkah`}
          badge={p1.badge}
          badgeVariant={p1.variant}
        />
        <ProgressCard
          to="/belajar"
          label="Pertemuan 2"
          icon={BookOpen}
          value={p2Done}
          max={skenarioPertemuan2.length}
          detail={`${p2Done} dari ${skenarioPertemuan2.length} langkah`}
          badge={p2.badge}
          badgeVariant={p2.variant}
        />
        <ProgressCard
          to="/media"
          label="Media Digital"
          icon={Gamepad2}
          value={totalStars}
          max={MAX_TOTAL_STARS}
          detail={`${totalStars} dari ${MAX_TOTAL_STARS} bintang`}
          badge={totalStars > 0 ? 'Ada bintang' : 'Belum'}
          badgeVariant={totalStars > 0 ? 'terracotta' : 'neutral'}
        />
        <ProgressCard
          to="/evaluasi"
          label="Evaluasi"
          icon={Target}
          value={bestScore ?? 0}
          max={100}
          detail={bestScore !== null ? `Nilai terbaik ${bestScore}` : 'Belum ada percobaan'}
          badge={bestScore !== null ? 'Ada nilai' : 'Belum'}
          badgeVariant={bestScore !== null ? 'indigo' : 'neutral'}
        />
      </div>
    </section>
  );
}
