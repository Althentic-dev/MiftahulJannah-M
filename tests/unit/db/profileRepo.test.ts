import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '@/db/database';
import {
  createProfile,
  deleteProfile,
  getActiveProfileId,
  getProfile,
  listProfiles,
  setActiveProfileId,
  updateProfile,
} from '@/db/repositories/profileRepo';

beforeEach(async () => {
  await db.delete();
  await db.open();
  localStorage.clear();
});

describe('profileRepo', () => {
  it('membuat, membaca, dan mengubah profil', async () => {
    const profile = await createProfile({
      namaSiswa: 'Siti',
      noAbsen: '1',
      kelas: 'IV',
      namaKelompok: 'Kelompok A',
      anggotaKelompok: [],
    });

    expect(await listProfiles()).toHaveLength(1);
    expect((await getProfile(profile.id))?.namaSiswa).toBe('Siti');

    await updateProfile(profile.id, {
      namaSiswa: 'Siti Rahma',
      noAbsen: '1',
      kelas: 'IV',
      namaKelompok: 'Kelompok A',
      anggotaKelompok: ['Budi'],
    });

    const updated = await getProfile(profile.id);
    expect(updated?.namaSiswa).toBe('Siti Rahma');
    expect(updated?.anggotaKelompok).toEqual(['Budi']);
  });

  it('menghapus profil beserta data turunannya dalam satu transaksi', async () => {
    const profile = await createProfile({
      namaSiswa: 'Budi',
      noAbsen: '2',
      kelas: 'IV',
      namaKelompok: 'B',
      anggotaKelompok: [],
    });
    await db.pemantikAnswers.add({
      id: 'x',
      profileId: profile.id,
      pertanyaanKe: 2,
      jawaban: 'Jawaban',
      updatedAt: 'x',
    });
    await db.evaluasiAttempts.add({
      id: 'e',
      profileId: profile.id,
      nama: 'Budi',
      hariTanggal: 'x',
      noAbsen: '2',
      jawabanPG: {},
      jawabanUraian: { soal1: '', soal2: '' },
      skorPG: 0,
      skorUraian: { soal1: 0, soal2: 0 },
      nilaiAkhir: 0,
      submittedAt: 'x',
    });
    setActiveProfileId(profile.id);

    await deleteProfile(profile.id);

    expect(await getProfile(profile.id)).toBeUndefined();
    expect(await db.pemantikAnswers.count()).toBe(0);
    expect(await db.evaluasiAttempts.count()).toBe(0);
    expect(getActiveProfileId()).toBeNull();
  });

  it('menyimpan profil aktif di localStorage', () => {
    setActiveProfileId('abc');
    expect(getActiveProfileId()).toBe('abc');
    setActiveProfileId(null);
    expect(getActiveProfileId()).toBeNull();
  });
});
