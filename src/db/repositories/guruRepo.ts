import { db, type GuruAssessment } from '@/db/database';
import { nowIso } from '@/lib/id';

export async function getGuruAssessment(profileId: string): Promise<GuruAssessment | undefined> {
  return db.guruAssessments.where('profileId').equals(profileId).first();
}

export async function saveGuruAssessment(
  assessment: Omit<GuruAssessment, 'updatedAt'>,
): Promise<void> {
  await db.guruAssessments.put({ ...assessment, updatedAt: nowIso() });
}
