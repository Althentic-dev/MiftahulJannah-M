import { Controller, useForm, type DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2, CheckCircle2, MinusCircle, Trees } from 'lucide-react';
import { lkpd1 } from '@/data/modul';
import type { Lkpd1Submission, StudentProfile } from '@/db/database';
import { saveLkpd1 } from '@/db/repositories/lkpdRepo';
import { hitungSkorLkpd1KegiatanA } from '@/lib/scoring';
import { nowIso } from '@/lib/id';
import { useProfile } from '@/features/home/ProfileProvider';
import { ChoiceGroup } from '@/features/lkpd/components/ChoiceGroup';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';

const OBJEK_KEYS = ['obj1', 'obj2', 'obj3', 'obj4', 'obj5'] as const;
const BARIS_KEYS = ['baris1', 'baris2'] as const;
const ANGGOTA_INDEXES = [0, 1, 2, 3] as const;

const pilihanLingkungan = z.enum(['alam', 'buatan'], {
  error: 'Pilih Alam atau Buatan.',
});

const lkpd1FormSchema = z.object({
  namaKelompok: z.string().trim().min(1, 'Nama kelompok wajib diisi.'),
  kelasTanggal: z.string().trim().min(1, 'Kelas/tanggal wajib diisi.'),
  anggota: z.tuple([z.string(), z.string(), z.string(), z.string()]),
  kegiatanA: z.object({
    obj1: pilihanLingkungan,
    obj2: pilihanLingkungan,
    obj3: pilihanLingkungan,
    obj4: pilihanLingkungan,
    obj5: pilihanLingkungan,
  }),
  kegiatanB: z.object({
    baris1: z.object({
      pelaku: z.string().trim().min(2, 'Tulis pelaku interaksinya.'),
      kegiatan: z.string().trim().min(2, 'Tulis kegiatan yang dilakukan.'),
      kontakKomunikasi: z.enum(['Ya', 'Tidak']),
    }),
    baris2: z.object({
      pelaku: z.string().trim().min(2, 'Tulis pelaku interaksinya.'),
      kegiatan: z.string().trim().min(2, 'Tulis kegiatan yang dilakukan.'),
      kontakKomunikasi: z.enum(['Ya', 'Tidak']),
    }),
  }),
  kegiatanC: z.object({
    jawaban1: z.string().trim().min(3, 'Jawaban minimal 3 karakter.'),
    jawaban2: z.string().trim().min(3, 'Jawaban minimal 3 karakter.'),
  }),
});

export type Lkpd1FormValues = z.infer<typeof lkpd1FormSchema>;

function buildDefaultValues(
  saved: Lkpd1Submission | undefined,
  profile: StudentProfile | undefined,
): DefaultValues<Lkpd1FormValues> {
  const anggota =
    saved?.anggota ??
    (ANGGOTA_INDEXES.map((index) => profile?.anggotaKelompok[index] ?? '') as [
      string,
      string,
      string,
      string,
    ]);
  const baris = (no: number) => saved?.kegiatanB.find((row) => row.no === no);

  return {
    namaKelompok: saved?.namaKelompok ?? profile?.namaKelompok ?? '',
    kelasTanggal: saved?.kelasTanggal ?? '',
    anggota,
    kegiatanA: {
      obj1: saved?.kegiatanA[1] ?? undefined,
      obj2: saved?.kegiatanA[2] ?? undefined,
      obj3: saved?.kegiatanA[3] ?? undefined,
      obj4: saved?.kegiatanA[4] ?? undefined,
      obj5: saved?.kegiatanA[5] ?? undefined,
    },
    kegiatanB: {
      baris1: {
        pelaku: baris(2)?.pelaku ?? '',
        kegiatan: baris(2)?.kegiatan ?? '',
        kontakKomunikasi: baris(2)?.kontakKomunikasi ?? 'Ya',
      },
      baris2: {
        pelaku: baris(3)?.pelaku ?? '',
        kegiatan: baris(3)?.kegiatan ?? '',
        kontakKomunikasi: baris(3)?.kontakKomunikasi ?? 'Ya',
      },
    },
    kegiatanC: {
      jawaban1: saved?.kegiatanC.jawaban1 ?? '',
      jawaban2: saved?.kegiatanC.jawaban2 ?? '',
    },
  };
}

