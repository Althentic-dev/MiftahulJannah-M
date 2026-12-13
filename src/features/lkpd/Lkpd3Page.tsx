import { useLiveQuery } from 'dexie-react-hooks';
import { Palette, Trophy } from 'lucide-react';
import { lkpd3 } from '@/data/modul';
import type { Lkpd3Poster } from '@/db/database';
import { getLkpd3 } from '@/db/repositories/lkpdRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSkeleton } from '@/components/feedback/LoadingSkeleton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { NoProfileNotice } from '@/features/lkpd/components/NoProfileNotice';
import { Lkpd3Form } from '@/features/lkpd/Lkpd3Form';

export default function Lkpd3Page() {
  const { profileId, profile } = useProfile();
  const saved = useLiveQuery(
    () => (profileId ? getLkpd3(profileId) : undefined),
    [profileId],
    null as Lkpd3Poster | null | undefined,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="LKPD 3 • Pengayaan"
        title={lkpd3.judul}
        description="Buat poster digital bertema gotong royong, tulis slogan ajakanmu, lalu nilai karyamu dengan rubrik."
        actions={
          saved ? <Badge variant="terracotta">Karya tersimpan</Badge> : undefined
        }
      />

      {saved ? (
        <Card variant="callout">
          <CardContent className="flex flex-wrap items-center gap-3 pt-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-card text-accent-600 shadow-sm">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink">
                Nilai rubrik mandiri terakhir: {saved.nilaiPoster}
              </p>
              <p className="text-xs text-ink-secondary">
                Slogan: “{saved.slogan}” • Poster tersimpan aman di perangkat ini.
              </p>
            </div>
            <Badge variant="indigo">
              <Palette className="h-3 w-3" aria-hidden="true" />
              Karya digital
            </Badge>
          </CardContent>
        </Card>
      ) : null}

      {!profileId ? (
        <NoProfileNotice />
      ) : saved === null ? (
        <PageSkeleton />
      ) : (
        <Lkpd3Form key={profileId} initial={saved} profile={profile} />
      )}
    </div>
  );
}
