# CONTEXT.md — Konteks & Latar Belakang Aplikasi

**Nama Proyek:** Harmoni Sekitar — Aplikasi Pembelajaran Interaktif IPAS Kelas IV  
**Repository:** `https://github.com/Althentic-dev/MiftahulJannah-M`  
**Sumber Kebenaran Konten:** [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md)  
**Identitas Visual:** Deep Indigo (`#312E81` / `#4338CA`) & Warm Terracotta (`#EA580C`) di atas Warm Alabaster (`#FDFBF7`) — *bebas tema hijau*.

---

## 1. Latar Belakang Aplikasi

Modul ajar cetak/PDF *"Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat"* (Fase B, Kelas IV SD, Semester 1) karya **Miftahul Jannah** (NPM `248620610104`, PGSD) dirancang dengan pendekatan **Discovery Learning** untuk 2 pertemuan (4 × 35 menit = 140 menit). Dalam praktik pembelajaran di kelas maupun belajar mandiri di rumah, modul PDF statis memiliki beberapa keterbatasan:

1. **Aktivitas LKPD masih pasif di atas kertas:** Siswa perlu mengisi tabel pengelompokan lingkungan alam/buatan, mencatat observasi interaksi sekolah, memilih bentuk interaksi asosiatif/disosiatif, menjodohkan dampak kegiatan, hingga membuat poster ajakan gotong royong tanpa umpan balik instan.
2. **Evaluasi & penskoran manual:** Guru dan siswa tidak langsung mendapatkan umpan balik skor otomatis untuk 10 soal pilihan ganda, panduan rubrik untuk 2 soal uraian, maupun rekap pencapaian LKPD.
3. **Keterbatasan akses luring & perangkat beragam:** Sekolah dasar di Indonesia sering menghadapi keterbatasan koneksi internet stabil dan menggunakan kombinasi perangkat (laptop/komputer sekolah, tablet, maupun ponsel orang tua/guru).

