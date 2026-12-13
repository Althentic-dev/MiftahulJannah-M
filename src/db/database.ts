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

export interface Lkpd1Submission {
  id: string;
  profileId: string;
  namaKelompok: string;
  kelasTanggal: string;
  anggota: [string, string, string, string];
  kegiatanA: Record<number, 'alam' | 'buatan' | null>; // key: 1..5
  kegiatanB: Array<{
    no: number; // 1..3 (baris 1 pre-filled contoh modul)
    pelaku: string;
    kegiatan: string;
    kontakKomunikasi: 'Ya' | 'Tidak';
  }>;
  kegiatanC: {
    jawaban1: string;
    jawaban2: string;
  };
  skorOtomatisKegiatanA: number; // 0..100
  status: 'draft' | 'submitted';
  updatedAt: string;
}

export interface Lkpd2Submission {
  id: string;
  profileId: string;
  namaKelompok: string;
  kelasTanggal: string;
  kegiatanA: Record<number, 'asosiatif' | 'disosiatif' | null>; // key: 1..4
  kegiatanB: {
    kegiatan1Dampak: 'a' | 'b' | null; // Kerja bakti desa -> 'b'
    kegiatan2Dampak: 'a' | 'b' | null; // Membuang sampah sembarangan -> 'a'
  };
  kegiatanC: {
    jawaban1: string;
    jawaban2: string;
  };
  skorOtomatisAB: number; // (benar / 6) * 100
  status: 'draft' | 'submitted';
  updatedAt: string;
}

export interface Lkpd3Poster {
  id: string;
  profileId: string;
  namaSiswa: string;
  kelasTanggal: string;
  slogan: string;
  imageDataUrl: string; // PNG hasil kanvas
  selfAssessment: {
    kesesuaianTema: 1 | 2 | 3 | 4;
    kreativitasKerapian: 1 | 2 | 3 | 4;
    sloganSkor: 1 | 2 | 3 | 4;
  };
  nilaiPoster: number; // ((skor1+skor2+skor3) / 12) * 100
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

export class HarmoniSekitarDB extends Dexie {
  profiles!: Table<StudentProfile, string>;
  pemantikAnswers!: Table<PemantikAnswer, string>;
  pertemuanProgress!: Table<PertemuanProgress, string>;
  lkpd1Submissions!: Table<Lkpd1Submission, string>;
  lkpd2Submissions!: Table<Lkpd2Submission, string>;
  lkpd3Posters!: Table<Lkpd3Poster, string>;
  evaluasiAttempts!: Table<EvaluasiAttempt, string>;
  refleksiEntries!: Table<RefleksiEntry, string>;
  guruAssessments!: Table<GuruAssessment, string>;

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
  }
}

export const db = new HarmoniSekitarDB();
