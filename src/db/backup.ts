import { z } from 'zod';
import {
  db,
  type EvaluasiAttempt,
  type GuruAssessment,
  type Lkpd1Submission,
  type Lkpd2Submission,
  type Lkpd3Poster,
  type PemantikAnswer,
  type PertemuanProgress,
  type RefleksiEntry,
  type StudentProfile,
} from '@/db/database';
import { nowIso } from '@/lib/id';
import { downloadJson } from '@/lib/file';

export const BACKUP_APP_ID = 'harmoni-sekaritar-ipas-iv';
export const BACKUP_VERSION = 1;

const skala = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]);
const pertemuanSchema = z.union([z.literal(1), z.literal(2)]);
const timestamp = z.string().min(1);

const profileSchema = z.object({
  id: z.string().min(1),
  namaSiswa: z.string().min(1),
  noAbsen: z.string(),
  kelas: z.string(),
  namaKelompok: z.string(),
  anggotaKelompok: z.array(z.string()).max(4),
  createdAt: timestamp,
  updatedAt: timestamp,
});

const pemantikAnswerSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  pertanyaanKe: pertemuanSchema,
  jawaban: z.string(),
  updatedAt: timestamp,
});

const pertemuanProgressSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  pertemuan: pertemuanSchema,
  completedStepIds: z.array(z.string()),
  tugasRumahCatatan: z.string().optional(),
  updatedAt: timestamp,
});

const lkpd1SubmissionSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  namaKelompok: z.string(),
  kelasTanggal: z.string(),
  anggota: z.tuple([z.string(), z.string(), z.string(), z.string()]),
  kegiatanA: z.record(
    z.string(),
    z.union([z.literal('alam'), z.literal('buatan'), z.null()]),
  ),
  kegiatanB: z.array(
    z.object({
      no: z.number(),
      pelaku: z.string(),
      kegiatan: z.string(),
      kontakKomunikasi: z.enum(['Ya', 'Tidak']),
    }),
  ),
  kegiatanC: z.object({ jawaban1: z.string(), jawaban2: z.string() }),
  skorOtomatisKegiatanA: z.number().min(0).max(100),
  status: z.enum(['draft', 'submitted']),
  updatedAt: timestamp,
});

const lkpd2SubmissionSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  namaKelompok: z.string(),
  kelasTanggal: z.string(),
  kegiatanA: z.record(
    z.string(),
    z.union([z.literal('asosiatif'), z.literal('disosiatif'), z.null()]),
  ),
  kegiatanB: z.object({
    kegiatan1Dampak: z.union([z.literal('a'), z.literal('b'), z.null()]),
    kegiatan2Dampak: z.union([z.literal('a'), z.literal('b'), z.null()]),
  }),
  kegiatanC: z.object({ jawaban1: z.string(), jawaban2: z.string() }),
  skorOtomatisAB: z.number().min(0).max(100),
  status: z.enum(['draft', 'submitted']),
  updatedAt: timestamp,
});

const lkpd3PosterSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  namaSiswa: z.string(),
  kelasTanggal: z.string(),
  slogan: z.string(),
  imageDataUrl: z.string(),
  selfAssessment: z.object({
    kesesuaianTema: skala,
    kreativitasKerapian: skala,
    sloganSkor: skala,
  }),
  nilaiPoster: z.number().min(0).max(100),
  updatedAt: timestamp,
});

const evaluasiAttemptSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  nama: z.string(),
  hariTanggal: z.string(),
  noAbsen: z.string(),
  jawabanPG: z.record(
    z.string(),
    z.union([z.literal('A'), z.literal('B'), z.literal('C'), z.literal('D'), z.null()]),
  ),
  jawabanUraian: z.object({ soal1: z.string(), soal2: z.string() }),
  skorPG: z.number().min(0).max(80),
  skorUraian: z.object({
    soal1: z.number().min(0).max(10),
    soal2: z.number().min(0).max(10),
  }),
  nilaiAkhir: z.number().min(0).max(100),
  submittedAt: timestamp,
});

const refleksiEntrySchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  role: z.enum(['siswa', 'guru']),
  pertemuan: pertemuanSchema,
  halMenarik: z.string().optional(),
  pahamPerbedaanLingkungan: z.boolean().optional(),
  perasaan: z.enum(['senang', 'biasa', 'bingung']).optional(),
  catatanGuru: z
    .object({
      tercapaiTP: z.string(),
      efektivitasDiscovery: z.string(),
      kendalaSimulasi: z.string(),
      pengelolaanWaktu: z.string(),
    })
    .optional(),
  createdAt: timestamp,
});

const guruAssessmentSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  sikap: z.object({
    beriman: skala,
    gotongRoyong: skala,
    bernalarKritis: skala,
    berkebinekaanGlobal: skala,
  }),
  kinerja: z.object({
    ketepatanIsi: skala,
    kerjaSamaKelompok: skala,
    komunikasi: skala,
  }),
  nilaiKinerja: z.number().min(0).max(100),
  catatanTindakLanjut: z.enum(['pengayaan', 'remedial', 'tuntas']).optional(),
  updatedAt: timestamp,
});

