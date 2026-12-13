# SPEC.md — Spesifikasi Teknis & Skema Database

**Nama Aplikasi:** Harmoni Sekitar (IPAS Kelas IV)  
**Repository:** `https://github.com/Althentic-dev/MiftahulJannah-M`  
**Sumber Kebenaran Konten:** [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md)  
**Dokumen Terkait:** [ARCHITECTURE.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/ARCHITECTURE.md) | [PRD.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/PRD.md)

---

## 1. Struktur Data Konten Statis (`src/data/modul/`)

Seluruh konten dari [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md) dimodelkan dalam tipe TypeScript ketat:

```typescript
export type LingkunganType = 'alam' | 'buatan';
export type InteraksiType = 'asosiatif' | 'disosiatif';
export type PerasaanType = 'senang' | 'biasa' | 'bingung';

export interface SkenarioStep {
  id: string;
  pertemuan: 1 | 2;
  tahapan: string;
  deskripsi: string;
  waktuMenit: number;
}

export interface SoalPG {
  id: number; // 1..10
  pertanyaan: string;
  pilihan: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  kunci: 'A' | 'B' | 'C' | 'D';
}

export interface SoalUraian {
  id: number; // 1..2
  pertanyaan: string;
  jawabanDiharapkan: string;
  rincianSkor: string;
  skorMaksimal: number; // 10
}

export interface GlosariumItem {
  id: string;
  istilah: string;
  definisi: string;
}
```

---

## 2. Skema Database Lokal (`Dexie.js` / `IndexedDB`)

Database bernama **`HarmoniSekitarDB`** (versi `1`) didefinisikan di `src/db/database.ts`:

```typescript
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
```

### Indeks Dexie (`version(1).stores(...)`)

```typescript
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
```

---

## 3. Logika Bisnis & Rumus Penskoran (`src/lib/scoring.ts`)

Seluruh perhitungan mengikuti **Lampiran D** di [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md) secara persis:

1. **LKPD 1 Kegiatan A (5 Butir):**
   - Kunci: `{ 1: 'alam', 2: 'buatan', 3: 'alam', 4: 'buatan', 5: 'buatan' }`.
   - Rumus: `Math.round((jumlahBenar / 5) * 100)`.
2. **LKPD 2 Kegiatan A & B (6 Butir Objektif):**
   - Kunci Kegiatan A: `{ 1: 'asosiatif', 2: 'disosiatif', 3: 'asosiatif', 4: 'disosiatif' }`.
   - Kunci Kegiatan B: `{ kegiatan1Dampak: 'b', kegiatan2Dampak: 'a' }`.
   - Rumus: `Math.round((jumlahBenar / 6) * 100)`.
3. **LKPD 3 Poster Pengayaan (Skor Maksimal 12):**
   - 3 kriteria (`kesesuaianTema`, `kreativitasKerapian`, `sloganSkor`), masing-masing bernilai `1..4`.
   - Rumus: `Math.round(((s1 + s2 + s3) / 12) * 100)`.
4. **Evaluasi Sumatif (Nilai Maksimal 100):**
   - Kunci PG (10 soal): `1:C, 2:A, 3:C, 4:D, 5:B, 6:C, 7:A, 8:D, 9:A, 10:B`.
   - `skorPG = jumlahBenarPG * 8` (rentang `0..80`).
   - `skorUraianTotal = soal1 (0..10) + soal2 (0..10)` (rentang `0..20`).
   - `nilaiAkhir = skorPG + skorUraianTotal` (rentang `0..100`).
5. **Rubrik Penilaian Kinerja Presentasi & Simulasi (Skor Maksimal 12):**
   - 3 kriteria (`ketepatanIsi`, `kerjaSamaKelompok`, `komunikasi`), masing-masing `1..4`.
   - Rumus: `Math.round(((k1 + k2 + k3) / 12) * 100)`.

---

## 4. Spesifikasi Komponen Utama

1. **`AppShell` (`src/components/layout/AppShell.tsx`):**
   - Menampilkan `OfflineBanner` otomatis saat `navigator.onLine === false`.
   - Merender `Sidebar` pada `lg:` (`>=1024px`), Top Navigation pada `md:` (`768px–1023px`), dan `BottomNav` (5 tab: *Beranda, Belajar, LKPD, Evaluasi, Lainnya*) pada `<768px` dengan safe-area padding.
2. **`PosterCanvas` (`src/features/lkpd/PosterCanvas.tsx`):**
   - Kanvas HTML5 responsif untuk LKPD 3 dengan pilihan warna palet ramah anak (termasuk Deep Indigo, Warm Terracotta, Amber, Cerulean, Hitam, Putih), ukuran kuas (Tipis/Sedang/Tebal), tombol Undo, Clear (dengan konfirmasi dialog kustom), dan pratinjau Slogan di bagian bawah poster.
3. **`TeacherGuard` (`src/features/guru/TeacherGuard.tsx`):**
   - Membungkus rute `/guru/*` dan tab Kunci Jawaban. Mendukung toggle Mode Guru dengan opsi set PIN lokal di `localStorage` agar siswa tidak melihat kunci jawaban secara tidak sengaja saat ujian.

---

## 5. Validasi Input & Backup (`Zod`)

Setiap form dan proses impor JSON wajib divalidasi dengan `Zod`:

- **Profil Siswa:** `namaSiswa` minimal 2 karakter, `kelas` wajib terisi.
- **LKPD 1 & 2:** Saat `submit`, seluruh item pilihan objektif (A/B) dan teks jawaban analisis (C) wajib terisi (`min(3)` karakter); penyimpanan `draft` diperbolehkan kapan saja tanpa memblokir.
- **Evaluasi Sumatif:** `nama`, `hariTanggal`, `noAbsen` wajib diisi; seluruh 10 PG dan 2 Uraian wajib dijawab sebelum tombol *"Kumpulkan Evaluasi"* aktif penuh (atau menampilkan daftar soal yang belum dijawab dalam custom dialog).
- **Backup JSON Schema (`BackupPayloadSchema`):** Memvalidasi `version: 1`, `appId: 'harmoni-sekitar-ipas-iv'`, `exportedAt`, dan struktur seluruh array tabel sebelum menimpa/menggabungkan data ke `IndexedDB`.

---

## 6. Persyaratan Pengujian (*Testing Requirements*)

| Jenis Pengujian | Alat | Cakupan Minimal Wajib |
| :--- | :--- | :--- |
| **Unit Tests** | `Vitest` | 100% fungsi di `src/lib/scoring.ts` (PG, Uraian, LKPD 1, LKPD 2, Poster, Kinerja) dan validasi `BackupPayloadSchema`. |
| **Component Tests** | `Vitest` + `React Testing Library` | Komponen UI kustom (Select, Dialog, Tabs, Toast), form LKPD 1 & 2, alur submit Evaluasi Sumatif, serta pencarian Glosarium. |
| **E2E Tests** | `Playwright` | 1. Alur siswa: buat profil → buka Bahan Ajar → kerjakan LKPD 1 & 2 → kerjakan Evaluasi Sumatif → cek skor.<br>2. Persistensi lokal setelah `page.reload()`.<br>3. Simulasi offline (`context.setOffline(true)`).<br>4. Verifikasi **zero horizontal overflow** pada viewport `375×812` (Mobile), `768×1024` (Tablet), dan `1280×800` (Desktop). |
| **Static Checks** | ESLint + `tsc --noEmit` | Nol error TypeScript dan nol error/warning lint kritis sebelum build. |
