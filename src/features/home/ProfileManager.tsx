import { useState } from 'react';
import { Check, MoreVertical, Pencil, Plus, Trash2, UserRound, UsersRound } from 'lucide-react';
import { type StudentProfile } from '@/db/database';
import { deleteProfile } from '@/db/repositories/profileRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { ProfileFormDialog } from '@/features/home/ProfileFormDialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useToast } from '@/components/ui/toast';
import { cn } from '@/lib/cn';

export function ProfileManager() {
  const { profiles, profileId, isLoadingProfiles, setActiveProfile } = useProfile();
  const { toast } = useToast();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<StudentProfile | null>(null);
  const [deleting, setDeleting] = useState<StudentProfile | null>(null);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(profile: StudentProfile) {
    setEditing(profile);
    setFormOpen(true);
  }

  async function handleDelete() {
    if (!deleting) return;
    const nama = deleting.namaSiswa;
    await deleteProfile(deleting.id);
    setDeleting(null);
    toast({
      title: 'Profil dihapus',
      description: `Profil ${nama} beserta datanya sudah dihapus dari perangkat ini.`,
      variant: 'success',
    });
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <UsersRound className="h-4 w-4 text-primary-700" aria-hidden="true" />
              Profil Belajar
            </CardTitle>
            <CardDescription>Pilih profil aktif atau buat profil siswa/kelompok baru.</CardDescription>
          </div>
          <Button size="icon" variant="accent" aria-label="Tambah profil" onClick={openCreate}>
            <Plus className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoadingProfiles ? (
          <div className="space-y-2" aria-busy="true" aria-label="Memuat profil">
            <Skeleton className="h-[68px] w-full" />
            <Skeleton className="h-[68px] w-full" />
          </div>
        ) : profiles.length === 0 ? (
          <EmptyState
            icon={UserRound}
            title="Belum ada profil"
            description="Buat profil pertama agar progres, jawaban LKPD, dan nilai tersimpan di perangkat ini."
            action={
              <Button variant="accent" onClick={openCreate}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Buat Profil
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-2">
            {profiles.map((item) => {
              const isActive = item.id === profileId;
              return (
                <li
                  key={item.id}
                  className={cn(
                    'flex items-center gap-1 rounded-md border p-1.5 pl-2',
                    isActive ? 'border-primary-100 bg-primary-50' : 'border-border bg-card',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProfile(item.id)}
                    aria-pressed={isActive}
                    className="flex min-h-touch flex-1 items-center gap-3 rounded-sm px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
                  >
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-pill text-sm font-bold',
                        isActive
                          ? 'bg-primary-900 text-ink-inverse'
                          : 'bg-subtle text-ink-secondary',
                      )}
                      aria-hidden="true"
                    >
                      {item.namaSiswa.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">
                        {item.namaSiswa}
                      </span>
                      <span className="block truncate text-xs text-ink-secondary">
                        Kelas {item.kelas} • {item.namaKelompok}
                      </span>
                    </span>
                    {isActive ? (
                      <Badge variant="indigo">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Aktif
                      </Badge>
                    ) : null}
                  </button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Aksi untuk profil ${item.namaSiswa}`}
                      >
                        <MoreVertical className="h-5 w-5" aria-hidden="true" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => openEdit(item)}>
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                        Ubah profil
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-danger focus:bg-danger-bg focus:text-danger"
                        onSelect={() => setDeleting(item)}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        Hapus profil
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>

      <ProfileFormDialog open={formOpen} onOpenChange={setFormOpen} profile={editing} />
      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title="Hapus profil ini?"
        description={
          <p>
            Seluruh data belajar untuk <strong>{deleting?.namaSiswa}</strong> (jawaban LKPD,
            evaluasi, refleksi) ikut terhapus dan tidak bisa dikembalikan.
          </p>
        }
        confirmLabel="Ya, hapus profil"
        onConfirm={handleDelete}
      />
    </Card>
  );
}
