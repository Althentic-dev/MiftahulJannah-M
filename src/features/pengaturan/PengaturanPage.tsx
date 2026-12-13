import { Link } from 'react-router-dom';
import { CloudOff, Smartphone, UserRound, Wifi } from 'lucide-react';
import { useProfile } from '@/features/home/ProfileProvider';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TeacherPinPanel } from '@/features/pengaturan/TeacherPinPanel';
import { BackupPanel } from '@/features/pengaturan/BackupPanel';
import { ResetDataPanel } from '@/features/pengaturan/ResetDataPanel';

function ActiveProfileCard() {
  const { profile } = useProfile();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserRound className="h-4 w-4 text-primary-700" aria-hidden="true" />
          Profil Aktif
        </CardTitle>
        <CardDescription>Profil yang sedang dipakai untuk menyimpan progres.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        {profile ? (
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-sm font-bold text-ink-inverse">
              {profile.namaSiswa.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{profile.namaSiswa}</p>
              <p className="truncate text-xs text-ink-secondary">
                Kelas {profile.kelas} • {profile.namaKelompok} • Absen {profile.noAbsen}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-ink-secondary">Belum ada profil aktif.</p>
        )}
        <Link to="/" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          Kelola di Beranda
        </Link>
      </CardContent>
    </Card>
  );
}

function PwaInfoCard() {
  const isOnline = useOnlineStatus();

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-primary-700" aria-hidden="true" />
            Aplikasi & Mode Offline
          </CardTitle>
          <Badge variant={isOnline ? 'indigo' : 'amber'}>
            {isOnline ? (
              <>
                <Wifi className="h-3 w-3" aria-hidden="true" /> Online
              </>
            ) : (
              <>
                <CloudOff className="h-3 w-3" aria-hidden="true" /> Offline
              </>
            )}
          </Badge>
        </div>
        <CardDescription>
          Harmoni Sekitar adalah PWA. Setelah dibuka sekali, seluruh materi dan fitur tetap
          berjalan tanpa internet.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-ink-secondary">
          <li className="rounded-md bg-subtle p-3">
            <strong className="text-ink">Android / Chrome:</strong> menu ⋮ → “Instal aplikasi” atau
            “Tambahkan ke layar utama”.
          </li>
          <li className="rounded-md bg-subtle p-3">
            <strong className="text-ink">iPhone / iPad (Safari):</strong> tombol Bagikan →
            “Tambahkan ke Layar Utama”.
          </li>
          <li className="rounded-md bg-subtle p-3">
            <strong className="text-ink">Desktop Chrome / Edge:</strong> ikon instal di address bar
            atau menu aplikasi.
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}

export default function PengaturanPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Pengaturan"
        title="Data & Preferensi"
        description="Kelola profil, PIN Mode Guru, cadangan data JSON, dan informasi PWA."
      />
      <ActiveProfileCard />
      <TeacherPinPanel />
      <BackupPanel />
      <ResetDataPanel />
      <PwaInfoCard />
    </div>
  );
}
