import { db, type RefleksiEntry } from '@/db/database';
import { createId, nowIso } from '@/lib/id';

export interface RefleksiSiswaInput {
  profileId: string;
  pertemuan: 1 | 2;
  halMenarik: string;
  pahamPerbedaanLingkungan: boolean;
  perasaan: 'senang' | 'biasa' | 'bingung';
}

export interface RefleksiGuruInput {
  profileId: string;
  pertemuan: 1 | 2;
  catatanGuru: NonNullable<RefleksiEntry['catatanGuru']>;
}

export async function listRefleksi(
  profileId: string,
  role: 'siswa' | 'guru',
): Promise<RefleksiEntry[]> {
  return db.refleksiEntries.where('profileId').equals(profileId).filter((e) => e.role === role).reverse().sortBy('createdAt');
}

export async function saveRefleksiSiswa(input: RefleksiSiswaInput): Promise<void> {
  await db.refleksiEntries.add({
    id: createId(),
    profileId: input.profileId,
    role: 'siswa',
    pertemuan: input.pertemuan,
    halMenarik: input.halMenarik,
    pahamPerbedaanLingkungan: input.pahamPerbedaanLingkungan,
    perasaan: input.perasaan,
    createdAt: nowIso(),
  });
}

export async function saveRefleksiGuru(input: RefleksiGuruInput): Promise<void> {
  await db.refleksiEntries.add({
    id: createId(),
    profileId: input.profileId,
    role: 'guru',
    pertemuan: input.pertemuan,
    catatanGuru: input.catatanGuru,
    createdAt: nowIso(),
  });
}
