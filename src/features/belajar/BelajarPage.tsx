import { CalendarClock, Sparkles } from 'lucide-react';
import {
  judulPertemuan,
  skenarioPertemuan1,
  skenarioPertemuan2,
} from '@/data/modul';
import { useProfile } from '@/features/home/ProfileProvider';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { TujuanPembelajaranCard } from '@/features/belajar/TujuanPembelajaranCard';
import { SkenarioTimeline } from '@/features/belajar/SkenarioTimeline';
import { TugasRumahCard } from '@/features/belajar/TugasRumahCard';
import { BahanAjarPanel } from '@/features/belajar/BahanAjarPanel';

function PertemuanIntro({ pertemuan }: { pertemuan: 1 | 2 }) {
  const steps = pertemuan === 1 ? skenarioPertemuan1 : skenarioPertemuan2;
  const total = steps.reduce((sum, step) => sum + step.waktuMenit, 0);
  return (
    <Card variant="callout">
      <CardContent className="flex flex-col gap-2 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-accent-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Pertemuan {pertemuan}
          </p>
          <h2 className="font-display text-lg font-bold text-ink">{judulPertemuan[pertemuan]}</h2>
        </div>
        <Badge variant="terracotta" className="w-fit">
          <CalendarClock className="h-3 w-3" aria-hidden="true" />
          2 JP • {total} menit
        </Badge>
      </CardContent>
    </Card>
  );
}

export default function BelajarPage() {
  const { profile } = useProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Discovery Learning"
        title="Belajar"
        description="Ikuti alur Pertemuan 1 & 2, tandai tahapan yang selesai, lalu baca bahan ajarnya."
        actions={
          profile ? (
            <Badge variant="indigo">Profil: {profile.namaSiswa}</Badge>
          ) : (
            <Badge variant="amber">Belum ada profil</Badge>
          )
        }
      />

      <TujuanPembelajaranCard />

      <Tabs defaultValue="pertemuan-1">
        <TabsList aria-label="Pilih materi belajar">
          <TabsTrigger value="pertemuan-1">Pertemuan 1</TabsTrigger>
          <TabsTrigger value="pertemuan-2">Pertemuan 2</TabsTrigger>
          <TabsTrigger value="bahan-ajar">Bahan Ajar</TabsTrigger>
        </TabsList>

        <TabsContent value="pertemuan-1" className="space-y-4">
          <PertemuanIntro pertemuan={1} />
          <SkenarioTimeline pertemuan={1} steps={skenarioPertemuan1} />
          <TugasRumahCard />
        </TabsContent>

        <TabsContent value="pertemuan-2" className="space-y-4">
          <PertemuanIntro pertemuan={2} />
          <SkenarioTimeline pertemuan={2} steps={skenarioPertemuan2} />
        </TabsContent>

        <TabsContent value="bahan-ajar">
          <BahanAjarPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
