import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Home, Save } from 'lucide-react';
import { getPertemuanProgress, saveTugasRumah } from '@/db/repositories/progressRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';

export function TugasRumahCard() {
  const { profileId } = useProfile();
  const { toast } = useToast();
  const progress = useLiveQuery(
    () => (profileId ? getPertemuanProgress(profileId, 1) : undefined),
    [profileId],
  );
  const [draft, setDraft] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const value = draft ?? progress?.tugasRumahCatatan ?? '';

  async function handleSave() {
    if (!profileId) {
      toast({
        title: 'Buat profil dulu',
        description: 'Tugas rumah disimpan per profil belajar.',
        variant: 'warning',
      });
      return;
    }
    if (value.trim().length < 3) {
      toast({ title: 'Tugas masih kosong', variant: 'warning' });
      return;
    }
    setIsSaving(true);
    try {
      await saveTugasRumah(profileId, value.trim());
      setDraft(null);
      toast({ title: 'Tugas rumah tersimpan', variant: 'success' });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card variant="callout">
      <CardContent className="space-y-2 pt-5">
        <p className="flex items-center gap-2 text-sm font-bold text-ink">
          <Home className="h-4 w-4 text-accent-600" aria-hidden="true" />
          Tugas Rumah Pertemuan 1
        </p>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Cari satu contoh gotong royong di rumah atau lingkungan tempat tinggal, lalu tuliskan di
          sini.
        </p>
        <Label htmlFor="tugas-rumah">Catatan tugasku</Label>
        <Textarea
          id="tugas-rumah"
          rows={2}
          value={value}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={
            profileId
              ? 'Contoh: kerja bakti membersihkan selokan bersama tetangga.'
              : 'Buat profil dulu untuk menyimpan tugas.'
          }
          disabled={!profileId}
        />
        <div className="flex justify-end">
          <Button
            size="sm"
            variant="accent"
            onClick={handleSave}
            disabled={!profileId || isSaving}
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            {isSaving ? 'Menyimpan...' : 'Simpan Tugas'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
