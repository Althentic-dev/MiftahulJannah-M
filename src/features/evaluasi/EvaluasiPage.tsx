import { evaluasiSumatif } from '@/data/modul';
import { useProfile } from '@/features/home/ProfileProvider';
import { PageHeader } from '@/components/layout/PageHeader';
import { NoProfileNotice } from '@/features/lkpd/components/NoProfileNotice';
import { EvaluasiForm } from '@/features/evaluasi/EvaluasiForm';
import { EvaluasiHistory } from '@/features/evaluasi/EvaluasiHistory';

export default function EvaluasiPage() {
  const { profileId, profile } = useProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Asesmen Sumatif"
        title={evaluasiSumatif.judul}
        description="10 soal pilihan ganda (maks 80) dan 2 soal uraian (maks 20). Nilai akhir maksimal 100."
      />
      {!profileId ? (
        <NoProfileNotice />
      ) : (
        <EvaluasiForm key={profileId} profile={profile} />
      )}
      {profileId ? <EvaluasiHistory profileId={profileId} /> : null}
    </div>
  );
}
