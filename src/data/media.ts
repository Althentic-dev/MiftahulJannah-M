import { glosarium } from '@/data/modul';

export interface MatchingPair {
  id: string;
  term: string;
  definition: string;
}

/**
 * Konten game bersumber dari modul: pasangan istilah dan definisi diambil
 * langsung dari Glosarium Lampiran E.
 */
export const matchingPairs: MatchingPair[] = glosarium.map((item) => ({
  id: item.id,
  term: item.istilah,
  definition: item.definisi,
}));

export const MATCHING_PAIR_COUNT = 6;
