import Dexie from 'dexie';
import { afterEach, describe, expect, it } from 'vitest';
import { HarmoniSekitarDB } from '@/db/database';

const DB_NAME = 'HarmoniSekitarDB';

async function seedLegacyV1(): Promise<void> {
  await Dexie.delete(DB_NAME);
  const legacy = new Dexie(DB_NAME);
  legacy.version(1).stores({
    profiles: 'id, namaSiswa, updatedAt',
    pemantikAnswers: 'id, profileId, [profileId+pertanyaanKe]',
    pertemuanProgress: 'id, profileId, [profileId+pertemuan]',
    lkpd1Submissions: 'id, profileId, status, updatedAt',
    lkpd2Submissions: 'id, profileId, status, updatedAt',
    lkpd3Posters: 'id, profileId, updatedAt',
    evaluasiAttempts: 'id, profileId, submittedAt',
    refleksiEntries: 'id, profileId, role, [profileId+role+pertemuan]',
    guruAssessments: 'id, profileId, updatedAt',
  });
  await legacy.open();
  await legacy.table('profiles').add({
    id: 'p1',
    namaSiswa: 'Siti',
    noAbsen: '1',
    kelas: 'IV',
    namaKelompok: 'A',
    anggotaKelompok: [],
    createdAt: 'x',
    updatedAt: 'x',
  });
  await legacy.table('lkpd1Submissions').add({
    id: 'l1',
    profileId: 'p1',
    status: 'draft',
    updatedAt: 'x',
  });
  await legacy.table('lkpd3Posters').add({ id: 'l3', profileId: 'p1', updatedAt: 'x' });
  legacy.close();
}

afterEach(async () => {
  await Dexie.delete(DB_NAME);
});

describe('migrasi Dexie v1 ke skema terbaru', () => {
  it('menghapus tabel LKPD, menambah gameProgress, dan mempertahankan data lain', async () => {
    await seedLegacyV1();

    const upgraded = new HarmoniSekitarDB();
    await upgraded.open();

    const tableNames = upgraded.tables.map((table) => table.name);
    expect(upgraded.verno).toBe(3);
    expect(tableNames).not.toContain('lkpd1Submissions');
    expect(tableNames).not.toContain('lkpd2Submissions');
    expect(tableNames).not.toContain('lkpd3Posters');
    expect(tableNames).toContain('gameProgress');
    expect(tableNames).toEqual(
      expect.arrayContaining([
        'profiles',
        'pemantikAnswers',
        'pertemuanProgress',
        'evaluasiAttempts',
        'refleksiEntries',
        'guruAssessments',
      ]),
    );
    expect(await upgraded.profiles.count()).toBe(1);
    expect((await upgraded.profiles.get('p1'))?.namaSiswa).toBe('Siti');

    upgraded.close();
  });
});
