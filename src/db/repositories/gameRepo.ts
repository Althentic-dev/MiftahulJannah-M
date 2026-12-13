import { db, type GameKey, type GameProgress } from '@/db/database';
import { nowIso } from '@/lib/id';

export async function listGameProgress(profileId: string): Promise<GameProgress[]> {
  return db.gameProgress.where('profileId').equals(profileId).toArray();
}

export async function getGameProgress(
  profileId: string,
  gameKey: GameKey,
): Promise<GameProgress | undefined> {
  return db.gameProgress.where('[profileId+gameKey]').equals([profileId, gameKey]).first();
}

export interface GameResultInput {
  profileId: string;
  gameKey: GameKey;
  stars: number;
  score: number;
}

/** Menyimpan hasil terbaik sebuah game: bintang dan skor tidak pernah turun. */
export async function recordGameResult({
  profileId,
  gameKey,
  stars,
  score,
}: GameResultInput): Promise<void> {
  const id = `game_${profileId}_${gameKey}`;
  const existing = await db.gameProgress.get(id);
  const timestamp = nowIso();
  const safeStars = Math.max(0, Math.min(3, Math.round(stars)));
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));

  if (existing) {
    await db.gameProgress.update(id, {
      bestStars: Math.max(existing.bestStars, safeStars),
      bestScore: Math.max(existing.bestScore, safeScore),
      plays: existing.plays + 1,
      lastPlayedAt: timestamp,
      updatedAt: timestamp,
    });
    return;
  }

  await db.gameProgress.add({
    id,
    profileId,
    gameKey,
    bestStars: safeStars,
    bestScore: safeScore,
    plays: 1,
    lastPlayedAt: timestamp,
    updatedAt: timestamp,
  });
}
