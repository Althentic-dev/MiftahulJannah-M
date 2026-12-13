import type { SkenarioStep } from '@/data/modul/types';

/** Bagian II: Tujuan Pembelajaran (TP). */
export const tujuanPembelajaran: string[] = [
  'Peserta didik dapat membedakan lingkungan alam dan lingkungan buatan di sekitar masyarakat dengan tepat.',
  'Peserta didik dapat menjelaskan pengertian interaksi sosial serta mengidentifikasi syarat terjadinya interaksi sosial (kontak sosial dan komunikasi).',
  'Peserta didik dapat mengelompokkan bentuk interaksi sosial yang mengarah pada persatuan (asosiatif) dan perpecahan (disosiatif).',
  'Peserta didik mampu menunjukkan sikap gotong royong dan mematuhi norma sosial di lingkungan masyarakat.',
];

export const pemahamanBermakna =
  'Manusia adalah makhluk sosial yang tidak dapat hidup sendiri. Untuk memenuhi kebutuhannya, manusia harus berinteraksi dengan lingkungan fisik dan masyarakat sekitar secara harmonis melalui gotong royong dan saling menghormati.';

export const pertanyaanPemantik: [string, string] = [
  'Apa yang kamu lihat ketika berjalan dari rumah ke sekolah? Siapa saja orang yang kamu sapa?',
  'Apa yang akan terjadi jika di desa kita tidak ada kegiatan kerja bakti atau gotong royong?',
];

/** Judul sub-bab skenario dari MODUL_AJAR.md Bagian II.C–D. */
export const judulPertemuan = {
  1: 'Mengenal Lingkungan dan Interaksi Sosial',
  2: 'Bentuk Interaksi dan Gotong Royong',
} as const;


/**
 * Skenario Pertemuan 1 (2 JP = 70 menit).
 * Total 13 tahapan = 70 menit, persis seperti tabel modul.
 */
export const skenarioPertemuan1: SkenarioStep[] = [
  {
    id: 'p1-pendahuluan-1',
    pertemuan: 1,
    tahapan: 'Pendahuluan',
    deskripsi: 'Guru membuka pembelajaran dengan salam, doa, dan presensi.',
    waktuMenit: 3,
  },
  {
    id: 'p1-pendahuluan-2',
    pertemuan: 1,
    tahapan: 'Pendahuluan',
    deskripsi:
      'Asesmen diagnostik: tanya jawab lisan tentang lingkungan sekitar peserta didik, disertai apersepsi dengan menayangkan gambar lingkungan fisik desa/kota dan pasar.',
    waktuMenit: 4,
  },
  {
    id: 'p1-pendahuluan-3',
    pertemuan: 1,
    tahapan: 'Pendahuluan',
    deskripsi: 'Guru menyampaikan tujuan pembelajaran dan membagi kelompok.',
    waktuMenit: 3,
  },
  {
    id: 'p1-inti-stimulasi',
    pertemuan: 1,
    tahapan: 'Inti - Stimulasi',
    deskripsi:
      'Peserta didik mengamati gambar lingkungan alam/buatan dan denah pemukiman, lalu menjawab Pertanyaan Pemantik 1.',
    waktuMenit: 5,
  },
  {
    id: 'p1-inti-problem-statement',
    pertemuan: 1,
    tahapan: 'Inti - Problem Statement',
    deskripsi:
      'Guru mengajukan masalah: "Bagaimana cara masyarakat saling memenuhi kebutuhan hidupnya di lingkungan tersebut?"',
    waktuMenit: 3,
  },
  {
    id: 'p1-inti-data-collection-1',
    pertemuan: 1,
    tahapan: 'Inti - Data Collection',
    deskripsi:
      'Guru menjelaskan singkat dua komponen lingkungan (alam dan buatan) serta syarat interaksi sosial, yaitu kontak sosial dan komunikasi, dengan bantuan peta konsep.',
    waktuMenit: 5,
  },
  {
    id: 'p1-inti-data-collection-2',
    pertemuan: 1,
    tahapan: 'Inti - Data Collection',
    deskripsi:
      'Peserta didik mengobservasi area sekolah dan mencatat interaksi yang terjadi, misalnya penjual kantin dan pembeli, atau guru dan murid.',
    waktuMenit: 12,
  },
  {
    id: 'p1-inti-data-processing',
    pertemuan: 1,
    tahapan: 'Inti - Data Processing',
    deskripsi: 'Kelompok mendiskusikan hasil catatan dan mengerjakan LKPD 1 (Kegiatan A, B, dan C).',
    waktuMenit: 12,
  },
  {
    id: 'p1-inti-verification',
    pertemuan: 1,
    tahapan: 'Inti - Verification',
    deskripsi:
      'Perwakilan kelompok mempresentasikan hasil jelajah lingkungan, kelompok lain menanggapi, dan guru menilai dengan rubrik presentasi.',
    waktuMenit: 10,
  },
  {
    id: 'p1-inti-generalization',
    pertemuan: 1,
    tahapan: 'Inti - Generalization',
    deskripsi:
      'Guru bersama peserta didik menyimpulkan bahwa manusia membutuhkan lingkungan dan interaksi sosial.',
    waktuMenit: 3,
  },
  {
    id: 'p1-penutup-1',
    pertemuan: 1,
    tahapan: 'Penutup',
    deskripsi:
      'Guru dan peserta didik merefleksikan pembelajaran (lembar refleksi peserta didik).',
    waktuMenit: 4,
  },
  {
    id: 'p1-penutup-2',
    pertemuan: 1,
    tahapan: 'Penutup',
    deskripsi:
      'Penugasan: mencari satu contoh gotong royong di rumah atau lingkungan tempat tinggal.',
    waktuMenit: 3,
  },
  {
    id: 'p1-penutup-3',
    pertemuan: 1,
    tahapan: 'Penutup',
    deskripsi: 'Doa dan salam penutup.',
    waktuMenit: 3,
  },
];