Oleh karena itu, modul ini dikonversi menjadi **aplikasi web interaktif berbasis PWA (Progressive Web App)** yang dapat di-deploy secara statis di **GitHub Pages**, bekerja **100% lokal di perangkat pengguna** (`IndexedDB` via `Dexie.js`), dan tetap mempertahankan seluruh materi, skenario pembelajaran, LKPD, rubrik, glosarium, serta evaluasi sumatif dari [MODUL_AJAR.md](file:///D:/Workspace/PersonalApps/.ReactProjects/MiftahulJannah-M/MODUL_AJAR.md).

---

## 2. Tujuan Aplikasi

1. **Digitalisasi Penuh Modul Ajar:** Menyajikan seluruh komponen modul (Bagian I–II dan Lampiran A–F) dalam pengalaman belajar interaktif tanpa mengurangi atau mengubah substansi materi asli.
2. **Mendukung Siklus *Discovery Learning*:** Memfasilitasi 6 sintaks pembelajaran (*Stimulasi, Problem Statement, Data Collection, Data Processing, Verification, Generalization*) untuk Pertemuan 1 dan Pertemuan 2 secara terstruktur.
3. **Interaktivitas LKPD & Pengayaan:** Mengubah LKPD 1, LKPD 2, dan LKPD 3 (Poster Digital) menjadi lembar kerja interaktif dengan validasi, petunjuk, dan penyimpanan lokal otomatis.
4. **Asesmen Mandiri & Pendampingan Guru:** Menyediakan Evaluasi Sumatif (10 Pilihan Ganda dengan koreksi otomatis + 2 Uraian dengan panduan rubrik), Refleksi Siswa & Guru, serta Rubrik Sikap (Profil Pelajar Pancasila) dan Kinerja.
5. **Akses Offline & Tanpa Backend:** Memastikan seluruh data belajar tersimpan aman di browser pengguna dengan fitur ekspor/impor cadangan JSON manual, serta dapat dipasang sebagai aplikasi PWA di perangkat mobile maupun desktop.

---

## 3. Target Pengguna

| Peran Pengguna | Profil & Karakteristik | Kebutuhan Utama dalam Aplikasi |
| :--- | :--- | :--- |
| **Peserta Didik (Siswa Kelas IV SD)** | Usia ~9–10 tahun, fase B, belajar dalam kelas reguler (28–32 siswa, dibagi kelompok 4–5 siswa) maupun mandiri di rumah. | Antarmuka ramah anak, tombol sentuh besar (≥ 44px), teks mudah dibaca, umpan balik visual yang jelas dan memotivasi, serta aktivitas interaktif untuk LKPD & kuis. |
| **Pendidik / Guru SD** | Guru kelas IV yang memfasilitasi pembelajaran tatap muka (luring) dan membimbing kelompok diskusi, simulasi musyawarah, serta penilaian. | Akses cepat ke Skenario Pertemuan 1 & 2, Bahan Ajar (Lampiran A), Kunci Jawaban & Pedoman Penilaian (Lampiran D), Rubrik Sikap & Kinerja, serta Refleksi Guru. |
| **Orang Tua / Wali (Pendamping)** | Mendampingi anak belajar atau mengerjakan tugas pengayaan (LKPD 3) dan remedial di rumah melalui ponsel/tablet. | Akses mudah melalui browser atau PWA offline, tampilan ringkas progres belajar anak, serta kemampuan ekspor/impor data lokal jika berpindah perangkat. |

---

## 4. Konteks Pembelajaran

### 4.1 Identitas Kurikulum

- **Mata Pelajaran:** IPS / Elemen Pemahaman IPAS (Kurikulum Merdeka)
- **Fase / Kelas / Semester:** Fase B / Kelas IV (Empat) / Semester 1 (Ganjil)
- **Capaian Pembelajaran (CP):** Peserta didik mampu mengidentifikasi komponen lingkungan di sekitarnya (lingkungan alam dan lingkungan buatan), memahami hubungan timbal balik antara manusia dengan lingkungan dan sesamanya, serta mendeskripsikan bentuk interaksi sosial, aturan, dan norma yang berlaku dalam kehidupan bermasyarakat.
- **Alokasi Waktu:** 2 pertemuan × 2 JP (4 × 35 menit = 140 menit)
- **Model Pembelajaran:** *Discovery Learning*

### 4.2 Empat Tujuan Pembelajaran (TP)

1. Membedakan **lingkungan alam** dan **lingkungan buatan** di sekitar masyarakat dengan tepat.
2. Menjelaskan pengertian **interaksi sosial** serta mengidentifikasi syarat terjadinya interaksi sosial (**kontak sosial** dan **komunikasi**).
3. Mengelompokkan bentuk interaksi sosial yang mengarah pada persatuan (**asosiatif**) dan perpecahan (**disosiatif**).
4. Menunjukkan sikap **gotong royong** dan mematuhi **norma sosial** (agama, kesopanan, kesusilaan, hukum) di lingkungan masyarakat.

### 4.3 Nilai Profil Pelajar Pancasila yang Diintegrasikan

- **Beriman dan Berakhlak Mulia:** Menjaga kebersihan lingkungan sekitar sebagai wujud rasa syukur kepada Tuhan Yang Maha Esa.
- **Gotong Royong:** Bekerja sama dalam diskusi kelompok dan aksi pembersihan lingkungan sekolah.
- **Bernalar Kritis:** Menganalisis jenis-jenis interaksi sosial (asosiatif dan disosiatif) serta dampaknya.
- **Berkebinekaan Global:** Menghargai aturan, norma, dan perbedaan latar belakang tetangga di lingkungan masyarakat.

---

## 5. Ruang Lingkup (Scope)

### 5.1 Termasuk dalam Ruang Lingkup (*In-Scope*)

- **Modul Eksplorasi & Bahan Ajar (Lampiran A):** Penyajian interaktif 5 topik materi + Rangkuman, Pertanyaan Pemantik, dan Pemahaman Bermakna.
- **Panduan Skenario Pertemuan 1 & 2 (Bagian II.C–D):** Timeline tahapan *Discovery Learning* lengkap dengan alokasi waktu dan mode tampilan untuk guru/siswa.
- **LKPD Interaktif (Lampiran B):**
  - **LKPD 1:** Pengelompokan 5 objek lingkungan (Alam/Buatan), tabel observasi interaksi sekitar sekolah (minimal 3 baris, baris 1 terisi sebagai contoh), dan 2 pertanyaan analisis singkat.
  - **LKPD 2:** Klasifikasi 4 peristiwa (Asosiatif/Disosiatif), pencocokan kegiatan dengan dampak masyarakat, dan studi kasus Simulasi Musyawarah Kelas (2 pertanyaan).
  - **LKPD 3 (Pengayaan):** Studio Poster digital / kanvas sederhana & input slogan *"Aksi Gotong Royong Lingkungan Sekitarku"* lengkap dengan *self-assessment* berdasarkan Rubrik Poster (skor maks 12).
- **Evaluasi Sumatif (Lampiran C & D):** 10 soal pilihan ganda (auto-grade, bobot 8 per soal = maks 80) + 2 soal uraian (panduan kunci & rincian skor maks 20, total maks 100).
- **Mode Guru / Pendamping (terlindungi PIN lokal opsional atau toggle mode):** Akses ke Kunci Jawaban LKPD & Evaluasi, Rubrik Penilaian Sikap (4 dimensi), Rubrik Kinerja Presentasi & Simulasi (skor maks 12), dan Refleksi Guru.
- **Refleksi Peserta Didik & Glosarium (Bagian II.F & Lampiran E–F):** Pencatatan refleksi harian (termasuk pemilih perasaan *Senang / Biasa / Bingung*), kamus glosarium 10 istilah dengan pencarian cepat, dan Daftar Pustaka.
- **Penyimpanan Lokal & PWA:** Persistensi penuh di `IndexedDB` (`Dexie.js`), preferensi UI di `localStorage`, ekspor/impor JSON untuk backup manual, serta dukungan offline penuh via Service Worker.

### 5.2 Di Luar Ruang Lingkup (*Out-of-Scope*)

- **Autentikasi & Akun Cloud:** Tidak ada login berbasis server, OAuth, atau pendaftaran email/password.
- **Database & Sinkronisasi Cloud:** Tidak menggunakan Supabase, Firebase, backend API, atau sinkronisasi otomatis antarperangkat.
- **Fitur Sosial Realtime / Chat Antarsiswa:** Diskusi dan simulasi musyawarah tetap berlangsung secara kolaboratif di kelas atau melalui pengisian LKPD kelompok di satu perangkat.
- **Penilaian Otomatis Berbasis AI untuk Esai:** Soal uraian dinilai menggunakan panduan kunci jawaban & rincian skor resmi dari modul (self-check / penilaian guru), bukan LLM eksternal.
