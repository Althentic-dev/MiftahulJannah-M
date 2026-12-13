import { ClipboardList } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function Lkpd1Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="LKPD 1"
        title="Mengamati Lingkungan Sekitar dan Interaksi Sosial"
        description="Kegiatan A, B, dan C akan tersedia pada lembar kerja interaktif."
      />
      <EmptyState
        icon={ClipboardList}
        title="Lembar kerja belum siap"
        description="LKPD 1 interaktif sedang disiapkan. Kamu akan bisa mengisi tabel dan menjawab analisis langsung di sini."
      />
    </div>
  );
}
