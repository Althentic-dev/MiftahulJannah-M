# SECURITY

## Versi yang Didukung

| Versi | Didukung |
| :--- | :---: |
| 1.x | ✅ |
| 0.x | ❌ |

## Melaporkan Kerentanan

**Jangan membuka issue publik untuk masalah keamanan.**

Gunakan fitur privat GitHub:

1. Buka tab **Security** pada repository.
2. Pilih **Report a vulnerability** (GitHub Security Advisories).
3. Jelaskan dampak, langkah reproduksi, dan versi/browser yang terdampak.

Bila fitur tersebut tidak tersedia, hubungi pemilik repository melalui profil GitHub [@Althentic-dev](https://github.com/Althentic-dev) tanpa mempublikasikan detail kerentanan.

## Cakupan

Harmoni Sekitar adalah PWA statis tanpa backend, tanpa API eksternal, dan tanpa autentikasi cloud. Seluruh data belajar disimpan di IndexedDB perangkat pengguna. Area yang relevan untuk dilaporkan antara lain:

- Eksekusi skrip tidak sah (XSS) melalui data yang diimpor dari file JSON.
- Kegagalan validasi skema backup yang berujung pada korupsi data.
- Kebocoran data lokal antarprofil atau antarpengguna perangkat.
- Masalah pada Service Worker atau cache yang dapat menyajikan aset yang salah.
- Bypass PIN Mode Guru (catatan: PIN ini adalah pengaman lokal, bukan batas keamanan akun).

## Yang Termasuk dalam Laporan

- Deskripsi singkat kerentanan.
- Dampak yang mungkin terjadi.
- Langkah reproduksi atau proof of concept.
- Browser, sistem operasi, dan versi aplikasi.
- Saran perbaikan bila ada.

## Proses

- Laporan ditinjau dalam 7 hari kerja.
- Perbaikan direncanakan sesuai tingkat keparahan dan akan dirilis melalui patch.
- Kontributor pelaporan yang terverifikasi akan dikreditkan, kecuali meminta anonim.
- Mohon beri waktu perbaikan sebelum mempublikasikan temuan (responsible disclosure).

Terima kasih sudah membantu menjaga keamanan pengguna, terutama peserta didik.
