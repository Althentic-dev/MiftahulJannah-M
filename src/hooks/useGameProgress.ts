import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { listGameProgress } from '@/db/repositories/gameRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { pointsForStars, sumStars } from '@/lib/games';
import type { GameKey, GameProgress } from '@/db/database';

const EMPTY: GameProgress[] = [];

export function useGameProgress() {
  const { profileId } = useProfile();

  const items = useLiveQuery(
    () => (profileId ? listGameProgress(profileId) : Promise.resolve(EMPTY)),
    [profileId],
  );

  const rows = items ?? EMPTY;

  const byGame = useMemo(() => {
    const map = new Map<GameKey, GameProgress>();
    for (const row of rows) map.set(row.gameKey, row);
    return map;
  }, [rows]);

  const totalStars = sumStars(rows);

  return {
    items: rows,
    byGame,
    totalStars,
    points: pointsForStars(totalStars),
    loading: items === undefined,
  };
}
