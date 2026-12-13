# PRD.md — Product Requirements Document

**Nama Aplikasi:** Harmoni Sekitar (IPAS Kelas IV — Mengenal Lingkungan Sekitar & Interaksi Sosial)  
**Repository:** `https://github.com/Althentic-dev/MiftahulJannah-M`  
**Sumber Kebenaran Konten:** [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md)  
**Dokumen Terkait:** [CONTEXT.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/CONTEXT.md)

---

## 1. Ringkasan Produk

**Harmoni Sekitar** adalah aplikasi web pembelajaran interaktif (PWA) untuk mata pelajaran IPAS Kelas IV SD (Fase B, Semester 1) yang mengonversi seluruh modul ajar *"Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat"* menjadi pengalaman belajar digital berbasis *Discovery Learning*. Seluruh data tersimpan 100% lokal di perangkat pengguna (`IndexedDB` melalui `Dexie.js`), tanpa memerlukan server backend atau login cloud, dan dapat diakses secara offline melalui GitHub Pages.

---

## 2. Daftar Fitur Utama

| Kode | Nama Fitur | Sumber Modul | Deskripsi Singkat |
| :--- | :--- | :--- | :--- |
| **F1** | **Beranda & Peta Progres Belajar** | Bagian I & II.A–B | Kartu ringkasan progres (Pertemuan 1, Pertemuan 2, LKPD, Evaluasi), Pemahaman Bermakna, 2 Pertanyaan Pemantik interaktif, dan profil siswa/kelompok aktif. |
| **F2** | **Alur *Discovery Learning* (Pertemuan 1 & 2)** | Bagian II.C–D | Panduan bertahap 6 sintaks *Discovery Learning* untuk Pertemuan 1 (70 menit) & Pertemuan 2 (70 menit) beserta timer/estimasi waktu dan checklist penyelesaian tahapan. |
| **F3** | **Bahan Ajar Interaktif** | Lampiran A | 5 unit materi terstruktur (Lingkungan Alam vs Buatan, Syarat Interaksi Sosial, Asosiatif vs Disosiatif, Gotong Royong & Musyawarah, 4 Norma Masyarakat) + Rangkuman & contoh visual interaktif. |
| **F4** | **LKPD 1 Digital (Observasi Lingkungan & Interaksi)** | Lampiran B (LKPD 1) | Identitas kelompok (Nama kelompok, Kelas/Tanggal, 4 anggota), Kegiatan A (centang 5 objek Alam/Buatan), Kegiatan B (tabel observasi interaksi sekolah), Kegiatan C (2 analisis singkat), skor otomatis & simpan lokal. |
| **F5** | **LKPD 2 Digital (Bentuk Interaksi & Musyawarah)** | Lampiran B (LKPD 2) | Identitas kelompok, Kegiatan A (pilih Asosiatif/Disosiatif untuk 4 peristiwa), Kegiatan B (hubungkan 2 kegiatan dengan dampaknya), Kegiatan C (studi kasus simulasi musyawarah kelas), skor otomatis & simpan lokal. |
| **F6** | **LKPD 3 Pengayaan (Studio Poster Gotong Royong)** | Lampiran B (LKPD 3) | Kanvas/studio poster digital interaktif bertema *"Aksi Gotong Royong Lingkungan Sekitarku"* (alat gambar sederhana/stiker/warna, input Slogan Ajakanku, ekspor PNG lokal, dan *self-check* Rubrik Poster skor maks 12). |
| **F7** | **Evaluasi Sumatif (10 PG + 2 Uraian)** | Lampiran C & D.1 | Input identitas siswa (Nama, Hari/Tanggal, No. Absen), 10 soal pilihan ganda (bobot 8/soal = 80), 2 soal uraian (rincian skor maks 20, total maks 100), koreksi PG otomatis, panduan kunci uraian, dan riwayat percobaan. |
| **F8** | **Refleksi Peserta Didik & Guru** | Bagian II.F | Form refleksi siswa (termasuk pemilih perasaan: *Senang / Biasa / Bingung*) dan catatan refleksi guru (4 pertanyaan reflektif). |
| **F9** | **Mode Guru & Asesmen Lengkap** | Bagian II.E & Lampiran D | Akses terproteksi PIN lokal (opsional, default dapat dibuka/diatur guru) berisi Kunci Jawaban LKPD & Evaluasi, Rubrik Sikap Profil Pelajar Pancasila (4 dimensi), Rubrik Kinerja Presentasi & Simulasi (skor maks 12), serta panduan Remedial & Pengayaan. |
| **F10** | **Glosarium & Daftar Pustaka** | Lampiran E & F | Kamus interaktif 10 istilah IPAS dengan pencarian & filter cepat, serta Daftar Pustaka lengkap (3 referensi). |
| **F11** | **Manajemen Data Lokal & Backup JSON** | Kebijakan Arsitektur | Ekspor seluruh data progres (`IndexedDB`) ke file `.json`, impor/pulihkan dari `.json`, dan reset data perangkat dengan dialog konfirmasi ganda. |
| **F12** | **PWA & Offline Mode** | Persyaratan Deployment | Instalasi aplikasi ke home screen (Desktop/Mobile), Service Worker Workbox, indikator status online/offline, dan sinkronisasi aset statis lokal. |

