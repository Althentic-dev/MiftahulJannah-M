import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Save } from 'lucide-react';
import { getPemantikAnswer, savePemantikAnswer } from '@/db/repositories/pemantikRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';

interface PemantikCardProps {
  pertanyaanKe: 1 | 2;
  pertanyaan: string;
}

export function PemantikCard({ pertanyaanKe, pertanyaan }: PemantikCardProps) {
  const { profileId } = useProfile();
  const { toast } = useToast();
  const saved = useLiveQuery(
    () => (profileId ? getPemantikAnswer(profileId, pertanyaanKe) : undefined),
    [profileId, pertanyaanKe],
  );

  // Textarea tidak dikontrol: draft lokal menampung ketikan, lalu di-reset saat
  // jawaban tersimpan berubah (key remount), tanpa perlu sinkronisasi via effect.
  const [draft, setDraft] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const currentValue = draft ?? saved?.jawaban ?? '';

  async function handleSave() {
    if (!profileId) {
      toast({
        title: 'Buat profil dulu',
        description: 'Jawaban pemantik disimpan per profil belajar.',
        variant: 'warning',
      });
      return;
    }
    if (currentValue.trim().length < 3) {
      toast({
        title: 'Jawaban masih kosong',
        description: 'Tulis jawabanmu minimal 3 karakter.',
        variant: 'warning',
      });
      return;
    }
    setIsSaving(true);
    try {
      await savePemantikAnswer(profileId, pertanyaanKe, currentValue.trim());
      setDraft(null);
      toast({ title: 'Jawaban pemantik tersimpan', variant: 'success' });
    } finally {
      setIsSaving(false);
    }
  }

  const inputId = `pemantik-${pertanyaanKe}`;

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="gap-2">
        <Badge variant="terracotta" className="w-fit">
          Pertanyaan Pemantik {pertanyaanKe}
        </Badge>
        <CardTitle className="text-base font-semibold leading-snug">“{pertanyaan}”</CardTitle>
      </CardHeader>
      <CardContent className="mt-auto space-y-2">
        <Label htmlFor={inputId}>Jawabanku</Label>
        <Textarea
          key={`${profileId ?? 'tanpa-profil'}-${pertanyaanKe}-${saved?.updatedAt ?? 'baru'}`}
          id={inputId}
          rows={3}
          defaultValue={saved?.jawaban ?? ''}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={
            profileId
              ? 'Tulis pendapatmu di sini...'
              : 'Buat profil belajar dulu untuk menyimpan jawaban.'
          }
          disabled={!profileId}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-ink-muted">
            {saved ? 'Tersimpan di perangkat' : 'Belum dijawab'}
          </span>
          <Button
            size="sm"
            variant="accent"
            onClick={handleSave}
            disabled={isSaving || !profileId}
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            {isSaving ? 'Menyimpan...' : 'Simpan Jawaban'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
