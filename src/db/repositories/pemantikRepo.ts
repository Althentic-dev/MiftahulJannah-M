import { db, type PemantikAnswer } from '@/db/database';
import { createId, nowIso } from '@/lib/id';

export async function getPemantikAnswer(
  profileId: string,
  pertanyaanKe: 1 | 2,
): Promise<PemantikAnswer | undefined> {
  return db.pemantikAnswers
    .where('[profileId+pertanyaanKe]')
    .equals([profileId, pertanyaanKe])
    .first();
}

export async function savePemantikAnswer(
  profileId: string,
  pertanyaanKe: 1 | 2,
  jawaban: string,
): Promise<void> {
  const existing = await getPemantikAnswer(profileId, pertanyaanKe);
  if (existing) {
    await db.pemantikAnswers.update(existing.id, { jawaban, updatedAt: nowIso() });
    return;
  }
  await db.pemantikAnswers.add({
    id: createId(),
    profileId,
    pertanyaanKe,
    jawaban,
    updatedAt: nowIso(),
  });
}
