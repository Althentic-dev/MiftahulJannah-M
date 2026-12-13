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

export async function getLatestEvaluasiAttempt(
  profileId: string,
): Promise<EvaluasiAttempt | undefined> {
  const attempts = await listEvaluasiAttempts(profileId);
  return attempts[0];
}
