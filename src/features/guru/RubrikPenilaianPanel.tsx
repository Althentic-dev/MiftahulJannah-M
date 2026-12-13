import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLiveQuery } from 'dexie-react-hooks';
import { CheckCircle2, Save, UserCheck } from 'lucide-react';
import { rubrikKinerja, rubrikSikap } from '@/data/modul';
import type { GuruAssessment } from '@/db/database';
import { getGuruAssessment, saveGuruAssessment } from '@/db/repositories/guruRepo';
import { hitungNilaiKinerja } from '@/lib/scoring';
import { useProfile } from '@/features/home/ProfileProvider';
import { NoProfileNotice } from '@/features/lkpd/components/NoProfileNotice';
import { PageSkeleton } from '@/components/feedback/LoadingSkeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/toast';

const skalaField = z.enum(['1', '2', '3', '4'], { error: 'Pilih skor 1–4.' });

const guruSchema = z.object({
  sikap: z.object({
    beriman: skalaField,
    gotongRoyong: skalaField,
    bernalarKritis: skalaField,
    berkebinekaanGlobal: skalaField,
  }),
  kinerja: z.object({
    ketepatanIsi: skalaField,
    kerjaSamaKelompok: skalaField,
    komunikasi: skalaField,
  }),
  tindakLanjut: z.enum(['pengayaan', 'remedial', 'tuntas']).optional(),
});

type GuruFormValues = z.infer<typeof guruSchema>;

const SIKAP_KEYS = ['beriman', 'gotongRoyong', 'bernalarKritis', 'berkebinekaanGlobal'] as const;
const KINERJA_KEYS = ['ketepatanIsi', 'kerjaSamaKelompok', 'komunikasi'] as const;

const LABEL_SKOR: Record<number, string> = {
  4: 'Sangat Baik',
  3: 'Baik',
  2: 'Cukup',
  1: 'Perlu Bimbingan',
};

interface SkalaSelectProps {
  id: string;
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  levels: { skor: number; teks: string }[];
  error?: string;
}