---

## 3. User Stories

### A. Peserta Didik (Siswa Kelas IV SD)
- **US-01:** Sebagai siswa, saya ingin melihat ringkasan materi Lingkungan Alam & Buatan dengan contoh yang jelas agar saya bisa membedakan keduanya saat mengerjakan LKPD 1.
- **US-02:** Sebagai anggota kelompok, saya ingin mengisi nama kelompok dan anggota lalu mengerjakan LKPD 1 dan LKPD 2 langsung di layar dengan tombol yang besar dan mudah disentuh.
- **US-03:** Sebagai siswa yang sudah tuntas, saya ingin membuat poster digital dengan warna dan slogan ajakan gotong royong di LKPD 3 serta menyimpannya ke perangkat.
- **US-04:** Sebagai siswa, saya ingin mengerjakan Evaluasi Sumatif (10 PG dan 2 Uraian) dan langsung mengetahui skor pilihan ganda serta pembahasan kunci jawabannya setelah selesai.
- **US-05:** Sebagai siswa, saya ingin mengisi refleksi harian dengan memilih perasaan saya (*Senang*, *Biasa*, atau *Bingung*) dan mencari arti kata sulit di Glosarium.

### B. Pendidik / Guru
- **US-06:** Sebagai guru, saya ingin membuka panduan Skenario Pertemuan 1 dan Pertemuan 2 beserta estimasi waktu tiap sintaks *Discovery Learning* agar pembelajaran di kelas berjalan tepat waktu.
- **US-07:** Sebagai guru, saya ingin mengaktifkan **Mode Guru** untuk menilai Sikap (4 dimensi Profil Pelajar Pancasila) dan Kinerja Presentasi/Simulasi (skor maks 12) siswa/kelompok secara langsung.
- **US-08:** Sebagai guru, saya ingin melihat kunci jawaban LKPD 1, LKPD 2, dan Evaluasi Sumatif serta panduan Remedial/Pengayaan untuk mendampingi siswa yang membutuhkan.

### C. Orang Tua / Pendamping & Pengelolaan Data
- **US-09:** Sebagai orang tua/guru, saya ingin mengekspor progres belajar anak ke file JSON dan mengimpornya di perangkat lain tanpa perlu membuat akun online.
- **US-10:** Sebagai pengguna di area dengan sinyal lemah, saya ingin aplikasi tetap terbuka dan seluruh fitur belajar tetap berfungsi secara offline.

---

## 4. Functional Requirements (FR)

