# ARCHITECTURE.md — Arsitektur Sistem & Teknis

**Nama Aplikasi:** Harmoni Sekitar (IPAS Kelas IV)  
**Repository:** `https://github.com/Althentic-dev/MiftahulJannah-M`  
**URL Target GitHub Pages:** `https://althentic-dev.github.io/MiftahulJannah-M/`  
**Dokumen Terkait:** [CONTEXT.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/CONTEXT.md) | [PRD.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/PRD.md) | [DESIGN.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/DESIGN.md)

---

## 1. Gambaran Umum Arsitektur Sistem

Aplikasi ini dirancang sebagai **Static Single Page Application (SPA) & Progressive Web App (PWA)** yang berjalan **100% di sisi klien (browser pengguna)**. Tidak ada backend server, tidak ada API eksternal, tidak ada cloud database, dan tidak ada autentikasi cloud.

```mermaid
flowchart TD
    User["Pengguna (Siswa / Guru / Orang Tua)"] --> UI["Presentation Layer (React + Radix UI + Tailwind CSS)"]
    UI --> Router["React Router (HashRouter)"]
    UI --> Forms["Form & Validasi (React Hook Form + Zod)"]
    UI --> Content["Static Content Layer (src/data/modul/* dari MODUL_AJAR.md)"]
    UI --> Store["Local Persistence Layer (Dexie.js Wrapper)"]
    Store --> IDB["IndexedDB (Data Siswa, LKPD 1-3, Evaluasi, Rubrik, Refleksi)"]
    UI --> LS["localStorage (Preferensi UI, Active Profile ID, Mode Guru)"]
    SW["Service Worker (Workbox / vite-plugin-pwa)"] --> Cache["Offline Asset Cache (HTML, JS, CSS, Icons, Fonts)"]
    User -.-> SW
```

### Prinsip Arsitektur Utama

1. **Zero-Backend & Offline-First:** Setelah aset statis dimuat pertama kali, seluruh alur belajar, pengerjaan LKPD, studio poster, evaluasi sumatif, dan mode guru berfungsi penuh tanpa koneksi internet.
2. **Single Source of Truth Konten:** Seluruh teks materi, soal, opsi, kunci jawaban, rubrik, glosarium, dan daftar pustaka bersumber langsung dari [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md) dan dikemas sebagai modul data TypeScript bertipe kuat di `src/data/`.
3. **Subpath-Safe Routing:** Menggunakan `HashRouter` agar navigasi rute dalam aplikasi selalu bekerja mulus di GitHub Pages (`/MiftahulJannah-M/#/lkpd/1`) tanpa error 404 saat halaman di-refresh.

---

## 2. Tech Stack

| Lapisan | Teknologi | Peran & Alasan Pemilihan |
| :--- | :--- | :--- |
| **Core Framework** | **React 18+ & TypeScript** | Komponen modular dengan keamanan tipe statis (*strict mode*). |
| **Build Tool** | **Vite** | Bundling cepat, dukungan ESM, dan konfigurasi `base: '/MiftahulJannah-M/'`. |
| **Styling & Tokens** | **Tailwind CSS + CSS Variables** | Utilitas cepat dipadukan token warna **Deep Indigo & Warm Terracotta** (`src/styles/tokens.css`). |
| **Routing** | **React Router (`HashRouter`)** | Kompatibel 100% dengan static hosting GitHub Pages & PWA offline. |
| **UI Primitives** | **Radix UI** | Primitif aksesibel (*Dialog, Select, Dropdown, Tabs, Accordion, Tooltip, Popover, Progress, Toast*). |
| **Icons** | **Lucide React** | Ikon vektor konsisten dan ringan. |
| **Forms & Validation** | **React Hook Form + Zod** | Validasi input LKPD, Evaluasi, Profil, serta validasi skema impor JSON. |
| **Local Database** | **Dexie.js (IndexedDB)** | Penyimpanan terstruktur untuk seluruh progres belajar, gambar poster (Blob/DataURL), skor, dan rubrik. |
| **Simple Preferences** | **localStorage** | Hanya untuk preferensi ringan (ID profil aktif, status Mode Guru, preferensi tampilan). |
| **PWA** | **vite-plugin-pwa + Workbox** | Generasi `manifest.webmanifest`, precaching aset statis, dan dukungan installable app. |
| **Testing** | **Vitest + React Testing Library + Playwright** | Pengujian unit logika penskoran/validasi, komponen UI, serta E2E responsivitas & offline. |
| **CI/CD** | **GitHub Actions** | Otomatisasi lint, typecheck, test, build, dan deploy ke **GitHub Pages**. |

