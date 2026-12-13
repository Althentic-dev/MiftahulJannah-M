import type { ProfilPancasilaDimensi } from '@/data/modul/types';

/** Bagian I: Informasi Umum Modul Ajar (docs/MODUL_AJAR.md). */
export const identitasModul = {
  judul: 'Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat',
  fase: 'Fase B, Kelas IV SD, Semester 1',
  penyusun: 'Miftahul Jannah',
  npm: '248620610104',
  institusi: 'Pendidikan Guru Sekolah Dasar (PGSD)',
  namaSekolah: 'SD',
  tahunAjaran: '2026',
  mataPelajaran: 'IPS (Ilmu Pengetahuan Sosial)',
  faseKelasSemester: 'Fase B / Kelas IV (Empat) / 1 (Ganjil)',
  babTopik: 'Mengenal Lingkungan Sekitar dan Interaksi Sosial di Masyarakat',
  alokasiWaktu: '2 pertemuan x 2 JP (4 x 35 menit = 140 menit)',
  modelModa: 'Discovery Learning; tatap muka (luring)',
  targetPesertaDidik:
    'Peserta didik reguler/tipikal, sekitar 28-32 siswa, dibagi menjadi kelompok beranggotakan 4-5 siswa',
} as const;

export const capaianPembelajaran =
  'Pada akhir Fase B, peserta didik mampu mengidentifikasi komponen lingkungan di sekitarnya (lingkungan alam dan lingkungan buatan), memahami hubungan timbal balik antara manusia dengan lingkungan dan sesamanya, serta mendeskripsikan bentuk interaksi sosial, aturan, dan norma yang berlaku dalam kehidupan bermasyarakat.';

export const kompetensiAwal: string[] = [
  'Peserta didik dapat mengidentifikasi komponen lingkungan alam dan buatan di sekitar rumah dan sekolah.',
  'Peserta didik memahami contoh kegiatan bersama (gotong royong, tolong-menolong) dalam kehidupan sehari-hari.',
  'Peserta didik memiliki kemampuan dasar berkomunikasi dan bekerja sama dalam kelompok kecil.',
];

export const profilPelajarPancasila: ProfilPancasilaDimensi[] = [
  {
    dimensi: 'Beriman dan Berakhlak Mulia',
    wujud:
      'Menjaga kebersihan lingkungan sekitar sebagai wujud rasa syukur kepada Tuhan Yang Maha Esa.',
  },
  {
    dimensi: 'Gotong Royong',
    wujud: 'Bekerja sama dalam diskusi kelompok dan aksi pembersihan lingkungan sekolah.',
  },
  {
    dimensi: 'Bernalar Kritis',
    wujud:
      'Menganalisis jenis-jenis interaksi sosial (asosiatif dan disosiatif) serta dampaknya.',
  },
  {
    dimensi: 'Berkebinekaan Global',
    wujud:
      'Menghargai aturan, norma, dan perbedaan latar belakang tetangga di lingkungan masyarakat.',
  },
];

export const saranaPrasarana = {
  media:
    'Gambar/flashcard jenis interaksi sosial, peta konsep lingkungan sekitar, video aksi gotong royong dan video pertengkaran antarwarga (masing-masing berdurasi maksimal 2 menit).',
  alatBahan:
    'Kertas karton, spidol warna, lem, gunting, Lembar Kerja Peserta Didik (LKPD), lembar observasi, dan lembar soal evaluasi.',
} as const;
