import { GraduationCap, Lock } from 'lucide-react';
import { useProfile } from '@/features/home/ProfileProvider';
import { useTeacherMode } from '@/features/guru/TeacherModeProvider';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TeacherGuard } from '@/features/guru/TeacherGuard';
import { KunciJawabanPanel } from '@/features/guru/KunciJawabanPanel';
import { RubrikPenilaianPanel } from '@/features/guru/RubrikPenilaianPanel';
import { RefleksiGuruPanel } from '@/features/guru/RefleksiGuruPanel';
import { TindakLanjutPanel } from '@/features/guru/TindakLanjutPanel';

export default function GuruPage() {
  const { unlocked, lock } = useTeacherMode();
  const { profileId } = useProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Mode Guru"
        title="Pendampingan & Asesmen"
        description="Kunci jawaban, rubrik penilaian, refleksi guru, dan panduan tindak lanjut."
        actions={
          unlocked ? (
            <>
              <Badge variant="indigo">
                <GraduationCap className="h-3 w-3" aria-hidden="true" />
                Mode Guru aktif
              </Badge>
              <Button variant="outline" size="sm" onClick={lock}>
                <Lock className="h-4 w-4" aria-hidden="true" />
                Kunci
              </Button>
            </>
          ) : undefined
        }
      />

      <TeacherGuard>
        <Tabs defaultValue="kunci">
          <TabsList aria-label="Bagian Mode Guru" className="no-scrollbar">
            <TabsTrigger value="kunci">Kunci Jawaban</TabsTrigger>
            <TabsTrigger value="rubrik">Rubrik Penilaian</TabsTrigger>
            <TabsTrigger value="refleksi">Refleksi Guru</TabsTrigger>
            <TabsTrigger value="lanjut">Tindak Lanjut</TabsTrigger>
          </TabsList>

          <TabsContent value="kunci">
            <KunciJawabanPanel />
          </TabsContent>
          <TabsContent value="rubrik">
            <RubrikPenilaianPanel />
          </TabsContent>
          <TabsContent value="refleksi">
            {profileId ? (
              <RefleksiGuruPanel key={profileId} profileId={profileId} />
            ) : (
              <p className="rounded-md border border-border bg-card p-4 text-sm text-ink-secondary">
                Buat atau pilih profil belajar di Beranda untuk menyimpan refleksi guru.
              </p>
            )}
          </TabsContent>
          <TabsContent value="lanjut">
            <TindakLanjutPanel />
          </TabsContent>
        </Tabs>
      </TeacherGuard>
    </div>
  );
}