/**
 * Skenario Pertemuan 2 (2 JP = 70 menit).
 * Catatan: pada tabel modul, baris "Inti - Generalization & Penutup" memuat dua
 * kegiatan dengan waktu berbeda (3 menit + 20 menit). Baris tersebut dipecah
 * menjadi dua langkah agar total waktu tetap 70 menit dan tidak ada isi hilang.
 */
export const skenarioPertemuan2: SkenarioStep[] = [
  {
    id: 'p2-pendahuluan-1',
    pertemuan: 2,
    tahapan: 'Pendahuluan',
    deskripsi: 'Salam, doa, dan pengecekan kesiapan belajar serta kerapian kelas.',
    waktuMenit: 2,
  },
  {
    id: 'p2-pendahuluan-2',
    pertemuan: 2,
    tahapan: 'Pendahuluan',
    deskripsi: 'Review materi Pertemuan 1 dan tanya jawab tugas rumah tentang gotong royong.',
    waktuMenit: 4,
  },
  {
    id: 'p2-pendahuluan-3',
    pertemuan: 2,
    tahapan: 'Pendahuluan',
    deskripsi:
      'Guru menginformasikan kegiatan hari ini: diskusi LKPD 2, simulasi musyawarah, dan tes evaluasi.',
    waktuMenit: 2,
  },
  {
    id: 'p2-inti-stimulasi',
    pertemuan: 2,
    tahapan: 'Inti - Stimulasi',
    deskripsi:
      'Guru memutarkan dua video singkat: (a) kerja bakti desa dan (b) pertengkaran antarwarga.',
    waktuMenit: 4,
  },
  {
    id: 'p2-inti-problem-statement',
    pertemuan: 2,
    tahapan: 'Inti - Problem Statement',
    deskripsi:
      'Guru bertanya: "Manakah interaksi yang membangun masyarakat? Mengapa kita harus bekerja sama?"',
    waktuMenit: 2,
  },
  {
    id: 'p2-inti-data-collection',
    pertemuan: 2,
    tahapan: 'Inti - Data Collection',
    deskripsi:
      'Peserta didik membaca Bahan Ajar tentang interaksi asosiatif dan disosiatif, serta norma di masyarakat (Lampiran A).',
    waktuMenit: 6,
  },
  {
    id: 'p2-inti-data-processing',
    pertemuan: 2,
    tahapan: 'Inti - Data Processing',
    deskripsi:
      'Kelompok berdiskusi dan mengisi LKPD 2 (Kegiatan A dan B) dengan menganalisis kartu gambar interaksi sosial.',
    waktuMenit: 10,
  },
  {
    id: 'p2-inti-verification',
    pertemuan: 2,
    tahapan: 'Inti - Verification',
    deskripsi:
      'Tiga kelompok perwakilan mensimulasikan "Musyawarah Pemilihan Ketua RT" (LKPD 2 Kegiatan C) di depan kelas, sementara kelompok lain mengamati dan menilai.',
    waktuMenit: 12,
  },
  {
    id: 'p2-inti-generalization',
    pertemuan: 2,
    tahapan: 'Inti - Generalization & Penutup',
    deskripsi:
      'Guru mengonfirmasi bahwa interaksi positif (musyawarah dan gotong royong) menciptakan ketenteraman.',
    waktuMenit: 3,
  },
  {
    id: 'p2-inti-evaluasi',
    pertemuan: 2,
    tahapan: 'Inti - Generalization & Penutup',
    deskripsi:
      'Peserta didik mengerjakan Tes Evaluasi Sumatif (10 soal pilihan ganda dan 2 uraian) secara mandiri.',
    waktuMenit: 20,
  },
  {
    id: 'p2-penutup-1',
    pertemuan: 2,
    tahapan: 'Penutup',
    deskripsi: 'Guru memberikan umpan balik dan peserta didik mengisi lembar refleksi.',
    waktuMenit: 3,
  },
  {
    id: 'p2-penutup-2',
    pertemuan: 2,
    tahapan: 'Penutup',
    deskripsi: 'Doa dan salam penutup.',
    waktuMenit: 2,
  },
];

