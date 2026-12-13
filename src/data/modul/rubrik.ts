import type { RubrikRow } from '@/data/modul/types';

/** Lampiran D.3–D.4: Rubrik Sikap dan Rubrik Kinerja. */

export const skalaRubrik = [
  'Sangat Baik (4)',
  'Baik (3)',
  'Cukup (2)',
  'Perlu Bimbingan (1)',
];

export const rubrikSikap = {
  judul: 'Rubrik Penilaian Sikap (Profil Pelajar Pancasila)',
  rows: [
    {
      kriteria: 'Beriman dan Berakhlak Mulia',
      sangatBaik: 'Selalu menjaga kebersihan dan mengucap syukur tanpa diingatkan.',
      baik: 'Menjaga kebersihan jika diingatkan sesekali.',
      cukup: 'Menjaga kebersihan hanya jika diperintah.',
      perluBimbingan: 'Belum menjaga kebersihan lingkungan.',
    },
    {
      kriteria: 'Gotong Royong',
      sangatBaik: 'Sangat aktif membantu teman dalam kelompok tanpa membeda-bedakan.',
      baik: 'Aktif bekerja sama jika diminta.',
      cukup: 'Kadang membantu, lebih sering bekerja sendiri.',
      perluBimbingan: 'Pasif dan cenderung bekerja sendiri.',
    },
    {
      kriteria: 'Bernalar Kritis',
      sangatBaik: 'Mampu menganalisis sebab-akibat interaksi sosial dengan tepat.',
      baik: 'Mampu menjelaskan konsep dasar interaksi.',
      cukup: 'Menjelaskan konsep dengan bantuan guru.',
      perluBimbingan: 'Kesulitan menghubungkan antarkonsep.',
    },
    {
      kriteria: 'Berkebinekaan Global',
      sangatBaik: 'Selalu santun dan menghargai pendapat serta perbedaan teman.',
      baik: 'Umumnya santun dan menghargai pendapat teman.',
      cukup: 'Kadang kurang menghargai pendapat teman.',
      perluBimbingan: 'Sering mengabaikan atau mengejek pendapat teman.',
    },
  ] satisfies RubrikRow[],
} as const;

export const rubrikKinerja = {
  judul: 'Rubrik Penilaian Kinerja Presentasi dan Simulasi',
  rows: [
    {
      kriteria: 'Ketepatan isi',
      sangatBaik: 'Seluruh hasil observasi atau simulasi sesuai materi.',
      baik: 'Sebagian besar sesuai materi.',
      cukup: 'Sebagian kecil sesuai materi.',
      perluBimbingan: 'Tidak sesuai materi.',
    },
    {
      kriteria: 'Kerja sama kelompok',
      sangatBaik: 'Semua anggota berperan aktif.',
      baik: 'Sebagian besar anggota berperan.',
      cukup: 'Hanya sedikit anggota berperan.',
      perluBimbingan: 'Hanya satu anggota berperan.',
    },
    {
      kriteria: 'Komunikasi',
      sangatBaik: 'Suara jelas, bahasa santun, dan runtut.',
      baik: 'Suara jelas, kurang runtut.',
      cukup: 'Suara kurang jelas.',
      perluBimbingan: 'Sulit dipahami.',
    },
  ] satisfies RubrikRow[],
  skorMaksimal: 12,
  perhitungan: 'Nilai = skor perolehan : skor maksimal (12) x 100.',
} as const;
