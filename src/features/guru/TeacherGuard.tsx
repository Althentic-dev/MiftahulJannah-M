import { useState, type ReactNode } from 'react';
import { Lock, ShieldQuestion } from 'lucide-react';
import { useTeacherMode } from '@/features/guru/TeacherModeProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/toast';

/** Membungkus konten Mode Guru; meminta PIN lokal jika sudah diatur. */
export function TeacherGuard({ children }: { children: ReactNode }) {
  const { hasPin, unlocked, unlock } = useTeacherMode();
  const { toast } = useToast();
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  if (unlocked) return <>{children}</>;

  async function handleUnlock() {
    setIsChecking(true);
    setError(null);
    try {
      const ok = await unlock(pin);
      if (!ok) {
        setError('PIN belum tepat. Coba lagi.');
        return;
      }
      setPin('');
      toast({ title: 'Mode Guru aktif', variant: 'success' });
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-primary-700" aria-hidden="true" />
          Mode Guru
        </CardTitle>
        <CardDescription>
          Kunci jawaban dan rubrik penilaian hanya untuk guru/pendamping.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {hasPin ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleUnlock();
            }}
            className="space-y-3"
            noValidate
          >
            <FormField label="PIN Mode Guru" htmlFor="teacher-pin" error={error ?? undefined}>
              <Input
                id="teacher-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={pin}
                onChange={(event) => setPin(event.target.value)}
                placeholder="Masukkan PIN"
                className="sm:max-w-56"
              />
            </FormField>
            <Button type="submit" variant="accent" disabled={isChecking || pin.length === 0}>
              {isChecking ? 'Memeriksa...' : 'Buka Mode Guru'}
            </Button>
          </form>
        ) : (
          <Button variant="accent" onClick={() => void unlock('')}>
            Aktifkan Mode Guru
          </Button>
        )}
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-muted">
          <ShieldQuestion className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          PIN bersifat lokal di perangkat ini, bukan pengamanan akun. Atur atau reset PIN di
          halaman Pengaturan.
        </p>
      </CardContent>
    </Card>
  );
}