export const skenario = {
  1: skenarioPertemuan1,
  2: skenarioPertemuan2,
} as const;

/** Bagian II.E: Rencana Asesmen dan Tindak Lanjut. */
export const rencanaAsesmen = {
  diagnostik:
    'Tanya jawab lisan tentang pemahaman lingkungan sekitar dan kebiasaan bersosialisasi (awal Pertemuan 1).',
  formatif:
    'Observasi keaktifan diskusi (rubrik sikap), penilaian presentasi dan simulasi (rubrik kinerja), serta hasil LKPD 1 dan LKPD 2 (kunci pada Lampiran D).',
  sumatif:
    'Tes tertulis akhir materi (10 soal pilihan ganda dan 2 uraian) pada Lampiran C.',
  pengayaan:
    'Peserta didik yang telah mencapai TP membuat kliping atau poster "Aksi Gotong Royong di Desaku" (LKPD 3).',
  remedial:
    'Bimbingan khusus dalam kelompok kecil mengenai perbedaan lingkungan alam dan buatan, serta bentuk interaksi sosial asosiatif dan disosiatif, menggunakan kartu gambar, lalu diberi soal ulang yang setara.',
} as const;

/** Bagian II.F: Refleksi Peserta Didik dan Guru. */
export const refleksiSiswaPertanyaan: string[] = [
  'Apa hal menarik yang kamu pelajari hari ini?',
  'Apakah kamu sudah tahu perbedaan lingkungan alam dan buatan?',
  'Bagaimana perasaanmu saat bekerja sama dengan teman? (Senang / Biasa / Bingung)',
];

export const refleksiGuruPertanyaan: string[] = [
  'Apakah seluruh indikator tujuan pembelajaran dapat tercapai?',
  'Apakah metode Discovery Learning efektif dalam mengaktifkan siswa?',
  'Kendala apa yang dihadapi siswa dalam simulasi interaksi sosial?',
  'Bagaimana pengelolaan waktu pada kedua pertemuan?',
];
