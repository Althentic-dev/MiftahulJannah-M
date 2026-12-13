import { Controller, useForm, type DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Handshake, Split } from 'lucide-react';
import { lkpd2 } from '@/data/modul';
import type { Lkpd2Submission, StudentProfile } from '@/db/database';
import { saveLkpd2 } from '@/db/repositories/lkpdRepo';
import { hitungSkorLkpd2AB } from '@/lib/scoring';
import { nowIso } from '@/lib/id';
import { useProfile } from '@/features/home/ProfileProvider';
import { ChoiceGroup } from '@/features/lkpd/components/ChoiceGroup';
import { MatchingPairs } from '@/features/lkpd/MatchingPairs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';

const PERISTIWA_KEYS = ['p1', 'p2', 'p3', 'p4'] as const;

const pilihanInteraksi = z.enum(['asosiatif', 'disosiatif'], {
  error: 'Pilih Asosiatif atau Disosiatif.',
});

const lkpd2FormSchema = z.object({
  namaKelompok: z.string().trim().min(1, 'Nama kelompok wajib diisi.'),
  kelasTanggal: z.string().trim().min(1, 'Kelas/tanggal wajib diisi.'),
  kegiatanA: z.object({
    p1: pilihanInteraksi,
    p2: pilihanInteraksi,
    p3: pilihanInteraksi,
    p4: pilihanInteraksi,
  }),
  kegiatanB: z.object({
    kegiatan1: z.enum(['a', 'b'], { error: 'Pasangkan dampak untuk kegiatan ini.' }),
    kegiatan2: z.enum(['a', 'b'], { error: 'Pasangkan dampak untuk kegiatan ini.' }),
  }),
  kegiatanC: z.object({
    jawaban1: z.string().trim().min(3, 'Jawaban minimal 3 karakter.'),
    jawaban2: z.string().trim().min(3, 'Jawaban minimal 3 karakter.'),
  }),
});

export type Lkpd2FormValues = z.infer<typeof lkpd2FormSchema>;

function buildDefaultValues(
  saved: Lkpd2Submission | undefined,
  profile: StudentProfile | undefined,
): DefaultValues<Lkpd2FormValues> {
  return {
    namaKelompok: saved?.namaKelompok ?? profile?.namaKelompok ?? '',
    kelasTanggal: saved?.kelasTanggal ?? '',
    kegiatanA: {
      p1: saved?.kegiatanA[1] ?? undefined,
      p2: saved?.kegiatanA[2] ?? undefined,
      p3: saved?.kegiatanA[3] ?? undefined,
      p4: saved?.kegiatanA[4] ?? undefined,
    },
    kegiatanB: {
      kegiatan1: saved?.kegiatanB.kegiatan1Dampak ?? undefined,
      kegiatan2: saved?.kegiatanB.kegiatan2Dampak ?? undefined,
    },
    kegiatanC: {
      jawaban1: saved?.kegiatanC.jawaban1 ?? '',
      jawaban2: saved?.kegiatanC.jawaban2 ?? '',
    },
  };
}

function toSubmission(
  values: Lkpd2FormValues,
  status: Lkpd2Submission['status'],
  profileId: string,
): Lkpd2Submission {
  const kegiatanA: Lkpd2Submission['kegiatanA'] = {
    1: values.kegiatanA.p1 ?? null,
    2: values.kegiatanA.p2 ?? null,
    3: values.kegiatanA.p3 ?? null,
    4: values.kegiatanA.p4 ?? null,
  };
  const kegiatanB: Lkpd2Submission['kegiatanB'] = {
    kegiatan1Dampak: values.kegiatanB.kegiatan1 ?? null,
    kegiatan2Dampak: values.kegiatanB.kegiatan2 ?? null,
  };

  return {
    id: `lkpd2_${profileId}`,
    profileId,
    namaKelompok: values.namaKelompok ?? '',
    kelasTanggal: values.kelasTanggal ?? '',
    kegiatanA,
    kegiatanB,
    kegiatanC: values.kegiatanC,
    skorOtomatisAB: hitungSkorLkpd2AB(kegiatanA, kegiatanB),
    status,
    updatedAt: nowIso(),
  };
}

interface Lkpd2FormProps {
  initial: Lkpd2Submission | undefined;
  profile: StudentProfile | undefined;
}

