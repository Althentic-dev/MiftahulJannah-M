import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import {
  BookOpen,
  Gamepad2,
  Home,
  Medal,
  PencilLine,
  Sparkles,
  Star,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { identitasModul, tujuanPembelajaran } from '@/data/modul';
import { createProfile, renameProfile } from '@/db/repositories/profileRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { useGameProgress } from '@/hooks/useGameProgress';
import { useGameSound } from '@/hooks/useGameSound';
import { MAX_TOTAL_STARS } from '@/lib/games';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/cn';

const namaSchema = z
  .string()
  .trim()
  .min(2, 'Tulis namamu minimal 2 karakter.')
  .max(60, 'Nama maksimal 60 karakter.');

const quickMenu = [
  { to: '/beranda', label: 'Beranda', icon: Home, wide: false },
  { to: '/materi', label: 'Materi', icon: BookOpen, wide: false },
  { to: '/media', label: 'Petualangan Game', icon: Gamepad2, wide: true },
  { to: '/media/kuis', label: 'Kuis Tantangan', icon: PencilLine, wide: false },
  { to: '/evaluasi', label: 'Evaluasi', icon: Target, wide: false },
  { to: '/media/bintang', label: 'Koleksi Bintang', icon: Star, wide: false },
  { to: '/media/sertifikat', label: 'Sertifikat', icon: Medal, wide: false },
];

function SoundChip() {
  const { enabled, toggle } = useGameSound();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      className={cn(
        'col-span-2 flex min-h-touch items-center justify-center gap-2 rounded-pill border-2 px-3 py-2.5 text-sm font-bold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
        enabled
          ? 'border-accent-600 bg-accent-100 text-accent-700'
          : 'border-border bg-card text-ink-secondary hover:bg-subtle',
      )}
    >
      {enabled ? (
        <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      Suara: {enabled ? 'aktif' : 'mati'}
    </button>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { profile, profileId, setActiveProfile } = useProfile();
  const { totalStars, points, loading } = useGameProgress();
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  const nama = draft ?? profile?.namaSiswa ?? '';
  const starPercent = Math.min(100, Math.round((totalStars / MAX_TOTAL_STARS) * 100));

  async function handleStart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = namaSchema.safeParse(nama);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Nama belum valid.');
      return;
    }

    setError(null);
    setIsStarting(true);
    try {
      if (profileId) {
        await renameProfile(profileId, parsed.data);
      } else {
        const created = await createProfile({
          namaSiswa: parsed.data,
          noAbsen: '-',
          kelas: 'IV',
          namaKelompok: 'Belum diatur',
          anggotaKelompok: [],
        });
        setActiveProfile(created.id);
      }
      navigate('/beranda');
    } finally {
      setIsStarting(false);
    }
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <main className="mx-auto w-full max-w-3xl space-y-4 px-4 pb-[calc(1.5rem+var(--safe-bottom))] pt-[calc(1rem+var(--safe-top))] sm:px-6 sm:pt-6">
        <section
          aria-label="Menu cepat"
          className="rounded-xl border border-border bg-card p-3 shadow-sm sm:p-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {quickMenu.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'flex min-h-touch items-center justify-center gap-2 rounded-pill border-2 border-primary-100 bg-card px-3 py-2.5 text-center text-sm font-bold text-primary-900 shadow-sm transition-colors hover:border-primary-700 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
                  item.wide && 'col-span-2',
                )}
              >
                <item.icon className="h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </Link>
            ))}
            <SoundChip />
          </div>

          <div className="mt-3 space-y-1.5">
            <p className="flex items-center justify-center gap-2 text-sm font-bold text-primary-900">
              <Star className="h-4 w-4 fill-accent-500 text-accent-600" aria-hidden="true" />
              {loading ? 'Memuat...' : `${totalStars}/${MAX_TOTAL_STARS}`}
              <span className="text-ink-muted" aria-hidden="true">
                |
              </span>
              <span>{points} poin</span>
            </p>
            <Progress
              value={starPercent}
              aria-label={`Koleksi bintang ${totalStars} dari ${MAX_TOTAL_STARS}`}
            />
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <h1 className="text-center font-display text-xl font-extrabold text-primary-900 sm:text-2xl">
            Siapa namamu, petualang?
          </h1>
          <form onSubmit={handleStart} className="mx-auto mt-4 max-w-md space-y-2" noValidate>
            <Label htmlFor="landing-nama" className="sr-only">
              Namamu
            </Label>
            <Input
              id="landing-nama"
              value={nama}
              onChange={(event) => {
                setDraft(event.target.value);
                setError(null);
              }}
              placeholder="Tulis namamu"
              autoComplete="name"
              maxLength={60}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'landing-nama-error' : undefined}
              className="h-14 text-center text-lg"
            />
            {error ? (
              <p id="landing-nama-error" role="alert" className="text-center text-sm font-medium text-danger">
                {error}
              </p>
            ) : null}
            <Button
              type="submit"
              variant="accent"
              size="lg"
              className="w-full text-base"
              disabled={isStarting}
            >
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              {isStarting ? 'Menyiapkan...' : 'Mulai Petualangan'}
            </Button>
          </form>
          {profile ? (
            <p className="mt-2 text-center text-xs text-ink-muted">
              Melanjutkan profil: {profile.namaSiswa}
            </p>
          ) : null}
        </section>

        <section className="rounded-xl border border-border bg-card p-5 text-center shadow-sm">
          <p className="text-sm font-semibold text-primary-900">
            {identitasModul.mataPelajaran}
          </p>
          <p className="mt-1 text-sm text-ink-secondary">Fase B, Kelas IV SD, Semester 1</p>
          <p className="text-sm text-ink-secondary">Bab: {identitasModul.babTopik}</p>
          <p className="mt-1 text-sm text-ink-secondary">
            Penyusun: {identitasModul.penyusun}
          </p>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h2 className="font-display text-lg font-bold text-primary-900">
            Tujuan petualanganmu
          </h2>
          <ol className="mt-3 space-y-2">
            {tujuanPembelajaran.map((tujuan, index) => (
              <li
                key={index}
                className="flex gap-2.5 rounded-md bg-subtle p-3 text-sm leading-relaxed text-ink-secondary"
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-xs font-bold text-ink-inverse"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                {tujuan}
              </li>
            ))}
          </ol>
        </section>

        <p className="text-center text-xs leading-relaxed text-ink-muted">
          Semua progres tersimpan di perangkat ini. Tidak perlu akun atau internet.
        </p>
      </main>
    </div>
  );
}
