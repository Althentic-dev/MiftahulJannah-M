/** Tipe bersama untuk seluruh konten statis yang ditranskripsi dari MODUL_AJAR.md. */

export type LingkunganType = 'alam' | 'buatan';
export type InteraksiType = 'asosiatif' | 'disosiatif';
export type PerasaanType = 'senang' | 'biasa' | 'bingung';
export type PgKey = 'A' | 'B' | 'C' | 'D';

export interface SkenarioStep {
  id: string;
  pertemuan: 1 | 2;
  tahapan: string;
  deskripsi: string;
  waktuMenit: number;
}

export interface SoalPG {
  id: number; // 1..10
  pertanyaan: string;
  pilihan: Record<PgKey, string>;
  kunci: PgKey;
}

export interface SoalUraian {
  id: number; // 1..2
  pertanyaan: string;
  jawabanDiharapkan: string;
  rincianSkor: string;
  skorMaksimal: number; // 10
}

export interface GlosariumItem {
  id: string;
  istilah: string;
  definisi: string;
}

export interface ProfilPancasilaDimensi {
  dimensi: string;
  wujud: string;
}

export type BahanAjarBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string };

export interface BahanAjarUnit {
  id: string;
  nomor: number;
  judul: string;
  blocks: BahanAjarBlock[];
}

export interface RubrikRow {
  kriteria: string;
  sangatBaik: string;
  baik: string;
  cukup: string;
  perluBimbingan: string;
}
