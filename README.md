# Harmoni Sekitar — Aplikasi Pembelajaran Interaktif IPAS Kelas IV

Aplikasi web pembelajaran interaktif berbasis **Progressive Web App (PWA)** untuk mata pelajaran **IPAS Kelas IV SD (Fase B, Semester 1)** dengan topik *"Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat"* (disusun oleh Miftahul Jannah, NPM 248620610104, PGSD).

Aplikasi ini dirancang **100% lokal di browser** (`IndexedDB` via `Dexie.js`, tanpa backend atau cloud database), mendukung penggunaan **offline penuh**, dan siap di-deploy ke **GitHub Pages** (`https://github.com/Althentic-dev/MiftahulJannah-M`).

---

## Identitas Visual

- **Tema:** **Deep Indigo & Warm Terracotta** (*bebas tema hijau*)
- **Warna Utama:** Deep Indigo (`#312E81` / `#4338CA`)
- **Warna Aksen:** Warm Terracotta (`#EA580C`) & Soft Apricot (`#FFEDD5`)
- **Latar:** Warm Alabaster (`#FDFBF7`) & Soft Clay (`#F5EFEA`)

---

## Fitur Utama

1. **Alur *Discovery Learning* (Pertemuan 1 & 2):** Panduan sintaks pembelajaran lengkap beserta alokasi waktu dan progres ceklis.
2. **Bahan Ajar Interaktif:** Lingkungan Alam vs Buatan, Syarat Interaksi Sosial, Interaksi Asosiatif vs Disosiatif, Gotong Royong & Musyawarah, serta 4 Jenis Norma Masyarakat.
3. **LKPD Digital (1, 2, & 3):**
   - **LKPD 1:** Pengelompokan komponen lingkungan, tabel observasi interaksi sekolah, dan pertanyaan analisis.
   - **LKPD 2:** Identifikasi interaksi positif/negatif, pencocokan kegiatan-dampak, dan simulasi musyawarah kelas.
   - **LKPD 3 (Pengayaan):** Studio Poster digital kanvas *"Aksi Gotong Royong Lingkungan Sekitarku"* + Slogan + Rubrik penilaian.
4. **Evaluasi Sumatif:** 10 soal Pilihan Ganda (koreksi otomatis, bobot 80) + 2 soal Uraian (panduan rubrik, bobot 20) dengan riwayat nilai lokal.
5. **Mode Guru & Asesmen:** Kunci jawaban LKPD & Evaluasi, Rubrik Sikap (Profil Pelajar Pancasila), Rubrik Kinerja Presentasi/Simulasi, serta Refleksi Siswa & Guru.
6. **Glosarium & Pustaka:** Pencarian cepat 10 istilah IPAS dan Daftar Pustaka modul.
7. **Backup Lokal & PWA:** Ekspor/impor data progres dalam format `.json` serta dukungan instalasi offline.

---

## Daftar Dokumentasi Proyek

| Dokumen | Deskripsi |
| :--- | :--- |
| [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md) | Konversi lengkap 100% konten modul PDF (sumber kebenaran utama). |
| [CONTEXT.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/CONTEXT.md) | Latar belakang, tujuan, target pengguna, konteks kurikulum, dan ruang lingkup. |
| [PRD.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/PRD.md) | *Product Requirements Document* (fitur, *user stories*, FR, NFR, *acceptance criteria*). |
| [DESIGN.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/DESIGN.md) | *Design system*, *design tokens*, palet Deep Indigo & Warm Terracotta, komponen kustom, dan aturan responsif. |
| [ARCHITECTURE.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/ARCHITECTURE.md) | Arsitektur sistem lokal, *tech stack*, struktur direktori, PWA, dan deployment GitHub Pages. |
| [SPEC.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/SPEC.md) | Spesifikasi teknis, tipe data, skema 9 tabel `Dexie.js`, rumus penskoran, validasi `Zod`, dan pengujian. |
| [WORKFLOW.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/WORKFLOW.md) | Alur pengguna, alur data, aturan Git/PR, dan workflow testing & deployment. |
| [OPENCODE_PROMPT.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/OPENCODE_PROMPT.md) | Master prompt siap pakai untuk implementasi penuh oleh OpenCode. |

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS + CSS Variables, React Router (`HashRouter`)
- **UI & Form:** Radix UI, Lucide React, React Hook Form, Zod
- **Database Lokal & PWA:** Dexie.js (`IndexedDB`), `localStorage` (preferensi ringan), `vite-plugin-pwa` (Workbox)
- **Testing & CI/CD:** Vitest, React Testing Library, Playwright, GitHub Actions

---

## Cara Menjalankan Aplikasi

> *Catatan: Perintah di bawah ini dijalankan setelah tahap implementasi kode aplikasi oleh OpenCode selesai.*

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Jalankan linting & pengecekan tipe
npm run lint
npm run typecheck

# 4. Jalankan unit & component tests
npm run test

# 5. Jalankan E2E tests (Playwright)
npm run test:e2e

# 6. Build produksi untuk GitHub Pages
npm run build
npm run preview
```

---

## Deployment GitHub Pages

Aplikasi dikonfigurasi dengan `base: '/MiftahulJannah-M/'` pada `vite.config.ts` dan dideploy otomatis melalui `.github/workflows/deploy.yml` setiap kali ada push ke branch `main`. Setelah aktif, aplikasi dapat diakses melalui:

`https://althentic-dev.github.io/MiftahulJannah-M/`