function toSubmission(
  values: Lkpd1FormValues,
  status: Lkpd1Submission['status'],
  profileId: string,
): Lkpd1Submission {
  const kegiatanA: Lkpd1Submission['kegiatanA'] = {
    1: values.kegiatanA.obj1 ?? null,
    2: values.kegiatanA.obj2 ?? null,
    3: values.kegiatanA.obj3 ?? null,
    4: values.kegiatanA.obj4 ?? null,
    5: values.kegiatanA.obj5 ?? null,
  };

  return {
    id: `lkpd1_${profileId}`,
    profileId,
    namaKelompok: values.namaKelompok ?? '',
    kelasTanggal: values.kelasTanggal ?? '',
    anggota: values.anggota,
    kegiatanA,
    kegiatanB: [
      {
        no: 1,
        pelaku: lkpd1.kegiatanB.contoh.pelaku,
        kegiatan: lkpd1.kegiatanB.contoh.kegiatan,
        kontakKomunikasi: lkpd1.kegiatanB.contoh.kontakKomunikasi,
      },
      { no: 2, ...values.kegiatanB.baris1 },
      { no: 3, ...values.kegiatanB.baris2 },
    ],
    kegiatanC: values.kegiatanC,
    skorOtomatisKegiatanA: hitungSkorLkpd1KegiatanA(kegiatanA),
    status,
    updatedAt: nowIso(),
  };
}

interface Lkpd1FormProps {
  initial: Lkpd1Submission | undefined;
  profile: StudentProfile | undefined;
}

