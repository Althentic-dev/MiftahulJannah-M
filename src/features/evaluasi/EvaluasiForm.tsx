import { useState } from 'react';
import {
  Controller,
  useForm,
  useWatch,
  type DefaultValues,
  type FieldErrors,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, ClipboardCheck, RotateCcw, Save, XCircle } from 'lucide-react';
import { evaluasiSumatif, soalPG, soalUraian } from '@/data/modul';
import type { EvaluasiAttempt, StudentProfile } from '@/db/database';
import {
  saveEvaluasiAttempt,
  updateEvaluasiAttemptUraian,
} from '@/db/repositories/evaluasiRepo';
import {
  hitungNilaiAkhir,
  hitungSkorPG,
  hitungSkorUraian,
  type RincianPG,
} from '@/lib/scoring';
import { createId, nowIso } from '@/lib/id';
import { useProfile } from '@/features/home/ProfileProvider';
import { PgOptions } from '@/features/evaluasi/PgOptions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';
import { cn } from '@/lib/cn';

const PG_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'] as const;
const URAIAN_KEYS = ['soal1', 'soal2'] as const;

const pgJawaban = z.enum(['A', 'B', 'C', 'D'], { error: 'Pilih satu jawaban.' });

const evaluasiSchema = z.object({
  nama: z.string().trim().min(1, 'Nama wajib diisi.'),
  hariTanggal: z.string().trim().min(1, 'Hari/tanggal wajib diisi.'),
  noAbsen: z.string().trim().min(1, 'No. absen wajib diisi.'),
  pg: z.object({
    q1: pgJawaban,
    q2: pgJawaban,
    q3: pgJawaban,
    q4: pgJawaban,
    q5: pgJawaban,
    q6: pgJawaban,
    q7: pgJawaban,
    q8: pgJawaban,
    q9: pgJawaban,
    q10: pgJawaban,
  }),
  uraian: z.object({
    soal1: z.string().trim().min(3, 'Jawaban minimal 3 karakter.'),
    soal2: z.string().trim().min(3, 'Jawaban minimal 3 karakter.'),
  }),
});

type EvaluasiFormValues = z.infer<typeof evaluasiSchema>;

interface HasilEvaluasi {
  attemptId: string;
  skorPG: number;
  jumlahBenar: number;
  rincian: RincianPG[];
}

const emptyValues: DefaultValues<EvaluasiFormValues> = {
  nama: '',
  hariTanggal: '',
  noAbsen: '',
  uraian: { soal1: '', soal2: '' },
};