---

## 3. Struktur Direktori Frontend

```text
MiftahulJannah-M/
├── .github/
│   └── workflows/
│       └── deploy.yml              # CI/CD: test, build, & deploy GitHub Pages
├── public/
│   ├── icons/                      # Ikon PWA (192x192, 512x512, maskable, apple-touch-icon)
│   └── favicon.svg                 # Ikon SVG tema Deep Indigo & Terracotta
├── src/
│   ├── app/
│   │   ├── App.tsx                 # Root providers (Router, TooltipProvider, ToastProvider, OfflineBanner)
│   │   └── routes.tsx              # Definisi rute HashRouter + lazy loading halaman
│   ├── components/
│   │   ├── layout/                 # AppShell, Sidebar (Desktop/Tablet), BottomNav (Mobile), Header
│   │   ├── ui/                     # Komponen kustom Radix + Tailwind (Button, Card, Select, Dialog, Drawer, dll.)
│   │   └── feedback/               # LoadingSkeleton, EmptyState, ErrorState, OfflineBanner
│   ├── data/
│   │   └── modul/                  # Konten statis terstruktur 1:1 dari MODUL_AJAR.md
│   │       ├── infoUmum.ts         # Identitas, CP, Kompetensi Awal, Profil Pelajar Pancasila, Sarpras
│   │       ├── skenario.ts         # Tujuan Pembelajaran, Pemantik, Skenario Pertemuan 1 & 2
│   │       ├── bahanAjar.ts        # Lampiran A (5 materi + rangkuman)
│   │       ├── lkpd.ts             # Lampiran B (LKPD 1, 2, 3 + rubrik poster)
│   │       ├── evaluasi.ts         # Lampiran C & D.1 (10 PG, 2 Uraian, kunci & rincian skor)
│   │       ├── rubrik.ts           # Lampiran D.2–D.4 (kunci LKPD, rubrik sikap & kinerja)
│   │       └── referensi.ts        # Lampiran E (Glosarium 10 istilah) & F (Daftar Pustaka)
│   ├── db/
│   │   ├── database.ts             # Inisialisasi Dexie.js & definisi tabel/indeks
│   │   ├── repositories/           # Fungsi CRUD per entitas (profileRepo, lkpdRepo, evaluasiRepo, dll.)
│   │   └── backup.ts               # Ekspor & impor JSON tervalidasi Zod
│   ├── features/
│   │   ├── home/                   # Halaman Beranda, Profil Siswa/Kelompok, Pertanyaan Pemantik
│   │   ├── belajar/                # Halaman Skenario Pertemuan 1 & 2 + Bahan Ajar Interaktif
│   │   ├── lkpd/                   # Halaman LKPD 1, LKPD 2, & LKPD 3 (Studio Poster Kanvas)
│   │   ├── evaluasi/               # Halaman Tes Evaluasi Sumatif & Riwayat Skor
│   │   ├── refleksi/               # Halaman Refleksi Siswa + Glosarium + Pustaka
│   │   ├── guru/                   # Mode Guru (Kunci Jawaban, Rubrik Sikap & Kinerja, Remedial/Pengayaan)
│   │   └── pengaturan/             # Manajemen Backup JSON, Reset Data, & Info PWA
│   ├── hooks/                      # Custom hooks (useOnlineStatus, useActiveProfile, useLocalPrefs)
│   ├── lib/                        # Helper utilitas (scoring.ts, cn.ts, format.ts)
│   ├── styles/
│   │   ├── tokens.css              # CSS Variables (Deep Indigo & Warm Terracotta)
│   │   └── globals.css             # Tailwind base, safe-area rules, focus-visible
│   └── main.tsx                    # Entry point + registrasi Service Worker
├── tests/
│   ├── unit/                       # Vitest unit & component tests
│   └── e2e/                        # Playwright E2E tests (mobile/tablet/desktop + offline)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── playwright.config.ts
```

