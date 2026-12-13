import { db, type EvaluasiAttempt } from '@/db/database';

export async function listEvaluasiAttempts(profileId: string): Promise<EvaluasiAttempt[]> {
  return db.evaluasiAttempts
    .where('profileId')
    .equals(profileId)
    .reverse()
    .sortBy('submittedAt');
}

export async function addEvaluasiAttempt(attempt: EvaluasiAttempt): Promise<void> {
  await db.evaluasiAttempts.add(attempt);
}

/** Menyimpan attempt baru atau memperbarui attempt yang sudah ada (skor uraian). */
export async function saveEvaluasiAttempt(attempt: EvaluasiAttempt): Promise<void> {
  await db.evaluasiAttempts.put(attempt);
}

export async function updateEvaluasiAttemptUraian(
  id: string,
  skorUraian: { soal1: number; soal2: number },
  nilaiAkhir: number,
): Promise<void> {
  await db.evaluasiAttempts.update(id, { skorUraian, nilaiAkhir });
}

export async function getLatestEvaluasiAttempt(
  profileId: string,
): Promise<EvaluasiAttempt | undefined> {
  const attempts = await listEvaluasiAttempts(profileId);
  return attempts[0];
}
