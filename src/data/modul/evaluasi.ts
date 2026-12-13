import type { PgKey, SoalPG, SoalUraian } from '@/data/modul/types';

/** Lampiran C & D.1: Soal Evaluasi Sumatif beserta kunci dan rincian skor. */

export const opsiPG: PgKey[] = ['A', 'B', 'C', 'D'];

export const soalPG: SoalPG[] = [
  {
    id: 1,
    pertanyaan: 'Lingkungan yang terbentuk secara alami oleh Tuhan adalah...',
    pilihan: { A: 'Waduk', B: 'Jalan', C: 'Gunung', D: 'Sawah' },
    kunci: 'C',
  },
  {
    id: 2,
    pertanyaan: 'Contoh lingkungan buatan yang digunakan untuk tempat belajar adalah...',
    pilihan: { A: 'Sekolah', B: 'Hutan', C: 'Danau', D: 'Laut' },
    kunci: 'A',
  },
  {
    id: 3,
    pertanyaan: 'Manusia disebut makhluk sosial karena...',
    pilihan: {
      A: 'Mampu hidup sendiri tanpa orang lain',
      B: 'Tidak perlu berkomunikasi',
      C: 'Membutuhkan bantuan orang lain',
      D: 'Suka menyendiri di rumah',
    },
    kunci: 'C',
  },
  {
    id: 4,
    pertanyaan: 'Hubungan timbal balik antara dua orang atau lebih disebut...',
    pilihan: {
      A: 'Kerja individu',
      B: 'Pengamatan alam',
      C: 'Komunikasi searah',
      D: 'Interaksi sosial',
    },
    kunci: 'D',
  },
  {
    id: 5,
    pertanyaan: 'Syarat utama terjadinya interaksi sosial adalah adanya...',
    pilihan: {
      A: 'Tempat tinggal dan uang',
      B: 'Kontak sosial dan komunikasi',
      C: 'Makanan dan minuman',
      D: 'Pakaian dan perhiasan',
    },
    kunci: 'B',
  },
  {
    id: 6,
    pertanyaan: 'Contoh interaksi sosial yang mengarah pada persatuan (asosiatif) adalah...',
    pilihan: {
      A: 'Bertengkar memperebutkan mainan',
      B: 'Mengabaikan tetangga yang sakit',
      C: 'Kerja bakti membersihkan lingkungan',
      D: 'Saling mengejek antarkelas',
    },
    kunci: 'C',
  },
  {
    id: 7,
    pertanyaan: 'Kegiatan musyawarah warga RT bertujuan untuk...',
    pilihan: {
      A: 'Mencapai keputusan bersama',
      B: 'Mencari pemenang perselisihan',
      C: 'Memilih warga yang paling kaya',
      D: 'Menghabiskan waktu luang',
    },
    kunci: 'A',
  },
  {
    id: 8,
    pertanyaan: 'Manfaat dari tradisi gotong royong di desa adalah...',
    pilihan: {
      A: 'Pekerjaan menjadi lebih berat',
      B: 'Membutuhkan waktu lebih lama',
      C: 'Menimbulkan perselisihan warga',
      D: 'Pekerjaan cepat selesai dan warga rukun',
    },
    kunci: 'D',
  },
  {
    id: 9,
    pertanyaan: 'Apabila berpapasan dengan tetangga di jalan, sikap kita sebaiknya...',
    pilihan: {
      A: 'Menyapa dengan ramah',
      B: 'Pura-pura tidak melihat',
      C: 'Lari menjauh',
      D: 'Tertawa terbahak-bahak',
    },
    kunci: 'A',
  },
  {
    id: 10,
    pertanyaan: 'Aturan yang bersumber dari pergaulan masyarakat disebut norma...',
    pilihan: { A: 'Agama', B: 'Kesopanan', C: 'Hukum', D: 'Kesusilaan' },
    kunci: 'B',
  },
];

export const soalUraian: SoalUraian[] = [
  {
    id: 1,
    pertanyaan:
      'Jelaskan perbedaan antara lingkungan alam dan lingkungan buatan beserta masing-masing 2 contohnya!',
    jawabanDiharapkan:
      'Lingkungan alam tercipta secara alami tanpa campur tangan manusia, contoh: gunung, sungai.\nLingkungan buatan dibuat oleh manusia untuk memenuhi kebutuhan, contoh: sekolah, jalan raya.',
    rincianSkor:
      'Pengertian alam 3, pengertian buatan 3, 2 contoh alam 2, 2 contoh buatan 2.\nSkor maks. 10',
    skorMaksimal: 10,
  },
  {
    id: 2,
    pertanyaan:
      'Sebutkan 2 contoh kegiatan interaksi sosial positif yang biasa dilakukan di lingkungan tempat tinggalmu!',
    jawabanDiharapkan:
      'Contoh: gotong royong kerja bakti, musyawarah pemilihan ketua RT, ronda malam, menjenguk tetangga yang sakit. Jawaban lain yang benar dan sesuai diterima.',
    rincianSkor: 'Tiap contoh yang tepat 5.\nSkor maks. 10',
    skorMaksimal: 10,
  },
];

export const evaluasiSumatif = {
  kode: 'Lampiran C',
  judul: 'Soal Evaluasi Sumatif',
  petunjukPG: 'Pilihlah huruf A, B, C, atau D pada jawaban yang paling tepat!',
  petunjukUraian: 'Jawablah pertanyaan uraian di bawah ini dengan singkat dan jelas!',
  identitas: {
    nama: 'Nama',
    hariTanggal: 'Hari/Tanggal',
    noAbsen: 'No. Absen',
    mataPelajaran: 'Mata Pelajaran',
    mataPelajaranNilai: 'IPAS (Bab Interaksi Sosial)',
  },
  pg: soalPG,
  uraian: soalUraian,
  skorPGPerSoal: 8,
  skorPGMaksimal: 80,
  skorUraianMaksimal: 20,
  nilaiMaksimal: 100,
  pedomanPenskoran:
    'Nilai Akhir = skor pilihan ganda (10 soal x 8 = 80) + skor uraian (maks. 20) = maks. 100. Ketuntasan mengacu pada KKTP yang ditetapkan sekolah.',
} as const;