---

## 4. Arsitektur Database Lokal

Keputusan arsitektur mengikuti standar proyek: **100% Local Database**.

- **IndexedDB (`Dexie.js`):** Menyimpan seluruh entitas pembelajaran (`profiles`, `pemantikAnswers`, `pertemuanProgress`, `lkpd1Submissions`, `lkpd2Submissions`, `lkpd3Posters`, `evaluasiAttempts`, `refleksiEntries`, `guruAssessments`).
- **localStorage:** Hanya menyimpan key ringan non-relasional:
  - `hs_active_profile_id`: ID profil siswa/kelompok yang sedang aktif.
  - `hs_teacher_mode_unlocked`: status sesi mode guru & hash PIN lokal opsional.
  - `hs_ui_prefs`: preferensi antarmuka sederhana (misalnya tampilan daftar/satuan soal).
- **Backup & Portabilitas:** Pengguna dapat mengekspor seluruh database `IndexedDB` menjadi satu file `harmoni-sekitar-backup-YYYYMMDD.json` dan mengimpornya kembali di browser/perangkat lain.

---

## 5. Arsitektur PWA & Offline Caching

Konfigurasi `vite-plugin-pwa` menggunakan strategi **GenerateSW (Workbox)**:

- **`registerType: 'autoUpdate'` (atau prompt pembaruan ramah pengguna via Toast)** agar pembaruan konten selalu sinkron saat online.
- **Precache:** Seluruh bundle JS, CSS, `index.html`, font lokal/aset, dan ikon PWA di-precache saat instalasi Service Worker.
- **Manifest (`manifest.webmanifest`):**
  - `name`: `Harmoni Sekitar — IPAS Kelas IV`
  - `short_name`: `Harmoni Sekitar`
  - `theme_color`: `#312E81` (Deep Indigo)
  - `background_color`: `#FDFBF7` (Warm Alabaster)
  - `display`: `standalone`
  - `start_url`: `./`
  - `scope`: `./`

---

## 6. Arsitektur Deployment (GitHub Pages)

- **Vite Base Path:** `base: '/MiftahulJannah-M/'` pada `vite.config.ts` (dapat dikontrol via env untuk preview lokal vs production build).
- **GitHub Actions Workflow (`.github/workflows/deploy.yml`):**
  1. Trigger pada push ke branch `main` atau `workflow_dispatch`.
  2. Install dependencies (`npm ci`), jalankan `lint`, `typecheck`, `vitest run`, dan `vite build`.
  3. Unggah artefak `dist/` menggunakan `actions/upload-pages-artifact`.
  4. Deploy ke GitHub Pages menggunakan `actions/deploy-pages`.

---

## 7. Integrasi Antarbagian

1. **Integrasi Konten → UI:** Komponen di `src/features/*` mengonsumsi data immutable dari `src/data/modul/*` sehingga tidak ada teks materi yang di-hardcode tersebar di JSX.
2. **Integrasi Form → Database:** Input siswa pada LKPD/Evaluasi/Refleksi divalidasi oleh `Zod` melalui `React Hook Form`, lalu disimpan secara asinkron ke `Dexie.js` dengan pembaruan reaktif (`useLiveQuery` dari `dexie-react-hooks`).
3. **Integrasi Evaluasi → Mode Guru & Beranda:** Skor LKPD dan Evaluasi Sumatif otomatis memperbarui indikator progres di Beranda dan tersedia di panel rekap Mode Guru untuk menentukan kebutuhan Pengayaan (LKPD 3) atau Remedial.
