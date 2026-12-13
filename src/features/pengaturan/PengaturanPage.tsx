import { Settings } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function PengaturanPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Pengaturan"
        title="Data & Preferensi"
        description="Kelola profil, cadangkan progres, dan atur tampilan aplikasi."
      />
      <EmptyState
        icon={Settings}
        title="Pengaturan belum tersedia"
        description="Manajemen profil, ekspor/impor JSON, dan info PWA akan muncul di halaman ini."
      />
    </div>
  );
}