- **FR-01 (Profil Sesi Lokal):** Aplikasi harus memungkinkan pengguna membuat/memilih profil siswa atau kelompok (Nama, Kelas IV, No. Absen/Anggota kelompok) yang tersimpan di `IndexedDB`.
- **FR-02 (Navigasi Materi & Pertemuan):** Aplikasi harus menyediakan navigasi jelas antar-bagian: *Beranda*, *Belajar (Bahan Ajar & Pertemuan)*, *LKPD (1, 2, 3)*, *Evaluasi*, *Refleksi & Glosarium*, serta *Mode Guru*.
- **FR-03 (Pertanyaan Pemantik Interaktif):** Di Beranda/Pertemuan, pengguna dapat mencatat jawaban awal untuk Pertanyaan Pemantik 1 dan Pertanyaan Pemantik 2.
- **FR-04 (LKPD 1 Validasi & Kalkulasi):**
  - Kegiatan A wajib memilih `Alam` atau `Buatan` untuk ke-5 objek; skor dihitung otomatis (`benar / 5 * 100` atau gabungan LKPD 1).
  - Kegiatan B menampilkan baris 1 terisi (*Penjual kantin dan siswa — Siswa membeli makanan dan membayar — Ya*) sebagai contoh, dan minimal 2 baris tambahan yang dapat diisi bebas beserta pilihan `Ya / Tidak`.
  - Kegiatan C menyediakan 2 kolom jawaban teks dengan validasi tidak kosong saat submit.
- **FR-05 (LKPD 2 Validasi & Kalkulasi):**
  - Kegiatan A menyediakan pilihan `Asosiatif` atau `Disosiatif` untuk 4 peristiwa.
  - Kegiatan B menyediakan mekanisme pencocokan interaktif (klik-pasangkan / custom select) antara 2 kegiatan dan 2 dampak masyarakat.
  - Kegiatan C menampilkan studi kasus *Musyawarah Kelas* dan 2 kolom jawaban teks.
- **FR-06 (LKPD 3 Studio Poster):** Menyediakan kanvas gambar interaktif (kuas, warna non-hijau & palet lengkap, bentuk/stiker ikon, hapus/undo) + input teks *Slogan Ajakanku*, menyimpan hasil sebagai data URL/blob di `IndexedDB`, mengunduh gambar PNG, dan menghitung nilai rubrik (`skorPerolehan / 12 * 100`).
- **FR-07 (Evaluasi Sumatif):**
  - Menampilkan 10 soal PG satu per satu atau daftar bernomor dengan indikator progres, serta 2 soal uraian.
  - Setelah dikumpulkan, menghitung skor PG (`jumlahBenar * 8`, maks 80), menampilkan panduan kunci & rincian skor uraian (maks 20) untuk penilaian mandiri/guru, sehingga Nilai Akhir = `skorPG + skorUraian` (maks 100).
  - Menyimpan riwayat setiap percobaan evaluasi ke `IndexedDB`.
- **FR-08 (Rubrik Guru):** Menyediakan form input penilaian Sikap (4 dimensi, skala 1–4) dan Kinerja Presentasi/Simulasi (3 kriteria, skala 1–4, `Nilai = skorPerolehan / 12 * 100`) per siswa/kelompok.
- **FR-09 (Glosarium):** Menampilkan seluruh 10 istilah dari Lampiran E dengan fitur pencarian real-time (case-insensitive).
- **FR-10 (Backup & Restore):** Menyediakan ekspor seluruh tabel `IndexedDB` ke file `.json` berstempel waktu dan impor `.json` dengan validasi skema menggunakan `Zod`.
- **FR-11 (Mode Guru Guard):** Menyediakan PIN lokal opsional (default: dapat diatur pertama kali atau kode sederhana yang dapat di-reset lokal) agar siswa tidak langsung melihat kunci jawaban saat mengerjakan evaluasi.
- **FR-12 (Custom UI Components):** Seluruh komponen interaktif (dropdown, modal, drawer, popover, tooltip, tab, accordion, toast, form field, progress bar, badge) wajib menggunakan komponen kustom berbasis Radix UI + Tailwind CSS + Lucide icons (tanpa widget bawaan browser).

---

## 5. Non-Functional Requirements (NFR)