export function Lkpd1Form({ initial, profile }: Lkpd1FormProps) {
  const { profileId } = useProfile();
  const { toast } = useToast();

  const {
    register,
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Lkpd1FormValues>({
    resolver: zodResolver(lkpd1FormSchema),
    defaultValues: buildDefaultValues(initial, profile),
  });

  async function persist(
    status: Lkpd1Submission['status'],
    values: Lkpd1FormValues,
  ): Promise<Lkpd1Submission | null> {
    if (!profileId) {
      toast({
        title: 'Buat profil dulu',
        description: 'Jawaban LKPD disimpan per profil belajar.',
        variant: 'warning',
      });
      return null;
    }
    const submission = toSubmission(values, status, profileId);
    await saveLkpd1(submission);
    return submission;
  }

  async function handleSaveDraft() {
    const submission = await persist('draft', getValues());
    if (submission) {
      toast({
        title: 'Draft LKPD 1 tersimpan',
        description: 'Kamu bisa melanjutkan kapan saja dari perangkat ini.',
        variant: 'success',
      });
    }
  }

  const onSubmit = handleSubmit(async (values) => {
    const submission = await persist('submitted', values);
    if (submission) {
      toast({
        title: 'LKPD 1 selesai!',
        description: `Skor otomatis Kegiatan A: ${submission.skorOtomatisKegiatanA}. Jawaban tersimpan.`,
        variant: 'success',
      });
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Identitas Kelompok</CardTitle>
          <CardDescription>Isi data kelompokmu sebelum mengerjakan kegiatan.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={lkpd1.identitas.namaKelompok}
            htmlFor="lkpd1-nama-kelompok"
            required
            error={errors.namaKelompok?.message}
          >
            <Input
              id="lkpd1-nama-kelompok"
              placeholder="Contoh: Kelompok Gotong Royong"
              aria-invalid={Boolean(errors.namaKelompok)}
              {...register('namaKelompok')}
            />
          </FormField>
          <FormField
            label={lkpd1.identitas.kelasTanggal}
            htmlFor="lkpd1-kelas-tanggal"
            required
            error={errors.kelasTanggal?.message}
          >
            <Input
              id="lkpd1-kelas-tanggal"
              placeholder={`${lkpd1.identitas.kelasTanggalPlaceholder} 13 Desember 2026`}
              aria-invalid={Boolean(errors.kelasTanggal)}
              {...register('kelasTanggal')}
            />
          </FormField>
          <div className="sm:col-span-2">
            <p className="mb-2 text-sm font-semibold text-ink">{lkpd1.identitas.anggota}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {ANGGOTA_INDEXES.map((index) => (
                <FormField
                  key={index}
                  label={`Anggota ${index + 1}`}
                  htmlFor={`lkpd1-anggota-${index}`}
                >
                  <Input
                    id={`lkpd1-anggota-${index}`}
                    placeholder="Nama anggota"
                    {...register(`anggota.${index}`)}
                  />
                </FormField>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{lkpd1.kegiatanA.judul}</CardTitle>
          <CardDescription>{lkpd1.kegiatanA.petunjuk}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {lkpd1.kegiatanA.objek.map((objek, index) => {
            const key = OBJEK_KEYS[index];
            return (
              <Controller
                key={key}
                control={control}
                name={`kegiatanA.${key}`}
                render={({ field, fieldState }) => (
                  <div className="rounded-md border border-border p-3">
                    <div className="mb-2 flex items-start gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-primary-900 text-xs font-bold text-ink-inverse">
                        {objek.no}
                      </span>
                      <p className="text-sm font-semibold leading-snug text-ink">{objek.nama}</p>
                    </div>
                    <ChoiceGroup
                      name={`kegiatanA.${key}`}
                      legend="Jenis lingkungannya"
                      options={[
                        { value: 'alam', label: 'Alam', icon: Trees, tone: 'positive' },
                        { value: 'buatan', label: 'Buatan', icon: Building2, tone: 'warning' },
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
          <CardTitle>{lkpd1.kegiatanB.judul}</CardTitle>
          <CardDescription>{lkpd1.kegiatanB.petunjuk}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-md border border-primary-100 bg-primary-50 p-3">
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="indigo">Contoh baris 1</Badge>
            </div>
            <dl className="grid gap-1.5 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Pelaku</dt>
                <dd className="text-ink">{lkpd1.kegiatanB.contoh.pelaku}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Kegiatan</dt>
                <dd className="text-ink">{lkpd1.kegiatanB.contoh.kegiatan}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Kontak & komunikasi</dt>
                <dd>
                  <Badge variant="indigo">{lkpd1.kegiatanB.contoh.kontakKomunikasi}</Badge>
                </dd>
              </div>
            </dl>
          </div>

          {lkpd1.kegiatanB.barisInput.map((no, index) => {
            const key = BARIS_KEYS[index];
            return (
              <div key={key} className="rounded-md border border-border p-3">
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="neutral">Baris {no}</Badge>
                  <span className="text-xs text-ink-muted">Catatan observasi tambahan</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField
                    label="Pelaku interaksi"
                    htmlFor={`lkpd1-${key}-pelaku`}
                    required
                    error={errors.kegiatanB?.[key]?.pelaku?.message}
                  >
                    <Input
                      id={`lkpd1-${key}-pelaku`}
                      placeholder="Contoh: guru dan murid"
                      {...register(`kegiatanB.${key}.pelaku`)}
                    />
                  </FormField>
                  <FormField
                    label="Kegiatan yang dilakukan"
                    htmlFor={`lkpd1-${key}-kegiatan`}
                    required
                    error={errors.kegiatanB?.[key]?.kegiatan?.message}
                  >
                    <Input
                      id={`lkpd1-${key}-kegiatan`}
                      placeholder="Contoh: belajar bersama di kelas"
                      {...register(`kegiatanB.${key}.kegiatan`)}
                    />
                  </FormField>
                </div>
                <div className="mt-3">
                  <Controller
                    control={control}
                    name={`kegiatanB.${key}.kontakKomunikasi`}
                    render={({ field }) => (
                      <ChoiceGroup
                        name={`kegiatanB.${key}.kontakKomunikasi`}
                        legend="Terjadi kontak dan komunikasi?"
                        options={[
                          { value: 'Ya', label: 'Ya', icon: CheckCircle2, tone: 'positive' },
                          { value: 'Tidak', label: 'Tidak', icon: MinusCircle, tone: 'negative' },
                        ]}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{lkpd1.kegiatanC.judul}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {lkpd1.kegiatanC.pertanyaan.map((pertanyaan, index) => {
            const key = index === 0 ? 'jawaban1' : 'jawaban2';
            return (
              <FormField
                key={key}
                label={`${index + 1}. ${pertanyaan}`}
                htmlFor={`lkpd1-${key}`}
                required
                error={errors.kegiatanC?.[key]?.message}
              >
                <Textarea
                  id={`lkpd1-${key}`}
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
          Kumpulkan LKPD 1
        </Button>
      </div>
    </form>
  );
}
