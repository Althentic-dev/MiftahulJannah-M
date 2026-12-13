import { useCallback, useState } from 'react';
import { recordGameResult } from '@/db/repositories/gameRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { useToast } from '@/components/ui/toast';
import type { GameKey } from '@/db/database';

export interface GameRunResult {
  stars: number;
  score: number;
  correct: number;
  total: number;
}

export function useGameResult(gameKey: GameKey) {
  const { profileId } = useProfile();
  const { toast } = useToast();
  const [result, setResult] = useState<GameRunResult | null>(null);
  const [saving, setSaving] = useState(false);

  const finish = useCallback(
    async (run: GameRunResult) => {
      setResult(run);
      if (!profileId) return;
      setSaving(true);
      try {
        await recordGameResult({
          profileId,
          gameKey,
          stars: run.stars,
          score: run.score,
        });
      } catch {
        toast({
          title: 'Bintang belum tersimpan',
          description: 'Progres game gagal disimpan. Coba mainkan lagi nanti.',
          variant: 'error',
        });
      } finally {
        setSaving(false);
      }
    },
    [profileId, gameKey, toast],
  );

  const reset = useCallback(() => setResult(null), []);

  return { result, saving, finish, reset };
}
