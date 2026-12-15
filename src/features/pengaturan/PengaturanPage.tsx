import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CloudOff,
  Download,
  HardDrive,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wifi,
} from 'lucide-react';
import { useProfile } from '@/features/home/ProfileProvider';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { formatBytes, useStorageEstimate } from '@/hooks/useStorageEstimate';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/toast';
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
        <Link to="/beranda" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          Kelola di Beranda
        </Link>
      </CardContent>
    </Card>
  );
}

function PwaInfoCard() {
  const isOnline = useOnlineStatus();
  const { canInstall, installed, promptInstall } = useInstallPrompt();
  const storage = useStorageEstimate();
  const { toast } = useToast();
  const [isInstalling, setIsInstalling] = useState(false);

  async function handleInstall() {
    setIsInstalling(true);
    try {
      const outcome = await promptInstall();
      if (outcome === 'accepted') {
        toast({ title: 'Aplikasi dipasang', variant: 'success' });
      } else if (outcome === 'dismissed') {
        toast({ title: 'Pemasangan dibatalkan', variant: 'info' });
      } else {
        toast({
          title: 'Pemasangan belum tersedia',
          description: 'Gunakan menu browser untuk memasang aplikasi.',
          variant: 'warning',
        });
      }
    } finally {
      setIsInstalling(false);
    }
  }

  async function handlePersist() {
    if (!navigator.storage?.persist) {
      toast({ title: 'Browser tidak mendukung penyimpanan permanen', variant: 'warning' });
      return;
    }
    const granted = await navigator.storage.persist();
    storage.refresh();
    toast({
      title: granted ? 'Penyimpanan permanen aktif' : 'Penyimpanan permanen ditolak browser',
      description: granted
        ? 'Browser diminta tidak menghapus data situs ini secara otomatis.'
        : 'Tetap buat backup JSON secara berkala.',
      variant: granted ? 'success' : 'warning',
    });
  }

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
      <CardContent className="space-y-3">
        <div className="rounded-md border border-border p-3">
          <p className="text-sm font-bold text-ink">Pasang sebagai aplikasi</p>
          <p className="text-xs leading-relaxed text-ink-secondary">
            Akses lebih cepat dan tetap bisa dibuka offline setelah cache awal.
          </p>
          {installed ? (
            <Badge variant="indigo" className="mt-2">
              Sudah terpasang
            </Badge>
          ) : canInstall ? (
            <Button
              size="sm"
              variant="accent"
              className="mt-2"
              onClick={() => void handleInstall()}
              disabled={isInstalling}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {isInstalling ? 'Memasang...' : 'Pasang aplikasi'}
            </Button>
          ) : (
            <p className="mt-1 text-xs text-ink-muted">
              Gunakan menu browser “Instal aplikasi” atau “Tambahkan ke layar utama” (iOS Safari:
              Bagikan → Tambahkan ke Layar Utama).
            </p>
          )}
        </div>

        <div className="rounded-md bg-subtle p-3">
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-bold text-ink">
            <span className="flex items-center gap-1">
              <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
              Terpakai {formatBytes(storage.usage)}
            </span>
            <span className="text-ink-muted">Kuota ± {formatBytes(storage.quota)}</span>
          </div>
          <Progress
            value={storage.quota ? (storage.usage / storage.quota) * 100 : 0}
            className="mt-1.5"
            indicatorClassName="bg-primary-700"
            aria-label="Pemakaian penyimpanan perangkat"
          />
          <p className="mt-1.5 flex items-start gap-1 text-[11px] leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            {storage.persisted
              ? 'Penyimpanan permanen aktif.'
              : 'Penyimpanan permanen belum aktif; browser dapat menghapus data saat ruang menipis.'}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => void handlePersist()}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Minta penyimpanan permanen
            </Button>
            <Button size="sm" variant="ghost" onClick={storage.refresh}>
              Perbarui
            </Button>
          </div>
        </div>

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
        description="Kelola profil, PIN Mode Guru, cadangan data JSON, penyimpanan, dan informasi PWA."
      />
      <ActiveProfileCard />
      <TeacherPinPanel />
      <BackupPanel />
      <ResetDataPanel />
      <PwaInfoCard />
    </div>
  );
}
