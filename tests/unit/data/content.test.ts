import { describe, expect, it } from 'vitest';
import {
  bahanAjar,
  daftarPustaka,
  evaluasiSumatif,
  glosarium,
  kunciLkpd,
  lkpd1,
  lkpd2,
  lkpd3,
  pertanyaanPemantik,
  rubrikKinerja,
  rubrikSikap,
  skenarioPertemuan1,
  skenarioPertemuan2,
  soalPG,
  soalUraian,
  tujuanPembelajaran,
} from '@/data/modul';

function totalMenit(steps: typeof skenarioPertemuan1) {
  return steps.reduce((total, step) => total + step.waktuMenit, 0);
}

describe('integritas konten MODUL_AJAR', () => {
  it('memuat 4 tujuan pembelajaran', () => {
    expect(tujuanPembelajaran).toHaveLength(4);
  });

  it('skenario Pertemuan 1 berdurasi tepat 70 menit', () => {
    expect(totalMenit(skenarioPertemuan1)).toBe(70);
  });

  it('skenario Pertemuan 2 berdurasi tepat 70 menit', () => {
    expect(totalMenit(skenarioPertemuan2)).toBe(70);
  });

  it('memuat 5 unit bahan ajar Lampiran A', () => {
    expect(bahanAjar.map((unit) => unit.nomor)).toEqual([1, 2, 3, 4, 5]);
  });

  it('memuat 2 pertanyaan pemantik', () => {
    expect(pertanyaanPemantik).toHaveLength(2);
    expect(pertanyaanPemantik[0]).toContain('berjalan dari rumah ke sekolah');
  });

  it('memuat 10 soal PG dengan kunci sesuai modul', () => {
    expect(soalPG).toHaveLength(10);
    expect(soalPG.map((soal) => soal.kunci)).toEqual([
      'C',
      'A',
      'C',
      'D',
      'B',
      'C',
      'A',
      'D',
      'A',
      'B',
    ]);
    for (const soal of soalPG) {
      expect(Object.keys(soal.pilihan)).toEqual(['A', 'B', 'C', 'D']);
      expect(Object.values(soal.pilihan).every((teks) => teks.trim().length > 0)).toBe(true);
    }
  });

  it('memuat 2 soal uraian dengan skor maksimal 10 masing-masing', () => {
    expect(soalUraian).toHaveLength(2);
    expect(soalUraian.map((soal) => soal.skorMaksimal)).toEqual([10, 10]);
    expect(soalUraian.every((soal) => soal.jawabanDiharapkan.length > 0)).toBe(true);
    expect(soalUraian.every((soal) => soal.rincianSkor.length > 0)).toBe(true);
  });

  it('komposisi skor evaluasi = 80 PG + 20 uraian = 100', () => {
    expect(evaluasiSumatif.skorPGPerSoal * soalPG.length).toBe(80);
    expect(soalUraian.reduce((total, soal) => total + soal.skorMaksimal, 0)).toBe(20);
    expect(evaluasiSumatif.nilaiMaksimal).toBe(100);
  });

  it('memuat 10 glosarium unik dan 3 daftar pustaka', () => {
    expect(glosarium).toHaveLength(10);
    expect(new Set(glosarium.map((item) => item.istilah)).size).toBe(10);
    expect(daftarPustaka).toHaveLength(3);
  });

  it('LKPD 1 memuat 5 objek, contoh baris observasi modul, dan 2 analisis', () => {
    expect(lkpd1.kegiatanA.objek).toHaveLength(5);
    expect(lkpd1.kegiatanB.contoh).toEqual({
      no: 1,
      pelaku: 'Penjual kantin dan siswa',
      kegiatan: 'Siswa membeli makanan dan membayar',
      kontakKomunikasi: 'Ya',
    });
    expect(lkpd1.kegiatanB.barisInput).toEqual([2, 3]);
    expect(lkpd1.kegiatanC.pertanyaan).toHaveLength(2);
  });

  it('LKPD 2 memuat 4 peristiwa, 2 kegiatan & 2 dampak, serta studi kasus musyawarah', () => {
    expect(lkpd2.kegiatanA.peristiwa).toHaveLength(4);
    expect(lkpd2.kegiatanB.kegiatan).toHaveLength(2);
    expect(lkpd2.kegiatanB.dampak).toHaveLength(2);
    expect(lkpd2.kegiatanC.studiKasus).toContain('pembagian alat');
    expect(lkpd2.kegiatanC.pertanyaan).toHaveLength(2);
  });

  it('LKPD 3 memuat rubrik poster dengan skor maksimal 12', () => {
    expect(lkpd3.rubrik.skorMaksimal).toBe(12);
    expect(lkpd3.rubrik.baris).toHaveLength(3);
    expect(lkpd3.petunjuk).toHaveLength(2);
  });

  it('kunci LKPD lengkap 6 kegiatan (3 LKPD 1 + 3 LKPD 2)', () => {
    expect(kunciLkpd).toHaveLength(6);
  });

  it('rubrik sikap 4 dimensi dan rubrik kinerja 3 kriteria', () => {
    expect(rubrikSikap.rows).toHaveLength(4);
    expect(rubrikKinerja.rows).toHaveLength(3);
    expect(rubrikKinerja.skorMaksimal).toBe(12);
  });
});
