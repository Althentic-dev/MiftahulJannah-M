import { describe, expect, it } from 'vitest';
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_TOTAL_STARS,
  isCertificateEligible,
  pointsForStars,
  shuffle,
  starsForCorrect,
  starsForMistakes,
  sumStars,
} from '@/lib/games';

describe('starsForCorrect', () => {
  it('memberi 3 bintang untuk jawaban sempurna', () => {
    expect(starsForCorrect(5, 5)).toBe(3);
  });

  it('memberi 2 bintang untuk minimal 60% benar', () => {
    expect(starsForCorrect(3, 5)).toBe(2);
  });

  it('memberi 1 bintang untuk minimal satu benar', () => {
    expect(starsForCorrect(1, 5)).toBe(1);
  });

  it('memberi 0 jika tidak ada yang benar atau total kosong', () => {
    expect(starsForCorrect(0, 5)).toBe(0);
    expect(starsForCorrect(0, 0)).toBe(0);
  });
});

describe('starsForMistakes', () => {
  it('memetakan jumlah kesalahan ke bintang', () => {
    expect(starsForMistakes(0)).toBe(3);
    expect(starsForMistakes(1)).toBe(3);
    expect(starsForMistakes(2)).toBe(2);
    expect(starsForMistakes(3)).toBe(2);
    expect(starsForMistakes(4)).toBe(1);
    expect(starsForMistakes(5)).toBe(1);
    expect(starsForMistakes(6)).toBe(0);
  });
});

describe('poin dan total bintang', () => {
  it('memberi 10 poin per bintang', () => {
    expect(pointsForStars(0)).toBe(0);
    expect(pointsForStars(3)).toBe(30);
  });

  it('menjumlahkan bintang dari progres', () => {
    expect(sumStars([{ bestStars: 3 }, { bestStars: 1 }, { bestStars: 2 }])).toBe(6);
    expect(MAX_TOTAL_STARS).toBe(12);
  });

  it('membuka sertifikat pada ambang bintang', () => {
    expect(isCertificateEligible(CERTIFICATE_STAR_THRESHOLD - 1)).toBe(false);
    expect(isCertificateEligible(CERTIFICATE_STAR_THRESHOLD)).toBe(true);
  });
});

describe('shuffle', () => {
  it('tidak mengubah array asli dan deterministik dengan random tetap', () => {
    const asli = [1, 2, 3, 4, 5];
    const hasil = shuffle(asli, () => 0.1);
    expect(asli).toEqual([1, 2, 3, 4, 5]);
    expect(hasil).toHaveLength(5);
    expect([...hasil].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});
