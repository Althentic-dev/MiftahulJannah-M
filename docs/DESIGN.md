# DESIGN.md — Design System & UI/UX Specification

**Nama Aplikasi:** Harmoni Sekitar (IPAS Kelas IV)  
**Identitas Visual:** **Deep Indigo & Warm Terracotta** (*Opsi 2 — 100% Bebas Tema Hijau*)  
**Inspirasi Struktur UI:** Tata letak kartu bersih, hierarki kontras tinggi, tombol pill, dan navigasi mobile modern (terinspirasi struktur Finora, namun dengan palet warna dan karakter khusus anak Kelas IV SD).  
**Dokumen Terkait:** [CONTEXT.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/CONTEXT.md) | [PRD.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/PRD.md)

---

## 1. Filosofi Desain & Identitas Visual

1. **Ramah Anak Kelas IV SD (Usia 9–10 Tahun):** Teks berukuran nyaman, kontras tinggi, sudut membulat lembut (`12px–24px`), serta umpan balik visual yang jelas dan memotivasi.
2. **Bebas Tema Hijau:** Seluruh palet utama, aksen, kartu hero, badge status, dan grafik **tidak menggunakan warna hijau**.
   - **Deep Indigo (`#312E81` / `#4338CA`)** melambangkan ketenangan berpikir, ilmu pengetahuan, dan struktur norma masyarakat.
   - **Warm Terracotta (`#EA580C`)** melambangkan kehangatan interaksi sosial, energi kerja sama, dan semangat gotong royong.
   - **Warm Alabaster (`#FDFBF7`) & Soft Clay (`#F5EFEA`)** memberikan latar hangat yang nyaman di mata siswa saat membaca materi atau mengerjakan LKPD.

---

## 2. Design Tokens (CSS Variables)

Seluruh token didefinisikan pada `:root` di `src/styles/tokens.css` dan dipetakan ke utilitas Tailwind CSS.

```css
:root {
  /* === Brand & Primary Colors (Deep Indigo) === */
  --color-primary-950: #1E1B4B;
  --color-primary-900: #312E81; /* Hero Card & Primary Surface */
  --color-primary-700: #4338CA; /* Primary Interactive */
  --color-primary-600: #4F46E5; /* Hover / Asosiatif Positive */
  --color-primary-100: #E0E7FF; /* Soft Indigo Tint */
  --color-primary-50:  #EEF2FF;

  /* === Accent Colors (Warm Terracotta) === */
  --color-accent-700: #C2410C;
  --color-accent-600: #EA580C; /* Primary CTA / Pill Accent */
  --color-accent-500: #F97316;
  --color-accent-200: #FED7AA;
  --color-accent-100: #FFEDD5; /* Soft Apricot Callout */
  --color-accent-50:  #FFF7ED;

  /* === Neutral Surfaces & Text (Warm Alabaster) === */
  --color-bg-canvas:   #FDFBF7; /* Page Background */
  --color-bg-subtle:   #F5EFEA; /* Soft Clay Secondary Surface */
  --color-bg-card:     #FFFFFF; /* Card Background */
  --color-border:      #E7DFD8;
  --color-border-strong:#D6C9BE;

  --color-text-primary:   #1E1B2E;
  --color-text-secondary: #524E63;
  --color-text-muted:     #7A748B;
  --color-text-inverse:   #FFFFFF;

  /* === Semantic Colors (Tanpa Hijau) === */
  --color-positive:       #4F46E5; /* Indigo — Selesai / Benar / Asosiatif */
  --color-positive-bg:    #EEF2FF;
  --color-warning:        #D97706; /* Amber — Perhatian / Offline / Biasa */
  --color-warning-bg:     #FEF3C7;
  --color-danger:         #DC2626; /* Crimson — Salah / Disosiatif / Error */
  --color-danger-bg:      #FEE2E2;
  --color-info:           #0284C7; /* Cerulean — Informasi / Petunjuk */
  --color-info-bg:        #E0F2FE;

  /* === Typography === */
  --font-display: 'Plus Jakarta Sans', 'Nunito', system-ui, -apple-system, sans-serif;
  --font-body:    'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-mono:    'JetBrains Mono', ui-monospace, monospace;

  /* === Spacing & Layout === */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-12: 3rem;    /* 48px */

  /* === Border Radius === */
  --radius-sm:   0.5rem;   /* 8px */
  --radius-md:   0.75rem;  /* 12px */
  --radius-lg:   1rem;     /* 16px */
  --radius-xl:   1.5rem;   /* 24px - Hero & Feature Cards */
  --radius-pill: 9999px;

  /* === Elevation / Shadows === */
  --shadow-sm: 0 1px 2px rgba(30, 27, 75, 0.06);
  --shadow-md: 0 4px 12px rgba(30, 27, 75, 0.08);
  --shadow-lg: 0 12px 28px rgba(49, 46, 129, 0.14);

  /* === Touch & Accessibility === */
  --touch-target-min: 44px;
  --focus-ring: 0 0 0 3px rgba(234, 88, 12, 0.45);
}
```