export const BackupDataSchema = z.object({
  profiles: z.array(profileSchema),
  pemantikAnswers: z.array(pemantikAnswerSchema),
  pertemuanProgress: z.array(pertemuanProgressSchema),
  lkpd1Submissions: z.array(lkpd1SubmissionSchema),
  lkpd2Submissions: z.array(lkpd2SubmissionSchema),
  lkpd3Posters: z.array(lkpd3PosterSchema),
  evaluasiAttempts: z.array(evaluasiAttemptSchema),
  refleksiEntries: z.array(refleksiEntrySchema),
  guruAssessments: z.array(guruAssessmentSchema),
});

export const BackupPayloadSchema = z.object({
  appId: z.literal(BACKUP_APP_ID),
  version: z.literal(BACKUP_VERSION),
  exportedAt: timestamp,
  data: BackupDataSchema,
});

export type ParsedBackupPayload = z.infer<typeof BackupPayloadSchema>;
export type BackupTableName = keyof ParsedBackupPayload['data'];

export interface BackupData {
  profiles: StudentProfile[];
  pemantikAnswers: PemantikAnswer[];
  pertemuanProgress: PertemuanProgress[];
  lkpd1Submissions: Lkpd1Submission[];
  lkpd2Submissions: Lkpd2Submission[];
  lkpd3Posters: Lkpd3Poster[];
  evaluasiAttempts: EvaluasiAttempt[];
  refleksiEntries: RefleksiEntry[];
  guruAssessments: GuruAssessment[];
}

export interface BackupPayload {
  appId: typeof BACKUP_APP_ID;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  data: BackupData;
}

/** Membaca seluruh 9 tabel dan membungkusnya menjadi payload backup berversi. */
export async function buildBackup(): Promise<BackupPayload> {
  const data = await db.transaction('r', db.tables, async () => {
    const [
      profiles,
      pemantikAnswers,
      pertemuanProgress,
      lkpd1Submissions,
      lkpd2Submissions,
      lkpd3Posters,
      evaluasiAttempts,
      refleksiEntries,
      guruAssessments,
    ] = await Promise.all([
      db.profiles.toArray(),
      db.pemantikAnswers.toArray(),
      db.pertemuanProgress.toArray(),
      db.lkpd1Submissions.toArray(),
      db.lkpd2Submissions.toArray(),
      db.lkpd3Posters.toArray(),
      db.evaluasiAttempts.toArray(),
      db.refleksiEntries.toArray(),
      db.guruAssessments.toArray(),
    ]);
    return {
      profiles,
      pemantikAnswers,
      pertemuanProgress,
      lkpd1Submissions,
      lkpd2Submissions,
      lkpd3Posters,
      evaluasiAttempts,
      refleksiEntries,
      guruAssessments,
    };
  });

  return {
    appId: BACKUP_APP_ID,
    version: BACKUP_VERSION,
    exportedAt: nowIso(),
    data,
  };
}

export type ImportMode = 'replace' | 'merge';

export interface ImportSummary {
  exportedAt: string;
  counts: Record<BackupTableName, number>;
}

/**
 * Memvalidasi payload dengan Zod lalu memulihkan seluruh tabel dalam satu
 * transaksi Dexie. Mode `replace` mengosongkan data lama lebih dulu.
 */
export async function importBackup(
  raw: unknown,
  mode: ImportMode = 'replace',
): Promise<ImportSummary> {
  const payload = BackupPayloadSchema.parse(raw);
  const { data } = payload;

  await db.transaction('rw', db.tables, async () => {
    if (mode === 'replace') {
      await Promise.all(db.tables.map((table) => table.clear()));
    }
    await db.profiles.bulkPut(data.profiles);
    await db.pemantikAnswers.bulkPut(data.pemantikAnswers);
    await db.pertemuanProgress.bulkPut(data.pertemuanProgress);
    await db.lkpd1Submissions.bulkPut(data.lkpd1Submissions);
    await db.lkpd2Submissions.bulkPut(data.lkpd2Submissions);
    await db.lkpd3Posters.bulkPut(data.lkpd3Posters);
    await db.evaluasiAttempts.bulkPut(data.evaluasiAttempts);
    await db.refleksiEntries.bulkPut(data.refleksiEntries);
    await db.guruAssessments.bulkPut(data.guruAssessments);
  });

  return {
    exportedAt: payload.exportedAt,
    counts: {
      profiles: data.profiles.length,
      pemantikAnswers: data.pemantikAnswers.length,
      pertemuanProgress: data.pertemuanProgress.length,
      lkpd1Submissions: data.lkpd1Submissions.length,
      lkpd2Submissions: data.lkpd2Submissions.length,
      lkpd3Posters: data.lkpd3Posters.length,
      evaluasiAttempts: data.evaluasiAttempts.length,
      refleksiEntries: data.refleksiEntries.length,
      guruAssessments: data.guruAssessments.length,
    },
  };
}

export function backupFileName(date = new Date()): string {
  const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(
    date.getDate(),
  ).padStart(2, '0')}`;
  return `harmoni-sekitar-backup-${stamp}.json`;
}

/** Membuat backup lalu mengunduhnya sebagai file .json. */
export async function downloadBackup(): Promise<string> {
  const payload = await buildBackup();
  const filename = backupFileName();
  downloadJson(filename, payload);
  return filename;
}
