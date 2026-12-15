import Dexie, { type Table } from 'dexie';

export interface StudentProfile {
  id: string; // UUID
  namaSiswa: string;
  noAbsen: string;
  kelas: string; // default: "IV"
  namaKelompok: string;
  anggotaKelompok: string[]; // maksimal 4 anggota
  createdAt: string; // ISO timestamp
  updatedAt: string;
}

export interface PemantikAnswer {
  id: string;
  profileId: string;
  pertanyaanKe: 1 | 2;
  jawaban: string;
  updatedAt: string;
}

export interface PertemuanProgress {
  id: string; // `${profileId}_p${pertemuan}`
  profileId: string;
  pertemuan: 1 | 2;
  completedStepIds: string[];
  tugasRumahCatatan?: string; // Penugasan Pertemuan 1: 1 contoh gotong royong di rumah
  updatedAt: string;
}

export interface EvaluasiAttempt {
  id: string;
  profileId: string;
  nama: string;
  hariTanggal: string;
  noAbsen: string;
  jawabanPG: Record<number, 'A' | 'B' | 'C' | 'D' | null>; // key: 1..10
  jawabanUraian: {
    soal1: string;
    soal2: string;
  };
  skorPG: number; // jumlahBenarPG * 8 (maks 80)
  skorUraian: {
    soal1: number; // 0..10
    soal2: number; // 0..10
  };
  nilaiAkhir: number; // skorPG + soal1 + soal2 (maks 100)
  submittedAt: string;
}

export interface RefleksiEntry {
  id: string;
  profileId: string;
  role: 'siswa' | 'guru';
  pertemuan: 1 | 2;
  // Untuk siswa
  halMenarik?: string;
  pahamPerbedaanLingkungan?: boolean;
  perasaan?: 'senang' | 'biasa' | 'bingung';
  // Untuk guru
  catatanGuru?: {
    tercapaiTP: string;
    efektivitasDiscovery: string;
    kendalaSimulasi: string;
    pengelolaanWaktu: string;
  };
  createdAt: string;
}

export interface GuruAssessment {
  id: string;
  profileId: string;
  sikap: {
    beriman: 1 | 2 | 3 | 4;
    gotongRoyong: 1 | 2 | 3 | 4;
    bernalarKritis: 1 | 2 | 3 | 4;
    berkebinekaanGlobal: 1 | 2 | 3 | 4;
  };
  kinerja: {
    ketepatanIsi: 1 | 2 | 3 | 4;
    kerjaSamaKelompok: 1 | 2 | 3 | 4;
    komunikasi: 1 | 2 | 3 | 4;
  };
  nilaiKinerja: number; // ((ketepatanIsi + kerjaSamaKelompok + komunikasi) / 12) * 100
  catatanTindakLanjut?: 'pengayaan' | 'remedial' | 'tuntas';
  updatedAt: string;
}

export type GameKey = 'wheel' | 'detective' | 'matching' | 'quiz';

export interface GameProgress {
  id: string; // `game_${profileId}_${gameKey}`
  profileId: string;
  gameKey: GameKey;
  bestStars: number; // 0..3
  bestScore: number; // 0..100
  plays: number;
  lastPlayedAt: string;
  updatedAt: string;
}

export class HarmoniSekitarDB extends Dexie {
  profiles!: Table<StudentProfile, string>;
  pemantikAnswers!: Table<PemantikAnswer, string>;
  pertemuanProgress!: Table<PertemuanProgress, string>;
  evaluasiAttempts!: Table<EvaluasiAttempt, string>;
  refleksiEntries!: Table<RefleksiEntry, string>;
  guruAssessments!: Table<GuruAssessment, string>;
  gameProgress!: Table<GameProgress, string>;

  constructor() {
    super('HarmoniSekitarDB');
    this.version(1).stores({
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
    // v2: LKPD dipensiunkan. Tabel LKPD dihapus, data lain dipertahankan.
    this.version(2).stores({
      lkpd1Submissions: null,
      lkpd2Submissions: null,
      lkpd3Posters: null,
    });
    // v3: Media Digital (bintang mini-game) ditambahkan.
    this.version(3).stores({
      gameProgress: 'id, profileId, gameKey, [profileId+gameKey], bestStars, updatedAt',
    });
  }
}

export const db = new HarmoniSekitarDB();
