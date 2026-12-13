import { useState } from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { db } from '@/db/database';
import { useProfile } from '@/features/home/ProfileProvider';
import { useTeacherMode } from '@/features/guru/TeacherModeProvider';
import { STORAGE_KEYS } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { useToast } from '@/components/ui/toast';

export function ResetDataPanel() {
  const { toast } = useToast();
  const { setActiveProfile } = useProfile();
  const { reset: resetTeacherMode } = useTeacherMode();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [isResetting, setIsResetting] = useState(false);

  async function handleReset() {
    setIsResetting(true);
    try {
      await db.transaction('rw', db.tables, async () => {
        await Promise.all(db.tables.map((table) => table.clear()));
      });
      setActiveProfile(null);
      resetTeacherMode();
      localStorage.removeItem(STORAGE_KEYS.uiPrefs);
      toast({
        title: 'Semua data dihapus',
        description: 'Aplikasi kembali ke kondisi awal di perangkat ini.',
        variant: 'success',
      });
    } finally {
      setIsResetting(false);
      setStep(0);
    }
  }

  return (
    <Card className="border-danger">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-danger">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          Reset Data Perangkat
        </CardTitle>
        <CardDescription>
          Menghapus seluruh profil, LKPD, evaluasi, refleksi, penilaian guru, dan PIN Mode Guru.
          Tindakan ini tidak bisa dibatalkan.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="danger" onClick={() => setStep(1)} disabled={isResetting}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Reset Semua Data
        </Button>
      </CardContent>

      <ConfirmDialog
        open={step === 1}
        onOpenChange={(open) => {
          if (!open) setStep(0);
        }}
        title="Reset semua data?"
        description="Seluruh data belajar di perangkat ini akan dihapus. Pastikan kamu sudah mengekspor backup jika masih diperlukan."
        confirmLabel="Lanjutkan"
        onConfirm={() => setStep(2)}
      />

      <ConfirmDialog
        open={step === 2}
        onOpenChange={(open) => {
          if (!open) setStep(0);
        }}
        title="Konfirmasi terakhir"
        description="Ini tindakan permanen. Tekan tombol hapus untuk benar-benar menghapus semuanya."
        confirmLabel="Ya, hapus permanen"
        onConfirm={handleReset}
      />
    </Card>
  );
}
