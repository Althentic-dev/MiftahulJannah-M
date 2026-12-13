import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { type StudentProfile } from '@/db/database';
import { createProfile, updateProfile } from '@/db/repositories/profileRepo';
import { useToast } from '@/components/ui/toast';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useProfile } from '@/features/home/ProfileProvider';

const profileFormSchema = z.object({
  namaSiswa: z.string().trim().min(2, 'Nama minimal 2 karakter.'),
  noAbsen: z.string().trim().min(1, 'No. absen wajib diisi.'),
  kelas: z.string().trim().min(1, 'Kelas wajib diisi.'),
  namaKelompok: z.string().trim().min(1, 'Nama kelompok wajib diisi.'),
  anggota: z.string().max(240, 'Maksimal 240 karakter.'),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const defaultValues: ProfileFormValues = {
  namaSiswa: '',
  noAbsen: '',
  kelas: 'IV',
  namaKelompok: '',
  anggota: '',
};

interface ProfileFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile?: StudentProfile | null;
}

export function ProfileFormDialog({ open, onOpenChange, profile }: ProfileFormDialogProps) {
  const { toast } = useToast();
  const { setActiveProfile } = useProfile();
  const isEdit = Boolean(profile);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
  });

  useEffect(() => {
    if (!open) return;
    form.reset(
      profile
        ? {
            namaSiswa: profile.namaSiswa,
            noAbsen: profile.noAbsen,
            kelas: profile.kelas,
            namaKelompok: profile.namaKelompok,
            anggota: profile.anggotaKelompok.join(', '),
          }
        : defaultValues,
    );
  }, [open, profile, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    const anggotaKelompok = values.anggota
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 4);

    const input = {
      namaSiswa: values.namaSiswa,
      noAbsen: values.noAbsen,
      kelas: values.kelas,
      namaKelompok: values.namaKelompok,
      anggotaKelompok,
    };

    if (profile) {
      await updateProfile(profile.id, input);
      toast({ title: 'Profil diperbarui', description: 'Perubahan sudah tersimpan.', variant: 'success' });
    } else {
      const created = await createProfile(input);
      setActiveProfile(created.id);
      toast({
        title: 'Profil berhasil dibuat',
        description: `Selamat belajar, ${created.namaSiswa}!`,
        variant: 'success',
      });
    }
    onOpenChange(false);
  });

  const errors = form.formState.errors;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Ubah Profil' : 'Buat Profil Baru'}</DialogTitle>
          <DialogDescription>
            Profil ini tersimpan di perangkatmu, tanpa akun atau internet.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <FormField
            label="Nama siswa"
            htmlFor="namaSiswa"
            required
            error={errors.namaSiswa?.message}
          >
            <Input
              id="namaSiswa"
              autoComplete="name"
              placeholder="Contoh: Siti Rahma"
              aria-invalid={Boolean(errors.namaSiswa)}
              aria-describedby={errors.namaSiswa ? 'namaSiswa-error' : undefined}
              {...form.register('namaSiswa')}
            />
          </FormField>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="No. absen"
              htmlFor="noAbsen"
              required
              error={errors.noAbsen?.message}
            >
              <Input
                id="noAbsen"
                inputMode="numeric"
                placeholder="Contoh: 12"
                aria-invalid={Boolean(errors.noAbsen)}
                aria-describedby={errors.noAbsen ? 'noAbsen-error' : undefined}
                {...form.register('noAbsen')}
              />
            </FormField>
            <FormField label="Kelas" htmlFor="kelas" required error={errors.kelas?.message}>
              <Input
                id="kelas"
                placeholder="IV"
                aria-invalid={Boolean(errors.kelas)}
                aria-describedby={errors.kelas ? 'kelas-error' : undefined}
                {...form.register('kelas')}
              />
            </FormField>
          </div>

          <FormField
            label="Nama kelompok"
            htmlFor="namaKelompok"
            required
            error={errors.namaKelompok?.message}
          >
            <Input
              id="namaKelompok"
              placeholder="Contoh: Kelompok Gotong Royong"
              aria-invalid={Boolean(errors.namaKelompok)}
              aria-describedby={errors.namaKelompok ? 'namaKelompok-error' : undefined}
              {...form.register('namaKelompok')}
            />
          </FormField>

          <FormField
            label="Anggota kelompok"
            htmlFor="anggota"
            hint="Opsional. Pisahkan dengan koma, maksimal 4 anggota."
            error={errors.anggota?.message}
          >
            <Textarea
              id="anggota"
              rows={2}
              placeholder="Contoh: Siti, Budi, Rina, Ahmad"
              {...form.register('anggota')}
            />
          </FormField>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" type="button">
                Batal
              </Button>
            </DialogClose>
            <Button type="submit" variant="accent" disabled={form.formState.isSubmitting}>
              {isEdit ? 'Simpan Perubahan' : 'Buat Profil'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