export function EvaluasiForm({ profile }: { profile: StudentProfile | undefined }) {
  const { profileId } = useProfile();
  const { toast } = useToast();
  const [hasil, setHasil] = useState<HasilEvaluasi | null>(null);
  const [uraianScores, setUraianScores] = useState({ soal1: 0, soal2: 0 });
  const [isSavingUraian, setIsSavingUraian] = useState(false);
  const [missingItems, setMissingItems] = useState<string[]>([]);
  const [missingOpen, setMissingOpen] = useState(false);

  const initialValues: DefaultValues<EvaluasiFormValues> = {
    ...emptyValues,
    nama: profile?.namaSiswa ?? '',
    noAbsen: profile?.noAbsen ?? '',
  };

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EvaluasiFormValues>({
    resolver: zodResolver(evaluasiSchema),
    defaultValues: initialValues,
  });

  const pgValues = useWatch({ control, name: 'pg' });
  const answeredCount = PG_KEYS.filter((key) => Boolean(pgValues?.[key])).length;

  const onInvalid = (formErrors: FieldErrors<EvaluasiFormValues>) => {
    const items: string[] = [];
    if (formErrors.nama) items.push('Nama');
    if (formErrors.hariTanggal) items.push('Hari/Tanggal');
    if (formErrors.noAbsen) items.push('No. Absen');
    PG_KEYS.forEach((key, index) => {
      if (formErrors.pg?.[key]) items.push(`Soal PG ${index + 1}`);
    });
    URAIAN_KEYS.forEach((key, index) => {
      if (formErrors.uraian?.[key]) items.push(`Soal Uraian ${index + 1}`);
    });
    setMissingItems(items);
    setMissingOpen(true);
  };

  const onSubmit = handleSubmit(async (values) => {
    if (!profileId) {
      toast({ title: 'Buat profil dulu', variant: 'warning' });
      return;
    }

    const jawabanPG: EvaluasiAttempt['jawabanPG'] = {};
    PG_KEYS.forEach((key, index) => {
      jawabanPG[index + 1] = values.pg[key];
    });

    const { skor, jumlahBenar, rincian } = hitungSkorPG(jawabanPG);
    const attemptId = createId();
    const attempt: EvaluasiAttempt = {
      id: attemptId,
      profileId,
      nama: values.nama,
      hariTanggal: values.hariTanggal,
      noAbsen: values.noAbsen,
      jawabanPG,
      jawabanUraian: values.uraian,
      skorPG: skor,
      skorUraian: { soal1: 0, soal2: 0 },
      nilaiAkhir: skor,
      submittedAt: nowIso(),
    };

    await saveEvaluasiAttempt(attempt);
    setUraianScores({ soal1: 0, soal2: 0 });
    setHasil({ attemptId, skorPG: skor, jumlahBenar, rincian });
    toast({
      title: 'Evaluasi terkumpul!',
      description: `Skor PG: ${skor}/80. Isi skor uraian untuk mendapatkan nilai akhir.`,
      variant: 'success',
    });
  }, onInvalid);

  async function handleSaveUraian() {
    if (!hasil) return;
    setIsSavingUraian(true);
    try {
      const skorUraianTotal = hitungSkorUraian(uraianScores.soal1, uraianScores.soal2);
      const nilaiAkhir = hitungNilaiAkhir(hasil.skorPG, skorUraianTotal);
      await updateEvaluasiAttemptUraian(hasil.attemptId, uraianScores, nilaiAkhir);
      toast({
        title: 'Nilai akhir tersimpan',
        description: `Nilai akhir: ${nilaiAkhir}/100.`,
        variant: 'success',
      });
    } finally {
      setIsSavingUraian(false);
    }
  }

  function handleUlang() {
    setHasil(null);
    setUraianScores({ soal1: 0, soal2: 0 });
    reset(initialValues);
  }

  if (hasil) {
    const skorUraianTotal = hitungSkorUraian(uraianScores.soal1, uraianScores.soal2);
    const nilaiAkhir = hitungNilaiAkhir(hasil.skorPG, skorUraianTotal);

    return (
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-accent-600" aria-hidden="true" />
                Hasil Evaluasi
              </CardTitle>
              <Badge variant="indigo">{hasil.jumlahBenar} dari 10 PG benar</Badge>
            </div>
            <CardDescription>
              Periksa pembahasan, lalu isi skor mandiri untuk soal uraian.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-md bg-primary-50 p-3 text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">Skor PG</p>
                <p className="font-display text-2xl font-extrabold text-primary-900">
                  {hasil.skorPG}
                  <span className="text-sm font-semibold"> / 80</span>
                </p>
              </div>
              <div className="rounded-md bg-accent-100 p-3 text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-700">Skor Uraian</p>
                <p className="font-display text-2xl font-extrabold text-accent-700">
                  {skorUraianTotal}
                  <span className="text-sm font-semibold"> / 20</span>
                </p>
              </div>
              <div className="rounded-md bg-primary-900 p-3 text-center text-ink-inverse">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-100">Nilai Akhir</p>
                <p className="font-display text-2xl font-extrabold">
                  {nilaiAkhir}
                  <span className="text-sm font-semibold"> / 100</span>
                </p>
              </div>
            </div>

            <section aria-labelledby="pembahasan-pg" className="space-y-2">
              <h3 id="pembahasan-pg" className="font-display text-base font-bold text-ink">
                Pembahasan Pilihan Ganda
              </h3>
              {hasil.rincian.map((item) => {
                const soal = soalPG.find((s) => s.id === item.id);
                if (!soal) return null;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      'rounded-md border p-3 text-sm',
                      item.benar
                        ? 'border-primary-100 bg-primary-50'
                        : 'border-danger bg-danger-bg',
                    )}
                  >
                    <p className="font-semibold text-ink">
                      {item.id}. {soal.pertanyaan}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
                      <span>
                        Jawabanmu: <strong className="text-ink">{item.jawaban ?? 'Tidak dijawab'}</strong>
                      </span>
                      <span>
                        Kunci: <strong className="text-ink">{item.kunci}</strong>
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 font-semibold',
                          item.benar ? 'text-primary-700' : 'text-danger',
                        )}
                      >
                        {item.benar ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {item.benar ? 'Benar' : 'Perlu dipelajari lagi'}
                      </span>
                    </p>
                  </div>
                );
              })}
            </section>

            <section aria-labelledby="panduan-uraian" className="space-y-3">
              <h3 id="panduan-uraian" className="font-display text-base font-bold text-ink">
                Panduan Uraian & Skor Mandiri
              </h3>
              {soalUraian.map((soal, index) => {
                const key = URAIAN_KEYS[index];
                return (
                  <div key={key} className="space-y-2 rounded-md border border-border p-3">
                    <p className="text-sm font-semibold text-ink">
                      {soal.id}. {soal.pertanyaan}
                    </p>
                    <div className="space-y-1 rounded-sm bg-subtle p-2.5 text-xs leading-relaxed text-ink-secondary">
                      <p className="font-semibold text-ink">Jawaban yang diharapkan</p>
                      <p className="whitespace-pre-line">{soal.jawabanDiharapkan}</p>
                      <p className="mt-1 font-semibold text-ink">Rincian skor</p>
                      <p className="whitespace-pre-line">{soal.rincianSkor}</p>
                    </div>
                    <FormField label="Skor mandiri (0–10)" htmlFor={`skor-${key}`}>
                      <Input
                        id={`skor-${key}`}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={10}
                        value={uraianScores[key]}
                        onChange={(event) => {
                          const value = Math.max(0, Math.min(10, Number(event.target.value) || 0));
                          setUraianScores((prev) => ({ ...prev, [key]: value }));
                        }}
                        className="max-w-32"
                      />
                    </FormField>
                  </div>
                );
              })}
            </section>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={handleUlang}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Kerjakan Lagi
              </Button>
              <Button variant="accent" onClick={handleSaveUraian} disabled={isSavingUraian}>
                <Save className="h-4 w-4" aria-hidden="true" />
                {isSavingUraian ? 'Menyimpan...' : 'Simpan Nilai Uraian'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <Card>
          <CardHeader>
            <CardTitle>Identitas Siswa</CardTitle>
            <CardDescription>Isi identitas seperti pada lembar evaluasi cetak.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <FormField label={evaluasiSumatif.identitas.nama} htmlFor="eval-nama" required error={errors.nama?.message}>
              <Input id="eval-nama" placeholder="Nama lengkap" {...register('nama')} />
            </FormField>
            <FormField label={evaluasiSumatif.identitas.hariTanggal} htmlFor="eval-tanggal" required error={errors.hariTanggal?.message}>
              <Input id="eval-tanggal" placeholder="13 Desember 2026" {...register('hariTanggal')} />
            </FormField>
            <FormField label={evaluasiSumatif.identitas.noAbsen} htmlFor="eval-absen" required error={errors.noAbsen?.message}>
              <Input id="eval-absen" inputMode="numeric" placeholder="12" {...register('noAbsen')} />
            </FormField>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>I. Pilihan Ganda</CardTitle>
              <Badge variant={answeredCount === 10 ? 'indigo' : 'amber'}>
                {answeredCount} / 10 dijawab
              </Badge>
            </div>
            <CardDescription>{evaluasiSumatif.petunjukPG}</CardDescription>
            <Progress
              value={answeredCount * 10}
              aria-label={`Progres pilihan ganda ${answeredCount} dari 10`}
              className="mt-2"
            />
          </CardHeader>
          <CardContent className="space-y-3">
            {soalPG.map((soal, index) => {
              const key = PG_KEYS[index];
              return (
                <Controller
                  key={key}
                  control={control}
                  name={`pg.${key}`}
                  render={({ field, fieldState }) => (
                    <div className="rounded-md border border-border p-3 sm:p-4">
                      <PgOptions
                        soal={soal}
                        name={`pg.${key}`}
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
            <CardTitle>II. Uraian</CardTitle>
            <CardDescription>{evaluasiSumatif.petunjukUraian}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {soalUraian.map((soal, index) => {
              const key = URAIAN_KEYS[index];
              return (
                <FormField
                  key={key}
                  label={`${soal.id}. ${soal.pertanyaan}`}
                  htmlFor={`eval-${key}`}
                  required
                  error={errors.uraian?.[key]?.message}
                >
                  <Textarea id={`eval-${key}`} rows={3} placeholder="Tulis jawabanmu..." {...register(`uraian.${key}`)} />
                </FormField>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="accent" disabled={isSubmitting}>
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? 'Mengumpulkan...' : 'Kumpulkan Evaluasi'}
          </Button>
        </div>
      </form>

      <Dialog open={missingOpen} onOpenChange={setMissingOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Masih ada yang belum dijawab</DialogTitle>
            <DialogDescription>
              Lengkapi bagian berikut sebelum mengumpulkan evaluasi:
            </DialogDescription>
          </DialogHeader>
          <ul className="max-h-64 space-y-1 overflow-y-auto text-sm text-ink-secondary">
            {missingItems.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-sm bg-subtle px-2 py-1.5">
                <span className="h-1.5 w-1.5 rounded-pill bg-accent-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <DialogFooter>
            <Button variant="accent" onClick={() => setMissingOpen(false)}>
              Oke, lengkapi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
