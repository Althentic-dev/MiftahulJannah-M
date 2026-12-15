import { PageHeader } from '@/components/layout/PageHeader';
import { TujuanPembelajaranCard } from '@/features/belajar/TujuanPembelajaranCard';
import { BahanAjarPanel } from '@/features/belajar/BahanAjarPanel';

export default function MateriPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Materi"
        title="Bahan Ajar Interaksi Sosial"
        description="Lima unit materi dari Lampiran A: lingkungan sekitar, interaksi sosial, bentuk interaksi, nilai gotong royong, dan norma masyarakat."
      />
      <TujuanPembelajaranCard />
      <BahanAjarPanel />
    </div>
  );
}
