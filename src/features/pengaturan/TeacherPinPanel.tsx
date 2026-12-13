import { useState } from 'react';
import { KeyRound, Lock, Trash2, Unlock } from 'lucide-react';
import { useTeacherMode } from '@/features/guru/TeacherModeProvider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/toast';

export function TeacherPinPanel() {
  const { toast } = useToast();
  const { hasPin, unlocked, setPin: savePin, removePin, lock } = useTeacherMode();
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);

  async function handleSave() {
    if (!/^\d{4,6}$/.test(pin)) {
      setError('PIN harus 4–6 angka.');
      return;
    }
    if (pin !== confirmPin) {
      setError('Konfirmasi PIN tidak sama.');
      return;
    }
    setError(null);
    setIsSaving(true);
    try {
      await savePin(pin);
      setPin('');
      setConfirmPin('');
      toast({ title: hasPin ? 'PIN diperbarui' : 'PIN berhasil dibuat', variant: 'success' });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary-700" aria-hidden="true" />
            PIN Mode Guru
          </CardTitle>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant={hasPin ? 'indigo' : 'neutral'}>
              {hasPin ? 'PIN aktif' : 'Tanpa PIN'}
            </Badge>
            <Badge variant={unlocked ? 'terracotta' : 'neutral'}>
              {unlocked ? 'Terbuka' : 'Terkunci'}
            </Badge>
          </div>
        </div>
        <CardDescription>
          PIN lokal opsional agar siswa tidak membuka kunci jawaban tanpa sengaja. PIN bukan
          pengamanan akun.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleSave();
          }}
          className="grid gap-3 sm:grid-cols-2"
          noValidate
        >
          <FormField label={hasPin ? 'PIN baru' : 'Buat PIN'} htmlFor="pin-baru" error={error ?? undefined}>
            <Input
              id="pin-baru"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={6}
              value={pin}
              onChange={(event) => setPin(event.target.value)}
              placeholder="4–6 angka"
            />
          </FormField>
          <FormField label="Ulangi PIN" htmlFor="pin-ulangi">
            <Input
              id="pin-ulangi"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={6}
              value={confirmPin}
              onChange={(event) => setConfirmPin(event.target.value)}
              placeholder="Ulangi PIN"
            />
          </FormField>
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Button type="submit" variant="accent" disabled={isSaving}>
              {isSaving ? 'Menyimpan...' : hasPin ? 'Ganti PIN' : 'Simpan PIN'}
            </Button>
            {unlocked ? (
              <Button type="button" variant="outline" onClick={lock}>
                <Lock className="h-4 w-4" aria-hidden="true" />
                Kunci Mode Guru
              </Button>
            ) : null}
            {hasPin ? (
              <Button type="button" variant="danger" onClick={() => setRemoveOpen(true)}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Hapus PIN
              </Button>
            ) : (
              <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                Tanpa PIN, Mode Guru dapat dibuka langsung.
              </span>
            )}
          </div>
        </form>
      </CardContent>

      <ConfirmDialog
        open={removeOpen}
        onOpenChange={setRemoveOpen}
        title="Hapus PIN Mode Guru?"
        description="Setelah dihapus, Mode Guru dapat dibuka siapa saja yang memakai perangkat ini."
        confirmLabel="Ya, hapus PIN"
        onConfirm={() => {
          removePin();
          toast({ title: 'PIN dihapus', variant: 'success' });
        }}
      />
    </Card>
  );
}
