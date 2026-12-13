/**
 * Lampiran B: Lembar Kerja Peserta Didik (LKPD 1, 2, dan 3).
 * Seluruh teks, objek, peristiwa, dan rubrik diambil 1:1 dari MODUL_AJAR.md.
 */

export const lkpd1 = {
  kode: 'LKPD 1',
  judul: 'Mengamati Lingkungan Sekitar dan Interaksi Sosial',
  identitas: {
    namaKelompok: 'Nama kelompok',
    kelasTanggal: 'Kelas/Tanggal',
    kelasTanggalPlaceholder: 'IV /',
    anggota: 'Anggota',
  },
  kegiatanA: {
    judul: 'Kegiatan A: Pengelompokan Komponen Lingkungan Sekitar',
    petunjuk: 'Berilah tanda centang (✓) pada kolom yang sesuai dengan jenis lingkungannya!',
    kolom: ['No', 'Objek di Sekitar Kita', 'Lingkungan Alam', 'Lingkungan Buatan'],
    objek: [
      { no: 1, nama: 'Sungai tempat warga memancing' },
      { no: 2, nama: 'Gedung Sekolah Dasar' },
      { no: 3, nama: 'Hutan hujan tropis di lereng gunung' },
      { no: 4, nama: 'Jembatan penyeberangan warga' },
      { no: 5, nama: 'Pasar tradisional desa' },
    ],
  },
  kegiatanB: {
    judul: 'Kegiatan B: Jelajah Observasi Interaksi Sosial di Sekitar Sekolah',
    petunjuk: 'Amatilah kegiatan orang-orang di sekitar area sekolah, lalu catat pada tabel berikut!',
    kolom: [
      'No',
      'Pelaku Interaksi (siapa dengan siapa)',
      'Kegiatan yang Dilakukan',
      'Terjadi Kontak dan Komunikasi?',
    ],
    contoh: {
      no: 1,
      pelaku: 'Penjual kantin dan siswa',
      kegiatan: 'Siswa membeli makanan dan membayar',
      kontakKomunikasi: 'Ya',
    },
    barisInput: [2, 3],
    opsiKontak: ['Ya', 'Tidak'],
  },
  kegiatanC: {
    judul: 'Kegiatan C: Pertanyaan Analisis Singkat',
    pertanyaan: [
      'Mengapa manusia perlu berinteraksi dengan orang lain di lingkungan sekitarnya?',
      'Apa syarat utama agar suatu kegiatan dapat disebut sebagai interaksi sosial?',
    ],
  },
} as const;

