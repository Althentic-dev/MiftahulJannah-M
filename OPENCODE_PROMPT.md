# OPENCODE_PROMPT.md — Master Implementation Prompt

Salin dan berikan prompt berikut kepada **OpenCode** untuk mengimplementasikan aplikasi **Harmoni Sekitar** (`MiftahulJannah-M`) secara menyeluruh dari awal hingga siap deploy ke GitHub Pages.

---

```markdown
Kamu adalah Senior Fullstack Frontend Engineer, UI/UX Engineer, dan QA Engineer. Tugasmu adalah membangun aplikasi web pembelajaran interaktif PWA **Harmoni Sekitar (IPAS Kelas IV — Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat)** secara lengkap (bukan mockup/prototype) di repository `https://github.com/Althentic-dev/MiftahulJannah-M`.

## 1. LANGKAH WAJIB SEBELUM CODING

1. Periksa kondisi repository dan seluruh file yang ada di root workspace terlebih dahulu.
2. Baca seluruh dokumentasi berikut secara menyeluruh sebelum menulis baris kode pertama:
   - `MODUL_AJAR.md` (sumber kebenaran mutlak untuk seluruh materi, TP, skenario, LKPD 1–3, soal evaluasi, kunci jawaban, rubrik, glosarium, dan daftar pustaka)
   - `CONTEXT.md`
   - `PRD.md`
   - `DESIGN.md`
   - `ARCHITECTURE.md`
   - `SPEC.md`
   - `WORKFLOW.md`
3. Jangan menghilangkan, meringkas sembarangan, atau mengarang isi materi dari `MODUL_AJAR.md`.

## 2. IDENTITAS VISUAL & ATURAN UI/UX (KRITIS)

1. **NO GREEN THEME:** Dilarang keras menggunakan tema hijau sebagai warna utama, hero card, atau aksen dominan. Gunakan palet **Deep Indigo & Warm Terracotta** persis sesuai `DESIGN.md`:
   - Primary: `#312E81` (Deep Indigo) & `#4338CA` (Indigo)
   - Accent: `#EA580C` (Warm Terracotta) & `#FFEDD5` (Soft Apricot)
   - Background: `#FDFBF7` (Warm Alabaster), `#F5EFEA` (Soft Clay), `#FFFFFF` (Card)
   - Semantic tanpa hijau: Positif/Asosiatif `#4F46E5`, Warning `#D97706`, Danger/Disosiatif `#DC2626`, Info `#0284C7`.
2. **Custom Components Only:** Bangun seluruh komponen UI di `src/components/ui/` menggunakan **Radix UI + Tailwind CSS + Lucide React**:
   - Custom Dropdown & Select (`@radix-ui/react-select`, `@radix-ui/react-dropdown-menu`)
   - Custom Modal & Dialog (`@radix-ui/react-dialog`)
   - Custom Drawer (slide-over / mobile bottom sheet)
   - Custom Popover (`@radix-ui/react-popover`)
   - Custom Tooltip (`@radix-ui/react-tooltip`)
   - Custom Buttons, Cards, Navigation (Sidebar Desktop/Tablet + Bottom Nav Mobile dengan safe area), Form Fields, Progress Indicators, Badges, Tabs & Accordion, serta Toast Notifications (`@radix-ui/react-toast`).
   - Dilarang menggunakan `<select>` default, `window.alert()`, `window.confirm()`, atau tooltip native `title`.
