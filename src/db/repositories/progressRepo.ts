import { db, type PertemuanProgress } from '@/db/database';
import { nowIso } from '@/lib/id';

export async function listPertemuanProgress(profileId: string): Promise<PertemuanProgress[]> {
  return db.pertemuanProgress.where('profileId').equals(profileId).toArray();
}

export async function getPertemuanProgress(
  profileId: string,
  pertemuan: 1 | 2,
): Promise<PertemuanProgress | undefined> {
  return db.pertemuanProgress
    .where('[profileId+pertemuan]')
    .equals([profileId, pertemuan])
    .first();
}

async function upsertProgress(
  profileId: string,
  pertemuan: 1 | 2,
  mutate: (current: PertemuanProgress) => PertemuanProgress,
): Promise<void> {
  const id = `${profileId}_p${pertemuan}`;
  const existing = await db.pertemuanProgress.get(id);
  const base: PertemuanProgress = existing ?? {
    id,
    profileId,
    pertemuan,
    completedStepIds: [],
    updatedAt: nowIso(),
  };
  await db.pertemuanProgress.put({ ...mutate(base), updatedAt: nowIso() });
}

export async function setStepCompleted(
  profileId: string,
  pertemuan: 1 | 2,
  stepId: string,
  completed: boolean,
): Promise<void> {
  await upsertProgress(profileId, pertemuan, (current) => {
    const steps = new Set(current.completedStepIds);
    if (completed) steps.add(stepId);
    else steps.delete(stepId);
    return { ...current, completedStepIds: [...steps] };
  });
}

export async function saveTugasRumah(profileId: string, catatan: string): Promise<void> {
  await upsertProgress(profileId, 1, (current) => ({ ...current, tugasRumahCatatan: catatan }));
}
