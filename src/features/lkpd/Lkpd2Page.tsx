import { FilePenLine } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function Lkpd2Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="LKPD 2"
        title="Menganalisis Bentuk Interaksi Sosial dan Gotong Royong"
        description="Kegiatan A, B, dan simulasi musyawarah kelas akan tersedia di sini."
      />
      <EmptyState
        icon={FilePenLine}
        title="Lembar kerja belum siap"
        description="LKPD 2 interaktif sedang disiapkan. Kamu akan bisa mengklasifikasi peristiwa dan mencocokkan dampak."
      />
    </div>
  );
}