3. **Responsivitas & Aksesibilitas:**
   - Wajib responsif untuk Desktop (`>=1024px`), Tablet (`768px–1023px`), dan PWA Mobile (`320px–767px`).
   - Touch target semua elemen interaktif minimal `44px × 44px`.
   - Safe area PWA (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`).
   - Keyboard accessibility penuh dan `:focus-visible` yang jelas.
   - Implementasikan **Loading, Empty, Error, Success, dan Offline states** di seluruh halaman.
   - Pastikan **ZERO horizontal overflow** di semua ukuran layar.

## 3. TECH STACK & ARSITEKTUR LOKAL

1. **Stack:** React, TypeScript (strict), Vite, Tailwind CSS + CSS Variables (`src/styles/tokens.css`), React Router (`HashRouter`), Radix UI, Lucide React, React Hook Form + Zod, Dexie.js, `vite-plugin-pwa` (Workbox), Vitest + React Testing Library, Playwright.
2. **100% Local Database:**
   - Gunakan `IndexedDB` via `Dexie.js` (`HarmoniSekitarDB`) sesuai skema 9 tabel pada `SPEC.md`.
   - `localStorage` hanya untuk preferensi sederhana (`hs_active_profile_id`, `hs_teacher_mode_unlocked`, `hs_ui_prefs`).
   - Tidak boleh ada backend server, Supabase, Firebase, atau cloud auth.
   - Implementasikan **Ekspor & Impor JSON** tervalidasi `Zod` pada halaman Pengaturan.

## 4. FITUR YANG HARUS DIIMPLEMENTASIKAN LENGKAP

1. **Beranda & Profil Lokal:** Ringkasan progres belajar, Pemahaman Bermakna, 2 Pertanyaan Pemantik interaktif, dan manajemen profil siswa/kelompok.
2. **Belajar (Skenario Pertemuan 1 & 2 + Bahan Ajar):** Seluruh sintaks *Discovery Learning* beserta waktu, 5 unit Bahan Ajar Lampiran A, dan Rangkuman.
3. **LKPD 1, LKPD 2, & LKPD 3 (Pengayaan):**
   - LKPD 1: Kegiatan A (5 objek Alam/Buatan), Kegiatan B (tabel observasi, baris 1 contoh modul + 2 baris input), Kegiatan C (2 analisis).
   - LKPD 2: Kegiatan A (4 peristiwa Asosiatif/Disosiatif), Kegiatan B (hubungkan 2 kegiatan dengan dampaknya), Kegiatan C (simulasi musyawarah kelas).
   - LKPD 3: Studio Poster digital dengan kanvas HTML5 interaktif (kuas, palet warna, undo, clear, ekspor PNG), input Slogan Ajakanku, dan self-assessment Rubrik Poster (skor maks 12).
4. **Evaluasi Sumatif:** 10 Soal PG (skor otomatis `benar * 8 = maks 80`) + 2 Soal Uraian (panduan kunci & rincian skor maks 20, total maks 100), serta riwayat percobaan.
5. **Refleksi, Glosarium, & Pustaka:** Refleksi siswa (termasuk pemilih perasaan *Senang / Biasa / Bingung*), pencarian Glosarium 10 istilah, dan Daftar Pustaka.
6. **Mode Guru (`TeacherGuard`):** Kunci Jawaban LKPD & Evaluasi, Rubrik Penilaian Sikap (4 dimensi), Rubrik Kinerja Presentasi/Simulasi (skor maks 12), Refleksi Guru, serta panduan Pengayaan & Remedial.
7. **PWA & Deployment:** `vite-plugin-pwa` + Workbox offline precaching, `manifest.webmanifest` bertema `#312E81` & `#FDFBF7`, Vite `base: '/MiftahulJannah-M/'`, dan workflow `.github/workflows/deploy.yml` untuk GitHub Pages.

## 5. ATURAN GIT & KUALITAS

- Bekerja langsung di root proyek (jangan buat worktree).
- Buat issue terfokus per PR dan tautkan di PR.
- Commit per batch logis (2–5 commit per PR, jangan per file). Gunakan subjek imperatif (misal `feat(lkpd): add interactive lkpd 1 and 2`).
- **Setiap commit wajib diakhiri trailer setelah baris kosong:**
  `Co-authored-by: OpenCode <noreply@opencode.ai>`
- Review kode PR, selesaikan seluruh item review, merge ke `main`, dan buat release tag setiap 5 PR di-merge.
- Dilarang *force push* atau mengabaikan error.

## 6. VERIFIKASI & LAPORAN AKHIR

Sebelum menyatakan selesai, jalankan dan pastikan seluruhnya lulus tanpa error:
1. `npm run lint`
2. `npm run typecheck`
3. `npm run test` (unit & component tests untuk `scoring.ts`, Zod backup schema, UI & alur utama)
4. `npm run build` (pastikan aset PWA dan `dist/` terbentuk bersih dengan base `/MiftahulJannah-M/`)
5. `npm run test:e2e` (Playwright: alur belajar lengkap, persistensi reload, simulasi offline, dan verifikasi zero horizontal overflow di `375px`, `768px`, `1280px`)

Berikan laporan akhir berisi:
- Struktur direktori final
- Ringkasan implementasi fitur & kepatuhan `MODUL_AJAR.md`
- Hasil aktual `lint`, `typecheck`, `test`, `test:e2e`, dan `build`
- Instruksi deployment GitHub Pages.
```