---

## 3. Tipografi & Skala Teks

- **Font Family:** `Plus Jakarta Sans` (untuk judul dan isi agar terbaca jelas oleh anak kelas IV SD dengan huruf terbuka seperti `a` dan `g` yang ramah baca). Disertakan font fallback sistem agar tetap cepat saat offline.
- **Skala Tipografi:**
  - `Display / Hero`: `clamp(1.5rem, 2.5vw, 2.25rem)`, `font-weight: 800`, `line-height: 1.2`
  - `H1 (Judul Halaman)`: `clamp(1.375rem, 2vw, 1.75rem)`, `font-weight: 700`, `line-height: 1.25`
  - `H2 (Judul Bagian)`: `1.25rem` (20px), `font-weight: 700`, `line-height: 1.3`
  - `H3 (Judul Kartu)`: `1.0625rem` (17px), `font-weight: 600`, `line-height: 1.35`
  - `Body`: `1rem` (16px), `font-weight: 400`, `line-height: 1.6` (nyaman dibaca siswa SD)
  - `Caption / Label`: `0.875rem` (14px), `font-weight: 500`, `line-height: 1.4`
  - `Badge / Micro`: `0.75rem` (12px), `font-weight: 600`

---

## 4. Sistem Komponen UI Kustom (Custom Components)

**Aturan Wajib:** Tidak ada elemen kontrol bawaan browser (`<select>` default, `alert()`, `confirm()`, tooltip native `title`). Seluruh komponen dibangun di `src/components/ui/` menggunakan **Radix UI** + **Tailwind CSS** + **Lucide React**.

| Komponen | Primitif / Basis | Spesifikasi Visual & Perilaku |
| :--- | :--- | :--- |
| **Custom Button** | `<button>` + `cva` | Varian: `primary` (Deep Indigo `#312E81`), `accent` (Warm Terracotta `#EA580C`, pill untuk CTA utama), `secondary` (Soft Clay `#F5EFEA`), `outline`, `ghost`, `danger` (`#DC2626`). Tinggi minimum `44px` (`min-h-[44px]`), padding horizontal `20px`, focus ring `#EA580C`. |
| **Custom Card** | Container komponen | Varian: `default` (`#FFFFFF`, border `#E7DFD8`, radius `16px`), `hero` (`#312E81` teks putih + aksen `#EA580C` ala kartu utama Finora, radius `24px`), `callout` (`#FFF7ED` dengan garis kiri `4px solid #EA580C`). |
| **Custom Dropdown & Select** | `@radix-ui/react-select` & `dropdown-menu` | Trigger tinggi `≥ 44px`, sudut `12px`, ikon `ChevronDown` (Lucide), menu popover putih dengan shadow lembut, item opsi `min-h-[44px]`, indikator centang Indigo (`#4338CA`). |
| **Custom Modal & Dialog** | `@radix-ui/react-dialog` | Backdrop blur gelap (`rgba(30, 27, 75, 0.45)`), konten radius `20px`, tombol tutup `44px × 44px` di pojok kanan atas, support `Escape` dan focus trap. |
| **Custom Drawer** | `@radix-ui/react-dialog` (slide-over) | Slide dari bawah (*bottom sheet*) pada mobile dan dari kanan pada desktop/tablet. Digunakan untuk petunjuk LKPD, Glosarium cepat, dan Navigasi Sekunder. |
| **Custom Popover** | `@radix-ui/react-popover` | Untuk info cepat istilah, pemilih warna di Studio Poster (LKPD 3), dan aksi profil siswa. |
| **Custom Tooltip** | `@radix-ui/react-tooltip` | Latar `#1E1B4B`, teks putih `12px`, radius `8px`, muncul saat hover/focus untuk ikon aksi. |
| **Custom Navigation** | Komponen navigasi terpadu | **Desktop/Tablet:** Sidebar kiri (`256px`) atau Top Rail dengan item tinggi `48px` dan indikator aktif `#312E81` / `#FFEDD5`. **PWA Mobile:** Bottom Navigation Bar tetap di bawah (`64px + env(safe-area-inset-bottom)`) dengan maksimal 5 tab utama + tombol tengah menonjol berwarna `#EA580C` (mirip struktur aksen tengah Finora) untuk akses cepat ke LKPD / Belajar. |
| **Custom Form Fields** | React Hook Form + Zod + Label kustom | Input teks, textarea, radio card (untuk pilihan A/B/C/D & Asosiatif/Disosiatif), checkbox card (untuk Lingkungan Alam/Buatan). Tinggi input `≥ 44px`, label jelas di atas, pesan error merah Crimson (`#DC2626`) dengan ikon `AlertCircle`. |
| **Custom Progress Indicators** | `@radix-ui/react-progress` | Bar progres berujung bulat (`#E7DFD8` track, `#EA580C` atau `#4338CA` fill) + Stepper tahapan *Discovery Learning* 6 langkah. |
| **Custom Badges** | `<span>` + `cva` | Varian: `indigo` (Selesai/Asosiatif), `terracotta` (Aktif/Pengayaan), `amber` (Proses/Offline), `crimson` (Perlu Bimbingan/Disosiatif), `neutral` (Draft). |
| **Custom Tabs & Accordion** | `@radix-ui/react-tabs` & `react-accordion` | Tabs model pill bar (`#F5EFEA` container, tab aktif `#FFFFFF` + shadow) untuk berpindah Pertemuan 1 / Pertemuan 2 atau LKPD 1 / 2 / 3. Accordion untuk Skenario Pembelajaran & Bahan Ajar. |
| **Custom Toast Notifications** | `@radix-ui/react-toast` | Muncul di kanan atas (Desktop) atau atas tengah (Mobile, di bawah safe-area), menampilkan ikon Lucide (`CheckCircle2`, `WifiOff`, `AlertTriangle`), durasi 3.5 detik, tombol tutup `44px`. |
| **Custom Icons** | `lucide-react` | Konsisten menggunakan stroke width `2px`, ukuran `18px–24px` di dalam kotak ikon membulat (`40px–48px`) berlatar `#EEF2FF` atau `#FFEDD5`. |