export const lkpd2 = {
  kode: 'LKPD 2',
  judul: 'Menganalisis Bentuk Interaksi Sosial dan Gotong Royong',
  identitas: {
    namaKelompok: 'Nama kelompok',
    kelasTanggal: 'Kelas/Tanggal',
    kelasTanggalPlaceholder: 'IV /',
  },
  kegiatanA: {
    judul: 'Kegiatan A: Mengidentifikasi Interaksi Positif dan Negatif',
    petunjuk:
      'Tentukan apakah peristiwa berikut merupakan interaksi Asosiatif (persatuan) atau Disosiatif (perpecahan)! Lingkarilah jawabanmu.',
    kolom: ['No', 'Peristiwa Interaksi Sosial', 'Jenis Interaksi'],
    peristiwa: [
      {
        no: 1,
        teks: 'Warga RT 03 bersama-sama membersihkan parit menjelang musim hujan.',
      },
      {
        no: 2,
        teks: 'Dua kelompok pemuda saling melempar sampah karena salah paham.',
      },
      {
        no: 3,
        teks: 'Ibu-ibu mengadakan musyawarah untuk menentukan acara 17 Agustus.',
      },
      {
        no: 4,
        teks: 'Siswa kelas IV berebut bangku sampai bertengkar dan berteriak.',
      },
    ],
    opsi: ['Asosiatif', 'Disosiatif'] as const,
  },
  kegiatanB: {
    judul: 'Kegiatan B: Menghubungkan Kegiatan dengan Dampaknya (tarik garis)',
    petunjuk:
      'Hubungkan kegiatan di kolom kiri dengan dampaknya bagi masyarakat di kolom kanan!',
    kolom: ['Kegiatan', 'Dampak bagi Masyarakat'],
    kegiatan: [
      { no: 1, teks: 'Kerja bakti desa (merapikan pos ronda dan jalan)' },
      { no: 2, teks: 'Membuang sampah sembarangan (membuat tetangga marah)' },
    ],
    dampak: [
      { kode: 'a', teks: 'Lingkungan menjadi kotor dan timbul permusuhan warga.' },
      { kode: 'b', teks: 'Lingkungan aman, bersih, dan warga hidup rukun.' },
    ],
  },
  kegiatanC: {
    judul: 'Kegiatan C: Simulasi Ringkas Musyawarah Kelas',
    studiKasus:
      'Kelas IV akan mengadakan kegiatan bakti sosial membersihkan taman sekolah. Namun ada perbedaan pendapat mengenai pembagian alat (ada yang membawa sapu, ada yang membawa cangkul kecil).',
    pertanyaan: [
      'Bagaimana cara terbaik mengambil keputusan agar tidak ada teman yang merasa dirugikan?',
      'Tuliskan 1 contoh kata-kata santun saat menyampaikan pendapat dalam musyawarah!',
    ],
  },
} as const;

export const lkpd3 = {
  kode: 'LKPD 3 (Pengayaan)',
  judul: 'Poster "Aksi Gotong Royong Lingkungan Sekitarku"',
  identitas: {
    namaSiswa: 'Nama siswa',
    kelasTanggal: 'Kelas/Tanggal',
    kelasTanggalPlaceholder: 'IV /',
  },
  petunjukJudul: 'Petunjuk tugas mandiri di rumah:',
  petunjuk: [
    'Buatlah gambar poster berisi ajakan positif untuk berinteraksi sosial secara baik (misalnya gotong royong, menjaga kebersihan lingkungan, atau saling menghormati tetangga).',
    'Beri warna yang menarik dan tuliskan slogan singkat ajakanmu!',
  ],
  placeholderGambar: '[ Gambarkan poster aksi gotong royong / interaksi sosialmu di dalam kotak ini ]',
  sloganLabel: 'Slogan Ajakanku',
  rubrik: {
    judul: 'Rubrik Penilaian Poster',
    skorMaksimal: 12,
    rumus: 'Nilai = Skor Perolehan / 12 x 100',
    kolom: ['Kriteria', 'Skor 4 (Sangat Baik)', 'Skor 3 (Baik)', 'Skor 2 (Cukup)', 'Skor 1 (Perlu Bimbingan)'],
    baris: [
      {
        kriteria: 'Kesesuaian tema',
        sangatBaik: 'Sesuai tema interaksi sosial dan gotong royong.',
        baik: 'Mendekati tema interaksi sosial.',
        cukup: 'Kurang sesuai dengan tema.',
        perluBimbingan: 'Tidak sesuai dengan tema.',
      },
      {
        kriteria: 'Kreativitas dan kerapian',
        sangatBaik: 'Sangat rapi, warna menarik dan bersih.',
        baik: 'Rapi dan cukup berwarna.',
        cukup: 'Kurang rapi dan polos.',
        perluBimbingan: 'Tidak rapi dan belum diwarnai.',
      },
      {
        kriteria: 'Slogan',
        sangatBaik: 'Slogan singkat, jelas, dan mengajak berbuat baik.',
        baik: 'Slogan jelas tetapi kurang mengajak.',
        cukup: 'Slogan kurang jelas.',
        perluBimbingan: 'Tidak ada slogan.',
      },
    ],
  },
} as const;