function SkalaSelect({ id, label, value, onChange, levels, error }: SkalaSelectProps) {
  const selected = value ? Number(value) : undefined;
  const deskripsi = selected ? levels.find((level) => level.skor === selected)?.teks : undefined;

  return (
    <div className="space-y-1.5 rounded-md border border-border p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={id} className="w-full sm:w-48" aria-label={`Skor ${label}`}>
            <SelectValue placeholder="Pilih skor" />
          </SelectTrigger>
          <SelectContent>
            {levels.map((level) => (
              <SelectItem key={level.skor} value={String(level.skor)}>
                {level.skor} • {LABEL_SKOR[level.skor]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p className="text-xs leading-relaxed text-ink-secondary">
        {deskripsi ?? 'Pilih skor 4 (Sangat Baik) sampai 1 (Perlu Bimbingan).'}
      </p>
      {error ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function RubrikForm({ saved }: { saved: GuruAssessment | undefined }) {
  const { profileId } = useProfile();
  const { toast } = useToast();

  const form = useForm<GuruFormValues>({
    resolver: zodResolver(guruSchema),
    defaultValues: {
      sikap: {
        beriman: saved ? (String(saved.sikap.beriman) as '1' | '2' | '3' | '4') : undefined,
        gotongRoyong: saved ? (String(saved.sikap.gotongRoyong) as '1' | '2' | '3' | '4') : undefined,
        bernalarKritis: saved ? (String(saved.sikap.bernalarKritis) as '1' | '2' | '3' | '4') : undefined,
        berkebinekaanGlobal: saved
          ? (String(saved.sikap.berkebinekaanGlobal) as '1' | '2' | '3' | '4')
          : undefined,
      },
      kinerja: {
        ketepatanIsi: saved
          ? (String(saved.kinerja.ketepatanIsi) as '1' | '2' | '3' | '4')
          : undefined,
        kerjaSamaKelompok: saved
          ? (String(saved.kinerja.kerjaSamaKelompok) as '1' | '2' | '3' | '4')
          : undefined,
        komunikasi: saved ? (String(saved.kinerja.komunikasi) as '1' | '2' | '3' | '4') : undefined,
      },
      tindakLanjut: saved?.catatanTindakLanjut,
    },
  });

  const kinerjaValues = useWatch({ control: form.control, name: 'kinerja' });
  const previewKinerja = hitungNilaiKinerja({
    ketepatanIsi: Number(kinerjaValues?.ketepatanIsi) || 0,
    kerjaSamaKelompok: Number(kinerjaValues?.kerjaSamaKelompok) || 0,
    komunikasi: Number(kinerjaValues?.komunikasi) || 0,
  });

  const onSubmit = form.handleSubmit(async (values) => {
    if (!profileId) return;
    const sikap = {
      beriman: Number(values.sikap.beriman) as 1 | 2 | 3 | 4,
      gotongRoyong: Number(values.sikap.gotongRoyong) as 1 | 2 | 3 | 4,
      bernalarKritis: Number(values.sikap.bernalarKritis) as 1 | 2 | 3 | 4,
      berkebinekaanGlobal: Number(values.sikap.berkebinekaanGlobal) as 1 | 2 | 3 | 4,
    };
    const kinerja = {
      ketepatanIsi: Number(values.kinerja.ketepatanIsi) as 1 | 2 | 3 | 4,
      kerjaSamaKelompok: Number(values.kinerja.kerjaSamaKelompok) as 1 | 2 | 3 | 4,
      komunikasi: Number(values.kinerja.komunikasi) as 1 | 2 | 3 | 4,
    };

    await saveGuruAssessment({
      id: `guru_${profileId}`,
      profileId,
      sikap,
      kinerja,
      nilaiKinerja: hitungNilaiKinerja(kinerja),
      catatanTindakLanjut: values.tindakLanjut,
    });
    toast({
      title: 'Penilaian tersimpan',
      description: `Nilai kinerja: ${hitungNilaiKinerja(kinerja)}/100.`,
      variant: 'success',
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{rubrikSikap.judul}</CardTitle>
            {saved ? <Badge variant="indigo">Sudah dinilai</Badge> : <Badge variant="neutral">Belum dinilai</Badge>}
          </div>
          <CardDescription>Skala 1–4 untuk 4 dimensi Profil Pelajar Pancasila.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {SIKAP_KEYS.map((key, index) => {
            const row = rubrikSikap.rows[index];
            return (
              <Controller
                key={key}
                control={form.control}
                name={`sikap.${key}`}
                render={({ field, fieldState }) => (
                  <SkalaSelect
                    id={`sikap-${key}`}
                    label={row.kriteria}
                    value={field.value}
                    onChange={field.onChange}
                    levels={[
                      { skor: 4, teks: row.sangatBaik },
                      { skor: 3, teks: row.baik },
                      { skor: 2, teks: row.cukup },
                      { skor: 1, teks: row.perluBimbingan },
                    ]}
                    error={fieldState.error?.message}
                  />
                )}
              />
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{rubrikKinerja.judul}</CardTitle>
          <CardDescription>
            3 kriteria, skor maksimal 12. {rubrikKinerja.perhitungan}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {KINERJA_KEYS.map((key, index) => {
            const row = rubrikKinerja.rows[index];
            return (
              <Controller
                key={key}
                control={form.control}
                name={`kinerja.${key}`}
                render={({ field, fieldState }) => (
                  <SkalaSelect
                    id={`kinerja-${key}`}
                    label={row.kriteria}
                    value={field.value}
                    onChange={field.onChange}
                    levels={[
                      { skor: 4, teks: row.sangatBaik },
                      { skor: 3, teks: row.baik },
                      { skor: 2, teks: row.cukup },
                      { skor: 1, teks: row.perluBimbingan },
                    ]}
                    error={fieldState.error?.message}
                  />
                )}
              />
            );
          })}

          <div className="rounded-md bg-primary-50 p-3">
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-primary-900">
              <span>Pratinjau nilai kinerja</span>
              <span>{previewKinerja} / 100</span>
            </div>
            <Progress
              value={previewKinerja}
              className="mt-2 bg-primary-100"
              indicatorClassName="bg-primary-700"
              aria-label={`Pratinjau nilai kinerja ${previewKinerja}`}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Tindak Lanjut
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Controller
            control={form.control}
            name="tindakLanjut"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="sm:max-w-64" aria-label="Pilih tindak lanjut">
                  <SelectValue placeholder="Belum ditentukan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tuntas">Tuntas</SelectItem>
                  <SelectItem value="pengayaan">Pengayaan (LKPD 3)</SelectItem>
                  <SelectItem value="remedial">Remedial</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs text-ink-muted">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Penilaian tersimpan per profil aktif di perangkat ini.
        </p>
        <Button type="submit" variant="accent" disabled={form.formState.isSubmitting}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan Penilaian
        </Button>
      </div>
    </form>
  );
}

export function RubrikPenilaianPanel() {
  const { profileId } = useProfile();
  const saved = useLiveQuery(
    () => (profileId ? getGuruAssessment(profileId) : undefined),
    [profileId],
    null as GuruAssessment | null | undefined,
  );

  if (!profileId) return <NoProfileNotice />;
  if (saved === null) return <PageSkeleton />;

  return <RubrikForm key={profileId} saved={saved} />;
}
