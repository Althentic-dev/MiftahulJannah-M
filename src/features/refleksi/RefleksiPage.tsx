import { NotebookPen } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function RefleksiPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Refleksi & Glosarium"
        title="Refleksi Belajarku"
        description="Tuliskan refleksi pembelajaran dan cari istilah penting di glosarium."
      />
      <EmptyState
        icon={NotebookPen}
        title="Refleksi belum tersedia"
        description="Form refleksi dan glosarium akan muncul di halaman ini."
      />
    </div>
  );
}
