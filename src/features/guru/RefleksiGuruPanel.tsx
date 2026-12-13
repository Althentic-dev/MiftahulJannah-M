import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLiveQuery } from 'dexie-react-hooks';
import { NotebookPen, Save } from 'lucide-react';
import { refleksiGuruPertanyaan } from '@/data/modul';
import { listRefleksi, saveRefleksiGuru } from '@/db/repositories/refleksiRepo';
import { formatTanggal } from '@/lib/id';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';

const CATATAN_KEYS = [
  'tercapaiTP',
  'efektivitasDiscovery',
  'kendalaSimulasi',
  'pengelolaanWaktu',
] as const;

const refleksiGuruSchema = z.object({
  pertemuan: z.enum(['1', '2'], { error: 'Pilih pertemuan.' }),
  catatanGuru: z.object({
    tercapaiTP: z.string().trim().min(3, 'Tulis minimal 3 karakter.'),
    efektivitasDiscovery: z.string().trim().min(3, 'Tulis minimal 3 karakter.'),
    kendalaSimulasi: z.string().trim().min(3, 'Tulis minimal 3 karakter.'),
    pengelolaanWaktu: z.string().trim().min(3, 'Tulis minimal 3 karakter.'),
  }),
});

type RefleksiGuruValues = z.infer<typeof refleksiGuruSchema>;

export function RefleksiGuruPanel({ profileId }: { profileId: string }) {
  const { toast } = useToast();
  const entries = useLiveQuery(() => listRefleksi(profileId, 'guru'), [profileId]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RefleksiGuruValues>({
    resolver: zodResolver(refleksiGuruSchema),
    defaultValues: {
      pertemuan: '1',
      catatanGuru: {
        tercapaiTP: '',
        efektivitasDiscovery: '',
        kendalaSimulasi: '',
        pengelolaanWaktu: '',
      },
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await saveRefleksiGuru({
      profileId,
      pertemuan: Number(values.pertemuan) as 1 | 2,
      catatanGuru: values.catatanGuru,
    });
    reset({
      pertemuan: values.pertemuan,
      catatanGuru: {
        tercapaiTP: '',
        efektivitasDiscovery: '',
        kendalaSimulasi: '',
        pengelolaanWaktu: '',
      },
    });
    toast({ title: 'Refleksi guru tersimpan', variant: 'success' });
  });

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <NotebookPen className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Refleksi Guru / Pendidik
          </CardTitle>
          <CardDescription>
            Empat pertanyaan reflektif dari MODUL_AJAR.md Bagian II.F.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <FormField
              label="Pertemuan"
              htmlFor="guru-refleksi-pertemuan"
              required
              error={errors.pertemuan?.message}
            >
              <Controller
                control={control}
                name="pertemuan"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="guru-refleksi-pertemuan" className="sm:max-w-48">
                      <SelectValue placeholder="Pilih pertemuan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Pertemuan 1</SelectItem>
                      <SelectItem value="2">Pertemuan 2</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </FormField>

            {CATATAN_KEYS.map((key, index) => (
              <FormField
                key={key}
                label={`${index + 1}. ${refleksiGuruPertanyaan[index]}`}
                htmlFor={`guru-refleksi-${key}`}
                required
                error={errors.catatanGuru?.[key]?.message}
              >
                <Textarea
                  id={`guru-refleksi-${key}`}
                  rows={2}
                  placeholder="Tulis catatan refleksimu..."
                  {...register(`catatanGuru.${key}`)}
                />
              </FormField>
            ))}

            <div className="flex justify-end">
              <Button type="submit" variant="accent" disabled={isSubmitting}>
                <Save className="h-4 w-4" aria-hidden="true" />
                Simpan Refleksi Guru
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Riwayat Refleksi Guru</CardTitle>
        </CardHeader>
        <CardContent>
          {!entries ? null : entries.length === 0 ? (
            <p className="text-sm text-ink-secondary">Belum ada catatan refleksi guru.</p>
          ) : (
            <ul className="space-y-2">
              {entries.map((entry) => (
                <li key={entry.id} className="rounded-md border border-border p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="indigo">Pertemuan {entry.pertemuan}</Badge>
                    <span className="text-xs text-ink-muted">
                      {formatTanggal(entry.createdAt)}
                    </span>
                  </div>
                  {entry.catatanGuru ? (
                    <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
                      {CATATAN_KEYS.map((key, index) => (
                        <div key={key}>
                          <dt className="text-xs font-semibold text-ink-muted">
                            {refleksiGuruPertanyaan[index]}
                          </dt>
                          <dd className="text-ink-secondary">{entry.catatanGuru?.[key]}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
