import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLiveQuery } from 'dexie-react-hooks';
import { HelpCircle, Meh, Save, Smile } from 'lucide-react';
import { refleksiSiswaPertanyaan } from '@/data/modul';
import { listRefleksi, saveRefleksiSiswa } from '@/db/repositories/refleksiRepo';
import { formatTanggal } from '@/lib/id';
import { ChoiceGroup } from '@/features/lkpd/components/ChoiceGroup';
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

const refleksiSchema = z.object({
  pertemuan: z.enum(['1', '2'], { error: 'Pilih pertemuan.' }),
  halMenarik: z.string().trim().min(3, 'Tulis minimal 3 karakter.'),
  paham: z.enum(['ya', 'tidak'], { error: 'Pilih salah satu.' }),
  perasaan: z.enum(['senang', 'biasa', 'bingung'], { error: 'Pilih perasaanmu.' }),
});

type RefleksiFormValues = z.infer<typeof refleksiSchema>;

const perasaanConfig = {
  senang: { label: 'Senang', icon: Smile, variant: 'indigo' as const },
  biasa: { label: 'Biasa', icon: Meh, variant: 'neutral' as const },
  bingung: { label: 'Bingung', icon: HelpCircle, variant: 'amber' as const },
};

export function RefleksiForm({ profileId }: { profileId: string }) {
  const { toast } = useToast();
  const entries = useLiveQuery(() => listRefleksi(profileId, 'siswa'), [profileId]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RefleksiFormValues>({
    resolver: zodResolver(refleksiSchema),
    defaultValues: { pertemuan: '1', halMenarik: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    await saveRefleksiSiswa({
      profileId,
      pertemuan: Number(values.pertemuan) as 1 | 2,
      halMenarik: values.halMenarik,
      pahamPerbedaanLingkungan: values.paham === 'ya',
      perasaan: values.perasaan,
    });
    reset({ pertemuan: values.pertemuan, halMenarik: '' });
    toast({ title: 'Refleksi tersimpan', variant: 'success' });
  });

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Refleksi Belajarku</CardTitle>
          <CardDescription>
            Ceritakan pengalamanmu setelah belajar. Refleksi tersimpan per profil.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <FormField label="Pertemuan" htmlFor="refleksi-pertemuan" required error={errors.pertemuan?.message}>
              <Controller
                control={control}
                name="pertemuan"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="refleksi-pertemuan" className="sm:max-w-48">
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

            <FormField
              label={refleksiSiswaPertanyaan[0]}
              htmlFor="refleksi-menarik"
              required
              error={errors.halMenarik?.message}
            >
              <Textarea
                id="refleksi-menarik"
                rows={3}
                placeholder="Contoh: Saya baru tahu kalau musyawarah bisa menyelesaikan masalah."
                {...register('halMenarik')}
              />
            </FormField>

            <Controller
              control={control}
              name="paham"
              render={({ field, fieldState }) => (
                <ChoiceGroup
                  name="paham"
                  legend={refleksiSiswaPertanyaan[1]}
                  options={[
                    { value: 'ya', label: 'Ya, sudah paham', tone: 'positive' },
                    { value: 'tidak', label: 'Belum paham', tone: 'negative' },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="perasaan"
              render={({ field, fieldState }) => (
                <ChoiceGroup
                  name="perasaan"
                  legend="Bagaimana perasaanmu saat bekerja sama dengan teman?"
                  options={[
                    { value: 'senang', label: 'Senang', icon: Smile, tone: 'positive' },
                    { value: 'biasa', label: 'Biasa', icon: Meh, tone: 'neutral' },
                    { value: 'bingung', label: 'Bingung', icon: HelpCircle, tone: 'warning' },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />

            <div className="flex justify-end">
              <Button type="submit" variant="accent" disabled={isSubmitting}>
                <Save className="h-4 w-4" aria-hidden="true" />
                Simpan Refleksi
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Riwayat Refleksi</CardTitle>
        </CardHeader>
        <CardContent>
          {!entries ? null : entries.length === 0 ? (
            <p className="text-sm text-ink-secondary">Belum ada refleksi. Isi form di atas.</p>
          ) : (
            <ul className="space-y-2">
              {entries.map((entry) => {
                const config = entry.perasaan ? perasaanConfig[entry.perasaan] : null;
                const Icon = config?.icon;
                return (
                  <li key={entry.id} className="rounded-md border border-border p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="indigo">Pertemuan {entry.pertemuan}</Badge>
                      {config ? (
                        <Badge variant={config.variant}>
                          {Icon ? <Icon className="h-3 w-3" aria-hidden="true" /> : null}
                          {config.label}
                        </Badge>
                      ) : null}
                      <span className="text-xs text-ink-muted">{formatTanggal(entry.createdAt)}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {entry.halMenarik}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
