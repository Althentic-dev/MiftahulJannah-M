# Changelog

Semua perubahan penting pada proyek ini didokumentasikan di sini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [2.1.0] - 2026-12-15

### Added

- Halaman utama (landing) di `/` dengan quick menu fitur, ringkasan bintang dan poin, input nama petualang, identitas modul, dan tujuan pembelajaran.
- Halaman Materi di `/materi`.
- Kuis Tantangan sebagai game keempat. Total bintang menjadi 12 dan sertifikat terbuka pada 8 bintang.

### Changed

- Dashboard Beranda dipindah ke `/beranda`; seluruh tautan navigasi diperbarui.
- Input nama di landing langsung memperbarui nama profil lokal yang aktif.

## [2.0.0] - 2026-12-13

### Added

- Media Digital: hub permainan, Roda Putar Interaksi, Detektif Interaksi, Cocokkan Pasangan, koleksi bintang dan lencana, sertifikat pencapaian yang dapat dicetak, serta toggle suara.
- Progres game per profil pada tabel `gameProgress` (Dexie v3) yang ikut dalam backup JSON.
- CTA pemasangan PWA, estimasi penyimpanan perangkat, permintaan penyimpanan permanen, dan komponen NumberStepper.

### Changed

- LKPD digital dipensiunkan dari aplikasi. Rilis terakhir yang memuat LKPD adalah v1.0.1; titik revert disimpan pada tag `archive/pre-lkpd-removal`.
- Skema backup naik ke versi 2 dan tetap menerima backup versi 1 lama; impor dibatasi maksimal 5 MB.

### Removed

- Halaman, rute, data, dan penskoran LKPD 1, LKPD 2, dan LKPD 3 beserta test terkait.
- Tabel `lkpd1Submissions`, `lkpd2Submissions`, dan `lkpd3Posters` dari database lokal.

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