- **NFR-01 (Arsitektur 100% Lokal):** Tidak ada panggilan API eksternal, tidak ada backend, tidak ada cloud database/auth. Seluruh data persisten di `IndexedDB` (`Dexie.js`), preferensi UI di `localStorage`.
- **NFR-02 (Offline-First PWA):** Aplikasi harus lolos kriteria PWA dasar (Web App Manifest, Service Worker Workbox, precache aset statis, fallback offline) dan tetap berfungsi 100% tanpa internet setelah kunjungan pertama.
- **NFR-03 (Responsivitas & Layout):** Mendukung Desktop (`≥ 1024px`), Tablet (`768px–1023px`), dan PWA Mobile (`320px–767px`) tanpa *horizontal overflow* (`overflow-x` tidak terpotong/melebar).
- **NFR-04 (Aksesibilitas & Touch Target):** Semua elemen interaktif memiliki ukuran sentuh minimal `44px × 44px`, mendukung navigasi keyboard (`Tab`, `Enter`, `Escape`), memiliki `:focus-visible` yang jelas, dan kontras warna memenuhi standar WCAG 2.1 AA.
- **NFR-05 (Identitas Visual Non-Hijau):** Menggunakan palet **Deep Indigo (`#312E81` / `#4338CA`)** dan **Warm Terracotta (`#EA580C`)** di atas **Warm Alabaster (`#FDFBF7`)**. Dilarang menggunakan tema hijau sebagai warna utama atau aksen dominan.
- **NFR-06 (State Handling):** Setiap halaman/komponen data wajib menangani *loading state*, *empty state*, *error state*, *success state*, dan *offline banner state* secara konsisten.
- **NFR-07 (Performa):** First Contentful Paint cepat pada build statis Vite, bundle teroptimasi (code-splitting per rute), dan aset ikon menggunakan `lucide-react` (tree-shakeable).
- **NFR-08 (Kualitas Kode & Pengujian):** TypeScript strict mode, validasi skema dengan `Zod` + `React Hook Form`, unit/component test dengan `Vitest` + `React Testing Library`, serta E2E test dengan `Playwright`.

---

## 6. Acceptance Criteria (Kriteria Penerimaan)

1. **AC-01:** Seluruh materi, 4 TP, 2 skenario pertemuan, 3 LKPD, 10 soal PG, 2 soal uraian, kunci jawaban, 3 rubrik, 10 glosarium, dan 3 daftar pustaka dari [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md) tampil lengkap dan akurat di aplikasi.
2. **AC-02:** Siswa dapat menyelesaikan LKPD 1, LKPD 2, dan LKPD 3 (termasuk menggambar poster & menulis slogan) serta melihat status "Tersimpan" setelah me-refresh halaman (termasuk saat mode offline).
3. **AC-03:** Siswa dapat mengerjakan Evaluasi Sumatif 10 PG + 2 Uraian, mendapatkan skor PG otomatis (`0–80`) dan total skor hingga `100` setelah skor uraian diisi/diverifikasi, serta melihat riwayat nilai.
4. **AC-04:** Mode Guru menampilkan Kunci Jawaban, Rubrik Sikap, dan Rubrik Kinerja, serta tidak membocorkan kunci jawaban di halaman pengerjaan siswa.
5. **AC-05:** Ekspor JSON menghasilkan file cadangan valid; impor JSON dari file tersebut memulihkan seluruh data LKPD, evaluasi, dan refleksi ke `IndexedDB`.
6. **AC-06:** Tidak ditemukan penggunaan warna tema hijau pada palet utama/komponen inti; seluruh komponen UI (select, dialog, drawer, tabs, toast, tooltip) merupakan komponen kustom yang memenuhi `44px` touch target dan bebas *horizontal overflow* di viewport `375px`, `768px`, dan `1280px`.
7. **AC-07:** Build produksi (`vite build`) berhasil dengan `base` path sesuai repository `MiftahulJannah-M`, dan seluruh test (`vitest` & `playwright`) serta `lint`/`typecheck` lulus tanpa error.
