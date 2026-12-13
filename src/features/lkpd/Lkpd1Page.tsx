import { useLiveQuery } from 'dexie-react-hooks';
import { ClipboardCheck, Trophy } from 'lucide-react';
import { lkpd1 } from '@/data/modul';
import type { Lkpd1Submission } from '@/db/database';
import { getLkpd1 } from '@/db/repositories/lkpdRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSkeleton } from '@/components/feedback/LoadingSkeleton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { NoProfileNotice } from '@/features/lkpd/components/NoProfileNotice';
import { Lkpd1Form } from '@/features/lkpd/Lkpd1Form';

export default function Lkpd1Page() {
  const { profileId, profile } = useProfile();
  const saved = useLiveQuery(
    () => (profileId ? getLkpd1(profileId) : undefined),
    [profileId],
    null as Lkpd1Submission | null | undefined,
  );

  const statusBadge = saved ? (
    <Badge variant={saved.status === 'submitted' ? 'indigo' : 'amber'}>
      {saved.status === 'submitted' ? 'Sudah dikumpulkan' : 'Draft tersimpan'}
    </Badge>
  ) : undefined;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="LKPD 1"
        title={lkpd1.judul}
        description="Isi identitas kelompok, kerjakan Kegiatan A–C, lalu simpan draft atau kumpulkan. Semua jawaban tersimpan di perangkat ini."
        actions={statusBadge}
      />

      {saved ? (
        <Card variant="callout">
          <CardContent className="flex flex-wrap items-center gap-3 pt-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-card text-accent-600 shadow-sm">
              {saved.status === 'submitted' ? (
                <Trophy className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink">
                Skor otomatis Kegiatan A: {saved.skorOtomatisKegiatanA}
              </p>
              <p className="text-xs text-ink-secondary">
                {saved.status === 'submitted'
                  ? 'LKPD sudah dikumpulkan. Kamu masih bisa memperbaiki jawaban.'
                  : 'Draft tersimpan. Lengkapi semua bagian sebelum mengumpulkan.'}
              </p>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {!profileId ? (
        <NoProfileNotice />
      ) : saved === null ? (
        <PageSkeleton />
      ) : (
        <Lkpd1Form key={profileId} initial={saved} profile={profile} />
      )}
    </div>
  );
}
