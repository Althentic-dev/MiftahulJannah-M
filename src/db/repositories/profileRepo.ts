import { db, type StudentProfile } from '@/db/database';
import { createId, nowIso } from '@/lib/id';
import { STORAGE_KEYS } from '@/lib/storage';

export type ProfileInput = Pick<
  StudentProfile,
  'namaSiswa' | 'noAbsen' | 'kelas' | 'namaKelompok' | 'anggotaKelompok'
>;

export function getActiveProfileId(): string | null {
  return localStorage.getItem(STORAGE_KEYS.activeProfile);
}

export function setActiveProfileId(id: string | null): void {
  if (id) localStorage.setItem(STORAGE_KEYS.activeProfile, id);
  else localStorage.removeItem(STORAGE_KEYS.activeProfile);
}

export async function listProfiles(): Promise<StudentProfile[]> {
  return db.profiles.orderBy('updatedAt').reverse().toArray();
}

export async function getProfile(id: string): Promise<StudentProfile | undefined> {
  return db.profiles.get(id);
}

export async function createProfile(input: ProfileInput): Promise<StudentProfile> {
  const timestamp = nowIso();
  const profile: StudentProfile = {
    id: createId(),
    ...input,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  await db.profiles.add(profile);
  return profile;
}

export async function updateProfile(id: string, input: ProfileInput): Promise<void> {
  await db.profiles.update(id, { ...input, updatedAt: nowIso() });
}

/** Memperbarui hanya nama profil, dipakai quick start di landing page. */
export async function renameProfile(id: string, namaSiswa: string): Promise<void> {
  await db.profiles.update(id, { namaSiswa, updatedAt: nowIso() });
}

/** Menghapus profil beserta seluruh data turunannya dalam satu transaksi. */
export async function deleteProfile(id: string): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.profiles,
      db.pemantikAnswers,
      db.pertemuanProgress,
      db.evaluasiAttempts,
      db.refleksiEntries,
      db.guruAssessments,
      db.gameProgress,
    ],
    async () => {
      await db.pemantikAnswers.where('profileId').equals(id).delete();
      await db.pertemuanProgress.where('profileId').equals(id).delete();
      await db.evaluasiAttempts.where('profileId').equals(id).delete();
      await db.refleksiEntries.where('profileId').equals(id).delete();
      await db.guruAssessments.where('profileId').equals(id).delete();
      await db.gameProgress.where('profileId').equals(id).delete();
      await db.profiles.delete(id);
    },
  );

  if (getActiveProfileId() === id) setActiveProfileId(null);
}
