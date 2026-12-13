import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '@/db/database';
import {
  BACKUP_APP_ID,
  BackupPayloadSchema,
  buildBackup,
  importBackup,
} from '@/db/backup';
import { createProfile } from '@/db/repositories/profileRepo';

const emptyData = {
  profiles: [],
  pemantikAnswers: [],
  pertemuanProgress: [],
  evaluasiAttempts: [],
  refleksiEntries: [],
  guruAssessments: [],
  gameProgress: [],
};

const validPayload = {
  appId: BACKUP_APP_ID,
  version: 2,
  exportedAt: '2026-12-13T10:00:00.000Z',
  data: emptyData,
};

beforeEach(async () => {
  await db.delete();
  await db.open();
  localStorage.clear();
});

describe('BackupPayloadSchema', () => {
  it('menerima payload backup valid', () => {
    expect(BackupPayloadSchema.safeParse(validPayload).success).toBe(true);
  });

  it('menerima backup versi 1 (legacy) dan mengabaikan array LKPD', () => {
    const legacy = {
      ...validPayload,
      version: 1,
      data: {
        ...emptyData,
        lkpd1Submissions: [{ id: 'legacy-lkpd-1' }],
        lkpd2Submissions: [],
        lkpd3Posters: [{ id: 'legacy-poster', imageDataUrl: 'data:image/png;base64,AAAA' }],
      },
    };

    const parsed = BackupPayloadSchema.safeParse(legacy);

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.data).not.toHaveProperty('lkpd1Submissions');
      expect(parsed.data.data).not.toHaveProperty('lkpd3Posters');
    }
  });

  it('menolak appId yang salah', () => {
    const result = BackupPayloadSchema.safeParse({ ...validPayload, appId: 'aplikasi-lain' });
    expect(result.success).toBe(false);
  });

  it('menolak versi backup yang tidak didukung', () => {
    const result = BackupPayloadSchema.safeParse({ ...validPayload, version: 3 });
    expect(result.success).toBe(false);
  });

  it('menolak payload tanpa tabel wajib', () => {
    const incomplete: Record<string, unknown> = { ...emptyData };
    delete incomplete.profiles;
    const result = BackupPayloadSchema.safeParse({
      ...validPayload,
      data: incomplete,
    });
    expect(result.success).toBe(false);
  });

  it('menolak profil tanpa nama siswa', () => {
    const result = BackupPayloadSchema.safeParse({
      ...validPayload,
      data: {
        ...emptyData,
        profiles: [
          {
            id: 'p1',
            noAbsen: '1',
            kelas: 'IV',
            namaKelompok: 'A',
            anggotaKelompok: [],
            createdAt: 'x',
            updatedAt: 'x',
          },
        ],
      },
    });
    expect(result.success).toBe(false);
  });
});

describe('siklus ekspor & impor backup', () => {
  it('mengekspor seluruh tabel aktif lalu memulihkannya', async () => {
    const profile = await createProfile({
      namaSiswa: 'Siti Rahma',
      noAbsen: '12',
      kelas: 'IV',
      namaKelompok: 'Kelompok Gotong Royong',
      anggotaKelompok: ['Budi', 'Rina'],
    });
    await db.pemantikAnswers.add({
      id: 'pemantik-1',
      profileId: profile.id,
      pertanyaanKe: 1,
      jawaban: 'Saya melihat sungai dan pasar.',
      updatedAt: new Date().toISOString(),
    });
    await db.gameProgress.add({
      id: `game_${profile.id}_matching`,
      profileId: profile.id,
      gameKey: 'matching',
      bestStars: 3,
      bestScore: 100,
      plays: 1,
      lastPlayedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    const payload = await buildBackup();
    expect(payload.version).toBe(2);
    expect(payload.data.profiles).toHaveLength(1);
    expect(payload.data.pemantikAnswers).toHaveLength(1);
    expect(payload.data.gameProgress).toHaveLength(1);
    expect(BackupPayloadSchema.safeParse(payload).success).toBe(true);

    await db.profiles.clear();
    await db.pemantikAnswers.clear();

    const summary = await importBackup(payload, 'replace');
    expect(summary.counts.profiles).toBe(1);
    expect(summary.counts.pemantikAnswers).toBe(1);
    expect(summary.counts.gameProgress).toBe(1);

    const restored = await db.profiles.get(profile.id);
    expect(restored).toMatchObject({ namaSiswa: 'Siti Rahma', kelas: 'IV' });
  });

  it('menolak impor tidak valid tanpa mengubah data lama', async () => {
    await createProfile({
      namaSiswa: 'Budi',
      noAbsen: '3',
      kelas: 'IV',
      namaKelompok: 'A',
      anggotaKelompok: [],
    });

    await expect(
      importBackup({ ...validPayload, appId: 'salah' }, 'replace'),
    ).rejects.toThrow();

    expect(await db.profiles.count()).toBe(1);
  });

  it('mode merge mempertahankan data lama', async () => {
    const lama = await createProfile({
      namaSiswa: 'Lama',
      noAbsen: '1',
      kelas: 'IV',
      namaKelompok: 'A',
      anggotaKelompok: [],
    });

    const payload = {
      ...validPayload,
      data: {
        ...emptyData,
        profiles: [
          {
            id: 'profil-baru',
            namaSiswa: 'Baru',
            noAbsen: '2',
            kelas: 'IV',
            namaKelompok: 'B',
            anggotaKelompok: [],
            createdAt: '2026-01-01T00:00:00.000Z',
            updatedAt: '2026-01-01T00:00:00.000Z',
          },
        ],
      },
    };

    await importBackup(payload, 'merge');

    expect(await db.profiles.count()).toBe(2);
    expect(await db.profiles.get(lama.id)).toMatchObject({ namaSiswa: 'Lama' });
    expect(await db.profiles.get('profil-baru')).toMatchObject({ namaSiswa: 'Baru' });
  });
});
