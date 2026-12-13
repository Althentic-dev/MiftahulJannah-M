import { useProfile } from '@/features/home/ProfileProvider';
import { PageHeader } from '@/components/layout/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { NoProfileNotice } from '@/features/lkpd/components/NoProfileNotice';
import { RefleksiForm } from '@/features/refleksi/RefleksiForm';
import { GlosariumPanel } from '@/features/refleksi/GlosariumPanel';
import { PustakaPanel } from '@/features/refleksi/PustakaPanel';

export default function RefleksiPage() {
  const { profileId } = useProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Refleksi & Glosarium"
        title="Refleksi Belajarku"
        description="Tuliskan refleksi pembelajaran, cari istilah penting, dan baca daftar pustaka."
      />
      <Tabs defaultValue="refleksi">
        <TabsList aria-label="Pilih bagian refleksi">
          <TabsTrigger value="refleksi">Refleksi</TabsTrigger>
          <TabsTrigger value="glosarium">Glosarium</TabsTrigger>
          <TabsTrigger value="pustaka">Pustaka</TabsTrigger>
        </TabsList>
        <TabsContent value="refleksi">
          {profileId ? <RefleksiForm key={profileId} profileId={profileId} /> : <NoProfileNotice />}
        </TabsContent>
        <TabsContent value="glosarium">
          <GlosariumPanel />
        </TabsContent>
        <TabsContent value="pustaka">
          <PustakaPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
