import { describe, expect, it } from 'vitest';
import {
  hitungNilaiAkhir,
  hitungNilaiKinerja,
  hitungNilaiSikap,
  hitungSkorPG,
  hitungSkorUraian,
} from '@/lib/scoring';

describe('hitungSkorPG', () => {
  it('memberi 80 untuk 10 jawaban benar', () => {
    const jawaban = {
      1: 'C', 2: 'A', 3: 'C', 4: 'D', 5: 'B',
      6: 'C', 7: 'A', 8: 'D', 9: 'A', 10: 'B',
    } as const;
    const hasil = hitungSkorPG(jawaban);
    expect(hasil.jumlahBenar).toBe(10);
    expect(hasil.skor).toBe(80);
    expect(hasil.rincian).toHaveLength(10);
  });

  it('menghitung jawaban sebagian dan kosong', () => {
    expect(hitungSkorPG({ 1: 'C', 2: 'B' }).skor).toBe(8);
    expect(hitungSkorPG({}).skor).toBe(0);
  });
});

describe('hitungSkorUraian', () => {
  it('menjumlahkan dua soal', () => {
    expect(hitungSkorUraian(7, 8)).toBe(15);
  });

  it('membatasi tiap soal 0..10', () => {
    expect(hitungSkorUraian(15, -2)).toBe(10);
    expect(hitungSkorUraian(10, 10)).toBe(20);
  });
});

describe('hitungNilaiAkhir', () => {
  it('menggabungkan PG + uraian (maks 100)', () => {
    expect(hitungNilaiAkhir(80, 20)).toBe(100);
    expect(hitungNilaiAkhir(56, 14)).toBe(70);
  });

  it('membatasi di luar rentang', () => {
    expect(hitungNilaiAkhir(100, 100)).toBe(100);
    expect(hitungNilaiAkhir(-5, -5)).toBe(0);
  });
});

describe('hitungNilaiKinerja', () => {
  it('memberi 100 untuk skor maksimal 12', () => {
    expect(hitungNilaiKinerja({ ketepatanIsi: 4, kerjaSamaKelompok: 4, komunikasi: 4 })).toBe(
      100,
    );
  });

  it('menghitung proporsi (6/12 = 50)', () => {
    expect(hitungNilaiKinerja({ ketepatanIsi: 2, kerjaSamaKelompok: 2, komunikasi: 2 })).toBe(50);
  });
});

describe('hitungNilaiSikap', () => {
  it('memberi 100 untuk semua dimensi 4', () => {
    expect(
      hitungNilaiSikap({
        beriman: 4,
        gotongRoyong: 4,
        bernalarKritis: 4,
        berkebinekaanGlobal: 4,
      }),
    ).toBe(100);
  });

  it('menghitung rata-rata (10/16 = 63)', () => {
    expect(
      hitungNilaiSikap({
        beriman: 3,
        gotongRoyong: 2,
        bernalarKritis: 3,
        berkebinekaanGlobal: 2,
      }),
    ).toBe(63);
  });
});
