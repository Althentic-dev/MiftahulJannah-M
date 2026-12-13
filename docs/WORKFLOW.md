# WORKFLOW.md — Alur Pengguna, Data, Pengembangan & Deployment

**Nama Aplikasi:** Harmoni Sekitar (IPAS Kelas IV)  
**Repository:** `https://github.com/Althentic-dev/MiftahulJannah-M`  
**Dokumen Terkait:** [ARCHITECTURE.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/ARCHITECTURE.md) | [PRD.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/PRD.md) | [SPEC.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/SPEC.md)

---

## 1. User Flow (Alur Pengguna)

### 1.1 Alur Peserta Didik (Siswa Kelas IV)

```mermaid
flowchart LR
    Start["Buka Aplikasi"] --> Profile{"Profil Siswa/Kelompok Ada?"}
    Profile -- "Belum" --> CreateProfile["Buat Profil Lokal (Nama, Kelas, Kelompok)"]
    Profile -- "Sudah" --> Home["Beranda & Peta Progres"]
    CreateProfile --> Home
    Home --> P1["Pertemuan 1: Skenario & Bahan Ajar (Alam/Buatan, Syarat Interaksi)"]
    P1 --> LKPD1["Kerjakan LKPD 1 (Kegiatan A, B, C)"]
    LKPD1 --> P2["Pertemuan 2: Bahan Ajar (Asosiatif/Disosiatif, Gotong Royong, Norma)"]
    P2 --> LKPD2["Kerjakan LKPD 2 (Kegiatan A, B, C)"]
    LKPD2 --> Eval["Evaluasi Sumatif (10 PG + 2 Uraian)"]
    Eval --> Result{"Cek Skor & Tindak Lanjut"}
    Result -- "Tuntas / Pengayaan" --> LKPD3["LKPD 3: Studio Poster Gotong Royong"]
    Result -- "Belum Tuntas" --> Remedial["Ulas Bahan Ajar & Latihan Ulang"]
    LKPD3 --> Refleksi["Isi Refleksi Siswa"]
    Remedial --> Refleksi
```

### 1.2 Alur Pendidik / Guru

1. Masuk ke **Beranda** → pilih atau buat profil siswa/kelompok yang sedang didampingi.
2. Buka menu **Belajar** untuk menampilkan **Skenario Pertemuan 1 / Pertemuan 2** (lengkap dengan durasi tiap sintaks *Discovery Learning*) dan **Bahan Ajar** di proyektor/layar kelas.
3. Aktifkan **Mode Guru** (melalui header atau menu Pengaturan, masukkan PIN lokal jika diaktifkan) untuk:
   - Memeriksa **Kunci Jawaban LKPD 1 & 2** serta **Evaluasi Sumatif**.
   - Mengisi **Rubrik Penilaian Sikap** (4 dimensi Profil Pelajar Pancasila) dan **Rubrik Kinerja Presentasi & Simulasi** (skor maks 12).
   - Menentukan tindak lanjut (**Pengayaan** ke LKPD 3 atau **Remedial**).
   - Mengisi **Refleksi Guru** di akhir pertemuan.

---

## 2. Application Workflow (Alur Kerja Aplikasi)

1. **Inisialisasi Boot (`main.tsx` & `App.tsx`):**
   - Registrasi Service Worker PWA (`vite-plugin-pwa`).
   - Membuka koneksi `HarmoniSekitarDB` (`IndexedDB` via `Dexie.js`).
   - Membaca `hs_active_profile_id` dari `localStorage`; jika valid, memuat profil aktif secara reaktif.
   - Memasang listener `online`/`offline` untuk menampilkan `OfflineBanner` secara otomatis.
2. **Siklus Pengerjaan LKPD & Evaluasi:**
   - Setiap perubahan pada LKPD 1/2 dapat disimpan sebagai `draft` kapan saja.
   - Saat pengguna menekan tombol **Simpan & Selesai (`submit`)**, `React Hook Form` + `Zod` memvalidasi seluruh isian wajib, menghitung skor otomatis (`src/lib/scoring.ts`), menyimpan ke `IndexedDB`, dan menampilkan **Custom Toast** konfirmasi.
