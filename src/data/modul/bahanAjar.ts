import type { BahanAjarUnit } from '@/data/modul/types';

/**
 * Lampiran A: Bahan Ajar untuk Guru dan Peserta Didik.
 * Teks ditranskripsi 1:1 dari MODUL_AJAR.md; `\n` merepresentasikan <br> pada tabel
 * dan `**teks**` menandai teks tebal dari modul asli.
 */
export const bahanAjar: BahanAjarUnit[] = [
  {
    id: 'lingkungan-sekitar',
    nomor: 1,
    judul: 'Mengenal Lingkungan Sekitar Kita',
    blocks: [
      {
        type: 'paragraph',
        text: 'Lingkungan adalah segala sesuatu yang ada di sekitar manusia dan memengaruhi kehidupan kita. Lingkungan sekitar dibagi menjadi dua komponen utama:',
      },
      {
        type: 'table',
        headers: ['Lingkungan Alam', 'Lingkungan Buatan'],
        rows: [
          [
            'Lingkungan yang tercipta secara alami oleh Tuhan tanpa campur tangan manusia.\n**Contoh:** gunung, sungai, hutan alami, laut, dan danau.',
            'Lingkungan yang sengaja dibuat oleh manusia untuk memenuhi kebutuhan hidupnya.\n**Contoh:** rumah, jalan raya, jembatan, pasar, dan sekolah.',
          ],
        ],
      },
    ],
  },
  {
    id: 'interaksi-sosial',
    nomor: 2,
    judul: 'Interaksi Sosial di Masyarakat',
    blocks: [
      {
        type: 'paragraph',
        text: 'Interaksi sosial adalah hubungan timbal balik antara individu dengan individu, individu dengan kelompok, atau kelompok dengan kelompok. Manusia membutuhkan interaksi sosial karena manusia adalah makhluk sosial.',
      },
      {
        type: 'table',
        headers: ['Syarat Interaksi', 'Penjelasan dan Contoh'],
        rows: [
          [
            '**1. Kontak Sosial**',
            'Hubungan antara satu pihak dengan pihak lain secara langsung (tatap muka, berjabat tangan) maupun tidak langsung (melalui telepon, surat, atau media sosial).',
          ],
          [
            '**2. Komunikasi**',
            'Proses penyampaian pesan, gagasan, atau perasaan dari seseorang kepada orang lain sehingga terjadi pemahaman bersama.',
          ],
        ],
      },
    ],
  },
  {
    id: 'bentuk-interaksi',
    nomor: 3,
    judul: 'Bentuk-Bentuk Interaksi Sosial',
    blocks: [
      {
        type: 'table',
        headers: ['Bentuk Interaksi', 'Ciri-Ciri', 'Contoh di Masyarakat'],
        rows: [
          [
            '**Asosiatif**\n*(mengarah pada persatuan)*',
            'Kerja sama atau gotong royong; musyawarah mufakat; tolong-menolong antarwarga',
            'Kerja bakti membersihkan selokan desa; rapat RT menentukan jadwal ronda malam; menjenguk tetangga yang sedang sakit',
          ],
          [
            '**Disosiatif**\n*(mengarah pada perpecahan)*',
            'Persaingan tidak sehat; pertentangan atau konflik; pembentukan kubu atau permusuhan',
            'Pertengkaran antarwarga karena sampah; saling mengejek antarkelompok bermain; mengabaikan aturan di lingkungan RT',
          ],
        ],
      },
    ],
  },
  {
    id: 'nilai-interaksi',
    nomor: 4,
    judul: 'Nilai-Nilai Penting Interaksi Sosial di Masyarakat',
    blocks: [
      {
        type: 'list',
        items: [
          '**Gotong Royong:** Tradisi bekerja sama tanpa mengharapkan imbalan untuk kepentingan bersama, seperti membangun fasilitas umum atau membersihkan tempat ibadah.',
          '**Musyawarah:** Pembahasan bersama dengan maksud mencapai keputusan bersama (mufakat) untuk menyelesaikan masalah di lingkungan tempat tinggal.',
        ],
      },
    ],
  },
  {
    id: 'norma-masyarakat',
    nomor: 5,
    judul: 'Aturan dan Norma di Lingkungan Masyarakat',
    blocks: [
      {
        type: 'paragraph',
        text: 'Agar interaksi sosial berjalan tertib dan damai, masyarakat memiliki norma atau aturan yang harus dipatuhi bersama:',
      },
      {
        type: 'table',
        headers: ['Jenis Norma', 'Penjelasan', 'Contoh Penerapan'],
        rows: [
          [
            '**Norma Agama**',
            'Aturan yang bersumber dari ajaran agama dan keyakinan kepada Tuhan.',
            'Saling menghormati ibadah tetangga, bersikap jujur, dan tidak berbohong.',
          ],
          [
            '**Norma Kesopanan**',
            'Aturan yang bersumber dari pergaulan dan kebiasaan masyarakat.',
            'Menyapa tetangga saat berpapasan, menggunakan bahasa santun.',
          ],
          [
            '**Norma Kesusilaan**',
            'Aturan yang berasal dari hati nurani manusia mengenai baik dan buruk.',
            'Jujur mengembalikan barang milik tetangga yang jatuh.',
          ],
          [
            '**Norma Hukum (tertulis)**',
            'Aturan resmi yang dibuat oleh pengurus warga atau pemerintah.',
            'Wajib lapor tamu 1 x 24 jam, larangan membuang sampah sembarangan.',
          ],
        ],
      },
    ],
  },
];

export const rangkuman =
  'Lingkungan yang bersih dan interaksi sosial yang sehat dengan saling menghormati akan menciptakan kehidupan masyarakat yang aman, tenteram, dan sejahtera.';
