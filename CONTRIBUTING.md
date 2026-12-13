# CONTRIBUTING

Terima kasih sudah ingin berkontribusi pada **Harmoni Sekitar**, aplikasi pembelajaran IPAS Kelas IV yang berjalan 100% lokal di browser.

## Prasyarat

- Node.js 24 atau lebih baru
- npm 11 atau lebih baru
- Git

## Menyiapkan Lingkungan

```bash
git clone https://github.com/Althentic-dev/MiftahulJannah-M.git
cd MiftahulJannah-M
npm ci
npm run dev
```

Dev server berjalan dengan base path `/MiftahulJannah-M/`.

## Perintah Penting

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run dev` | Menjalankan dev server Vite |
| `npm run lint` | ESLint seluruh proyek |
| `npm run typecheck` | Pemeriksaan TypeScript strict |
| `npm run test` | Unit dan component test (Vitest + RTL) |
| `npm run test:e2e` | E2E Playwright (butuh `npx playwright install chromium`) |
| `npm run build` | Build produksi + PWA |
| `npm run preview` | Pratinjau hasil build |

## Alur Kontribusi

1. Buat atau pilih **issue** yang fokus. Jelaskan masalah dan hasil yang diharapkan.
2. Buat branch dari `main`, misalnya `feat/nama-fitur` atau `fix/nama-bug`.
3. Kerjakan perubahan dalam **batch logis**. Target 2 sampai 5 commit per PR, bukan satu commit per file.
4. Jalankan seluruh pemeriksaan sebelum membuka PR.
5. Buka PR yang menautkan issue (`Closes #12`), jelaskan perubahan yang terlihat pengguna, dan sertakan screenshot untuk perubahan UI.
6. Selesaikan seluruh catatan review, lalu merge ke `main`.

## Konvensi Commit

Gunakan subjek imperatif dengan format Conventional Commits:

```text
feat(lkpd): tambah validasi jawaban kegiatan A
fix(pwa): perbaiki fallback offline saat reload
docs: lengkapi panduan deployment
```

Setiap commit wajib diakhiri trailer berikut setelah satu baris kosong:

```text
Co-authored-by: OpenCode <noreply@opencode.ai>
```

Gunakan handle penulis sebenarnya bila commit dibuat oleh manusia:

```text
Co-authored-by: Nama Kontributor <email@contoh.com>
```

## Standar Kode

- TypeScript **strict**, tanpa `any` yang tidak beralasan.
- Komponen UI kustom berada di `src/components/ui/` dan dibangun dari Radix UI, Tailwind CSS, serta Lucide.
- Jangan memakai widget bawaan browser (`<select>`, `alert()`, `confirm()`, tooltip `title`). Gunakan komponen kustom yang sudah ada.
- Jangan memakai warna hijau sebagai warna utama atau aksen. Palet resmi ada di `src/styles/tokens.css`.
- Semua teks konten bersumber dari `docs/MODUL_AJAR.md`. Jangan mengubah substansi materi tanpa persetujuan.
- Hindari em-dash pada teks yang baru ditulis. Gunakan tanda baca atau kata sambung yang jelas.
- Touch target minimal 44 x 44 px dan jangan menimbulkan horizontal overflow.

## Pengujian

- Logika penskoran wajib memiliki unit test.
- Skema backup wajib memiliki test valid dan tidak valid.
- Perubahan form atau alur utama wajib menambahkan component/E2E test yang relevan.
- Pastikan `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, dan `npm run test:e2e` lulus sebelum PR di-merge.

## Review dan Merge

- Minimal satu review oleh maintainer.
- Jangan force push ke branch yang sudah direview.
- Jangan melewati proteksi branch atau mengabaikan kegagalan CI.
- Setiap 5 PR yang di-merge, maintainer membuat release tag versi proyek.

## Pertanyaan

Lihat [SUPPORT.md](SUPPORT.md) untuk kanal bantuan.
