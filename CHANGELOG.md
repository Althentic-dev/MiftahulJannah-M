# Changelog

Semua perubahan penting pada proyek ini didokumentasikan di sini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [1.0.0] - 2026-12-13

Rilis stabil pertama.

### Added

- Dokumen tata kelola proyek: CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, SUPPORT, CODEOWNERS, LICENSE, dan CHANGELOG.
- `.gitattributes` untuk konsistensi line ending lintas sistem operasi.
- Deskripsi dan topics repository GitHub.

### Changed

- Seluruh komponen bawaan browser yang tampil di UI diganti dengan tampilan kustom: scrollbar WebKit/Firefox, pemilih file backup, spinner input number, tombol reveal password, dan resize grip textarea.
- Seluruh em-dash (U+2014) di file teks project diganti dengan tanda baca atau kata sambung yang sesuai.
- Versi proyek dinaikkan ke 1.0.0.

## [0.2.0] - 2026-12-13

### Added

- LKPD 3 Studio Poster: kanvas HTML5, kuas, palet warna, undo, clear, ekspor PNG, slogan, dan rubrik mandiri.
- Evaluasi Sumatif 10 PG + 2 uraian, skor otomatis, panduan uraian, dan riwayat percobaan.
- Refleksi siswa (Senang/Biasa/Bingung), Glosarium 10 istilah, dan Daftar Pustaka.
- Mode Guru dengan PIN lokal: kunci jawaban, rubrik sikap 4 dimensi, rubrik kinerja, refleksi guru, serta pengayaan/remedial.
- Halaman Pengaturan: ekspor/impor JSON tervalidasi Zod, reset data dua tahap, dan info PWA.
- E2E Playwright: alur belajar lengkap, persistensi reload, simulasi offline, dan zero horizontal overflow pada 375/768/1280.

## [0.1.0] - 2026-12-13

### Added

- Fondasi PWA React + TypeScript strict + Vite + Tailwind CSS dengan design system Deep Indigo & Warm Terracotta.
- Seluruh konten MODUL_AJAR.md ditranskripsi ke modul data bertipe.
- IndexedDB (Dexie, 9 tabel), backup JSON tervalidasi Zod, profil siswa/kelompok, dan Beranda dengan Pertanyaan Pemantik.
- Halaman Belajar: skenario Discovery Learning Pertemuan 1 dan 2, checklist, timer, serta 5 unit bahan ajar.
- LKPD 1 dan LKPD 2 interaktif dengan skor otomatis dan penyimpanan lokal.
