import type { InteraksiType, LingkunganType, PgKey } from '@/data/modul/types';
import { soalPG } from '@/data/modul/evaluasi';

/** Kunci jawaban resmi dari Lampiran D MODUL_AJAR.md. */
export const KUNCI_LKPD1_A: Record<number, LingkunganType> = {
  1: 'alam',
  2: 'buatan',
  3: 'alam',
  4: 'buatan',
  5: 'buatan',
};

export const KUNCI_LKPD2_A: Record<number, InteraksiType> = {
  1: 'asosiatif',
  2: 'disosiatif',
  3: 'asosiatif',
  4: 'disosiatif',
};

export const KUNCI_LKPD2_B = {
  kegiatan1Dampak: 'b',
  kegiatan2Dampak: 'a',
} as const;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

/** LKPD 1 Kegiatan A: Math.round((jumlahBenar / 5) * 100). */
export function hitungSkorLkpd1KegiatanA(
  jawaban: Record<number, LingkunganType | null | undefined>,
): number {
  const benar = Object.entries(KUNCI_LKPD1_A).filter(
    ([nomor, kunci]) => jawaban[Number(nomor)] === kunci,
  ).length;
  return Math.round((benar / 5) * 100);
}

/** LKPD 2 Kegiatan A & B: Math.round((jumlahBenar / 6) * 100). */
export function hitungSkorLkpd2AB(
  kegiatanA: Record<number, InteraksiType | null | undefined>,
  kegiatanB: {
    kegiatan1Dampak: 'a' | 'b' | null | undefined;
    kegiatan2Dampak: 'a' | 'b' | null | undefined;
  },
): number {
  const benarA = Object.entries(KUNCI_LKPD2_A).filter(
    ([nomor, kunci]) => kegiatanA[Number(nomor)] === kunci,
  ).length;
  const benarB =
    (kegiatanB.kegiatan1Dampak === KUNCI_LKPD2_B.kegiatan1Dampak ? 1 : 0) +
    (kegiatanB.kegiatan2Dampak === KUNCI_LKPD2_B.kegiatan2Dampak ? 1 : 0);
  return Math.round(((benarA + benarB) / 6) * 100);
}

/** LKPD 3 Poster: Math.round(((s1 + s2 + s3) / 12) * 100). */
export function hitungNilaiPoster(skor: {
  kesesuaianTema: number;
  kreativitasKerapian: number;
  sloganSkor: number;
}): number {
  const total =
    clamp(skor.kesesuaianTema, 0, 4) +
    clamp(skor.kreativitasKerapian, 0, 4) +
    clamp(skor.sloganSkor, 0, 4);
  return Math.round((total / 12) * 100);
}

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

/** Rata-rata skor sikap 4 dimensi (1..4) → persentase 0..100. */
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