export function Lkpd2Form({ initial, profile }: Lkpd2FormProps) {
  const { profileId } = useProfile();
  const { toast } = useToast();

  const {
    register,
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Lkpd2FormValues>({
    resolver: zodResolver(lkpd2FormSchema),
    defaultValues: buildDefaultValues(initial, profile),
  });

  async function persist(
    status: Lkpd2Submission['status'],
    values: Lkpd2FormValues,
  ): Promise<Lkpd2Submission | null> {
    if (!profileId) {
      toast({
        title: 'Buat profil dulu',
        description: 'Jawaban LKPD disimpan per profil belajar.',
        variant: 'warning',
      });
      return null;
    }
    const submission = toSubmission(values, status, profileId);
    await saveLkpd2(submission);
    return submission;
  }

  async function handleSaveDraft() {
    const submission = await persist('draft', getValues());
    if (submission) {
      toast({
        title: 'Draft LKPD 2 tersimpan',
        description: 'Kamu bisa melanjutkan kapan saja dari perangkat ini.',
        variant: 'success',
      });
    }
  }

  const onSubmit = handleSubmit(async (values) => {
    const submission = await persist('submitted', values);
    if (submission) {
      toast({
        title: 'LKPD 2 selesai!',
        description: `Skor otomatis Kegiatan A & B: ${submission.skorOtomatisAB}. Jawaban tersimpan.`,
        variant: 'success',
      });
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Identitas Kelompok</CardTitle>
          <CardDescription>Isi data kelompok sebelum mengerjakan kegiatan.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={lkpd2.identitas.namaKelompok}
            htmlFor="lkpd2-nama-kelompok"
            required
            error={errors.namaKelompok?.message}
          >
            <Input
              id="lkpd2-nama-kelompok"
              placeholder="Contoh: Kelompok Musyawarah"
              {...register('namaKelompok')}
            />
          </FormField>
          <FormField
            label={lkpd2.identitas.kelasTanggal}
            htmlFor="lkpd2-kelas-tanggal"
            required
            error={errors.kelasTanggal?.message}
          >
            <Input
              id="lkpd2-kelas-tanggal"
              placeholder={`${lkpd2.identitas.kelasTanggalPlaceholder} 13 Desember 2026`}
              {...register('kelasTanggal')}
            />
          </FormField>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{lkpd2.kegiatanA.judul}</CardTitle>
          <CardDescription>{lkpd2.kegiatanA.petunjuk}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {lkpd2.kegiatanA.peristiwa.map((peristiwa, index) => {
            const key = PERISTIWA_KEYS[index];
            return (
              <Controller
                key={key}
                control={control}
                name={`kegiatanA.${key}`}
                render={({ field, fieldState }) => (
                  <div className="rounded-md border border-border p-3">
                    <div className="mb-2 flex items-start gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-xs font-bold text-ink-inverse">
                        {peristiwa.no}
                      </span>
                      <p className="text-sm font-semibold leading-snug text-ink">{peristiwa.teks}</p>
                    </div>
                    <ChoiceGroup
                      name={`kegiatanA.${key}`}
                      legend="Jenis interaksi"
                      options={[
                        { value: 'asosiatif', label: 'Asosiatif', icon: Handshake, tone: 'positive' },
                        { value: 'disosiatif', label: 'Disosiatif', icon: Split, tone: 'negative' },
                      ]}
                      value={field.value}
                      onChange={field.onChange}
                      error={fieldState.error?.message}
                    />
                  </div>
                )}
              />
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{lkpd2.kegiatanB.judul}</CardTitle>
          <CardDescription>{lkpd2.kegiatanB.petunjuk}</CardDescription>
        </CardHeader>
        <CardContent>
          <Controller
            control={control}
            name="kegiatanB"
            render={({ field }) => (
              <MatchingPairs
                kegiatan={lkpd2.kegiatanB.kegiatan}
                dampak={lkpd2.kegiatanB.dampak}
                assignments={{ 1: field.value?.kegiatan1, 2: field.value?.kegiatan2 }}
                onAssign={(no, kode) =>
                  field.onChange({
                    ...field.value,
                    ...(no === 1 ? { kegiatan1: kode } : { kegiatan2: kode }),
                  })
                }
                errors={{
                  1: errors.kegiatanB?.kegiatan1?.message,
                  2: errors.kegiatanB?.kegiatan2?.message,
                }}
              />
            )}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{lkpd2.kegiatanC.judul}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md border-l-4 border-l-accent-600 bg-accent-50 p-3 text-sm leading-relaxed text-ink">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-accent-700">
              Studi kasus
            </p>
            {lkpd2.kegiatanC.studiKasus}
          </div>
          {lkpd2.kegiatanC.pertanyaan.map((pertanyaan, index) => {
            const key = index === 0 ? 'jawaban1' : 'jawaban2';
            return (
              <FormField
                key={key}
                label={`${index + 1}. ${pertanyaan}`}
                htmlFor={`lkpd2-${key}`}
                required
                error={errors.kegiatanC?.[key]?.message}
              >
                <Textarea
                  id={`lkpd2-${key}`}
                  rows={3}
                  placeholder="Tulis jawabanmu..."
                  {...register(`kegiatanC.${key}`)}
                />
              </FormField>
            );
          })}
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={handleSaveDraft} disabled={isSubmitting}>
          Simpan Draft
        </Button>
        <Button type="submit" variant="accent" disabled={isSubmitting}>
          Kumpulkan LKPD 2
        </Button>
      </div>
    </form>
  );
}
