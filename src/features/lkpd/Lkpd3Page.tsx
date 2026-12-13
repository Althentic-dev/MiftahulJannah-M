import { Palette } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function Lkpd3Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="LKPD 3 • Pengayaan"
        title="Studio Poster Gotong Royong"
        description="Kanvas poster, slogan ajakan, dan rubrik penilaian akan tersedia di halaman ini."
      />
      <EmptyState
        icon={Palette}
        title="Studio poster belum siap"
        description="Kanvas digital sedang disiapkan. Kamu akan bisa menggambar, memilih warna, dan mengekspor postermu sebagai PNG."
      />
    </div>
  );
}