3. **Siklus Backup & Portabilitas Data:**
   - **Ekspor:** Membaca seluruh 9 tabel dari `HarmoniSekitarDB`, membungkusnya dalam JSON berversi (`version: 1`), dan mengunduh file `.json`.
   - **Impor:** Membaca file `.json`, memvalidasi struktur dengan `BackupPayloadSchema` (`Zod`), lalu menulis ulang/memulihkan data dalam satu transaksi Dexie (`db.transaction('rw', ...)`).

---

## 3. Data Flow (Alur Data)

```mermaid
flowchart TD
    Static["MODUL_AJAR.md -> src/data/modul/*.ts"] --> UI["Halaman & Komponen React"]
    UserInput["Input Siswa / Guru"] --> RHF["React Hook Form + Zod"]
    RHF -- "Valid" --> Scoring["src/lib/scoring.ts"]
    Scoring --> Repo["src/db/repositories/*"]
    Repo --> Dexie["Dexie.js (IndexedDB)"]
    Dexie -- "useLiveQuery()" --> UI
    Dexie <--> Backup["Ekspor / Impor JSON (Zod Validated)"]
```

- **Satu Arah untuk Konten:** Konten modul bersifat *read-only* dari `src/data/modul/*`.
- **Reaktif untuk Progres:** Perubahan pada `IndexedDB` langsung memicu pembaruan UI di Beranda, Progress Bar, dan Riwayat Evaluasi melalui `useLiveQuery`.

---

## 4. Development Workflow & Git Rules

Seluruh proses pengembangan mengikuti aturan Git proyek:

1. **Workspace:** Bekerja langsung di root proyek (tanpa membuat worktree terpisah).
2. **Branch & Issue:**
   - Buat *focused issue* untuk setiap fitur/batch pekerjaan yang akan dikerjakan.
   - Kerjakan perubahan dalam batch logis (hindari commit per satu file; target **2–5 commit per PR**).
3. **Format Commit:**
   - Gunakan subjek imperatif yang ringkas dan opsional diberi scope (contoh: `feat(lkpd): implement interactive lkpd 1 and 2`).
   - Setiap commit yang dibuat oleh OpenCode **wajib** diakhiri trailer berikut setelah satu baris kosong:
     ```text
     Co-authored-by: OpenCode <noreply@opencode.ai>
     ```
4. **Pull Request & Review:**
   - Jelaskan perubahan yang terlihat pengguna, ringkas keputusan implementasi, tautkan issue terkait, sertakan tangkapan layar untuk perubahan UI, dan laporkan seluruh hasil pengecekan (*lint, typecheck, test, build*).
   - Lakukan review kode pada PR, selesaikan seluruh item review, lalu merge PR ke `main`.
   - Setiap **5 PR** berhasil di-merge ke `main`, buat **release tag** versi proyek.
5. **Safeguards:** Dilarang *force push*, dilarang menghapus perubahan pengguna yang sudah ada, dan dilarang melewati proteksi branch.

---

## 5. Testing & Deployment Workflow

### 5.1 Alur Pengujian Lokal Sebelum Commit / PR

```bash
# 1. Cek linting
npm run lint

# 2. Cek tipe TypeScript
npm run typecheck

# 3. Jalankan unit & component tests (Vitest + RTL)
npm run test

# 4. Build produksi (verifikasi bundle & PWA)
npm run build

# 5. Jalankan E2E tests (Playwright: Mobile 375px, Tablet 768px, Desktop 1280px, & Offline)
npm run test:e2e
```

### 5.2 Alur Deployment ke GitHub Pages

1. Push / merge ke branch `main` memicu workflow `.github/workflows/deploy.yml`.
2. Runner GitHub Actions menjalankan `npm ci` → `npm run lint` → `npm run typecheck` → `npm run test` → `npm run build` (dengan `base: '/MiftahulJannah-M/'`).
3. Artefak folder `dist/` (termasuk `manifest.webmanifest`, Service Worker `sw.js`, dan seluruh aset statis) diunggah via `actions/upload-pages-artifact` dan dipublikasikan melalui `actions/deploy-pages`.
4. Aplikasi dapat diakses di `https://althentic-dev.github.io/MiftahulJannah-M/` dan siap dipasang sebagai PWA di Desktop maupun Mobile.
