import { Target } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function EvaluasiPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Asesmen Sumatif"
        title="Evaluasi"
        description="10 soal pilihan ganda dan 2 soal uraian untuk mengukur pemahamanmu."
      />
      <EmptyState
        icon={Target}
        title="Soal evaluasi belum dimuat"
        description="Evaluasi sumatif beserta riwayat percobaan akan tersedia di halaman ini."
      />
    </div>
  );
}
