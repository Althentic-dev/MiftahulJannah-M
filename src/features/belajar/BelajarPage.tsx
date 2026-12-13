import { BookOpen } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function BelajarPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Pertemuan 1 & 2"
        title="Belajar"
        description="Bahan ajar dan alur Discovery Learning tentang lingkungan sekitar serta interaksi sosial."
      />
      <EmptyState
        icon={BookOpen}
        title="Materi belum dimuat"
        description="Bahan ajar dan skenario pembelajaran sedang disiapkan. Silakan kembali lagi sebentar lagi."
      />
    </div>
  );
}
