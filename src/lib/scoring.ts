import type { PgKey } from '@/data/modul/types';
import { soalPG } from '@/data/modul/evaluasi';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

export interface RincianPG {
  id: number;
  jawaban: PgKey | null;
  kunci: PgKey;
  benar: boolean;
}

/** Evaluasi PG: jumlah benar * 8 (maks 80). */
export function hitungSkorPG(jawaban: Record<number, PgKey | null | undefined>): {
  jumlahBenar: number;
  skor: number;
  rincian: RincianPG[];
} {
  const rincian: RincianPG[] = soalPG.map((soal) => {
    const jawabanSiswa = jawaban[soal.id] ?? null;
    return {
      id: soal.id,
      jawaban: jawabanSiswa,
      kunci: soal.kunci,
      benar: jawabanSiswa === soal.kunci,
    };
  });
  const jumlahBenar = rincian.filter((item) => item.benar).length;
  return { jumlahBenar, skor: jumlahBenar * 8, rincian };
}

/** Evaluasi uraian: soal1 (0..10) + soal2 (0..10). */
export function hitungSkorUraian(soal1: number, soal2: number): number {
  return clamp(soal1, 0, 10) + clamp(soal2, 0, 10);
}

/** Nilai akhir: skor PG (0..80) + skor uraian (0..20) = maks 100. */
export function hitungNilaiAkhir(skorPG: number, skorUraian: number): number {
  return clamp(skorPG, 0, 80) + clamp(skorUraian, 0, 20);
}

/** Rubrik kinerja: Math.round(((k1 + k2 + k3) / 12) * 100). */
export function hitungNilaiKinerja(skor: {
  ketepatanIsi: number;
  kerjaSamaKelompok: number;
  komunikasi: number;
}): number {
  const total =
    clamp(skor.ketepatanIsi, 0, 4) +
    clamp(skor.kerjaSamaKelompok, 0, 4) +
    clamp(skor.komunikasi, 0, 4);
  return Math.round((total / 12) * 100);
}

/** Rata-rata skor sikap 4 dimensi (1..4) menjadi persentase 0..100. */
export function hitungNilaiSikap(skor: {
  beriman: number;
  gotongRoyong: number;
  bernalarKritis: number;
  berkebinekaanGlobal: number;
}): number {
  const total =
    clamp(skor.beriman, 0, 4) +
    clamp(skor.gotongRoyong, 0, 4) +
    clamp(skor.bernalarKritis, 0, 4) +
    clamp(skor.berkebinekaanGlobal, 0, 4);
  return Math.round((total / 16) * 100);
}