---

## 5. Tata Letak & Desain Responsif

### 5.1 Breakpoint

| Perangkat | Lebar Layar | Pola Tata Letak |
| :--- | :--- | :--- |
| **PWA Mobile** | `320px – 767px` | 1 kolom vertikal, header ringkas (`56px`), Bottom Navigation Bar + Safe Area (`pb-[calc(64px+env(safe-area-inset-bottom))]`), kartu penuh lebar dengan padding `16px`. |
| **Tablet** | `768px – 1023px` | Grid 2 kolom untuk kartu materi/ringkasan, Top Navigation atau Rail Sidebar ringkas (`80px`), modal/drawer proporsional (`max-w-xl`). |
| **Desktop** | `≥ 1024px` | Sidebar kiri tetap (`260px`) + area konten utama `max-w-5xl` terpusat, grid 2–3 kolom untuk kartu ringkasan & rubrik, tabel LKPD leluasa tanpa scroll horizontal. |

### 5.2 Aturan Ketat Responsif & Aksesibilitas

1. **Zero Horizontal Overflow:** `html, body` menggunakan `overflow-x: hidden` sebagai pengaman, dan seluruh tabel (seperti tabel Skenario atau Rubrik) di mobile otomatis berubah menjadi *stacked cards* atau dibungkus kontainer yang responsif agar halaman tidak pernah melebar ke samping.
2. **Touch Target ≥ 44px:** Setiap tombol, opsi pilihan ganda A/B/C/D, tombol centang Alam/Buatan, tab, dan tautan navigasi wajib memiliki area klik/sentuh minimal `44px × 44px`.
3. **Safe Area PWA:** Mendukung `viewport-fit=cover` dan CSS `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` untuk perangkat berponi (*notch*) dan *home indicator* iOS/Android.
4. **Keyboard & Focus State:** Semua komponen Radix UI mendukung navigasi panah, `Tab`, `Enter`, dan `Escape`. Fokus visual selalu terlihat dengan `outline: none; box-shadow: var(--focus-ring);`.

---

## 6. Desain State Aplikasi (UI States)

| State | Tampilan & Perilaku Standar |
| :--- | :--- |
| **Loading State** | Skeleton card beranimasi *pulse* lembut menggunakan warna `#F5EFEA` dan `#E7DFD8` (bukan spinner kosong). |
| **Empty State** | Ilustrasi ikon Lucide dalam lingkaran `#EEF2FF`, judul singkat ramah anak (misal: *"Belum ada catatan observasi"*), dan tombol CTA `#EA580C` untuk mulai mengisi. |
| **Error State** | Kartu atau banner `#FEE2E2` dengan border `#DC2626`, pesan kesalahan yang jelas dalam Bahasa Indonesia sederhana, serta tombol *"Coba Lagi"*. |
| **Success State** | Toast `#EEF2FF` / border `#4F46E5` atau kartu ringkasan skor dengan badge pencapaian + tombol aksi lanjut. |
| **Offline State** | Banner tipis di bagian atas (`#FEF3C7` dengan ikon `WifiOff` Amber) bertuliskan: *"Mode Offline Aktif — Semua tugasmu tetap tersimpan aman di perangkat ini."* |
