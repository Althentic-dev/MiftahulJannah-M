import { GraduationCap } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';

export default function GuruPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Mode Guru"
        title="Pendampingan & Asesmen"
        description="Kunci jawaban, rubrik sikap dan kinerja, serta refleksi guru."
      />
      <EmptyState
        icon={GraduationCap}
        title="Mode Guru terkunci sementara"
        description="Panel guru akan tersedia setelah kunci jawaban dan rubrik dimuat."
      />
    </div>
  );
}
