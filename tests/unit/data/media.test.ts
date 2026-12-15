import { describe, expect, it } from 'vitest';
import { detectiveCases, matchingPairs, quizPool, wheelSegments } from '@/data/media';

describe('integritas konten Media Digital', () => {
  it('memuat 8 segmen roda dengan kunci jawaban valid', () => {
    expect(wheelSegments).toHaveLength(8);
    for (const segment of wheelSegments) {
      const keys = segment.question.options.map((option) => option.key);
      expect(keys).toContain(segment.question.answer);
      expect(new Set(keys).size).toBe(keys.length);
      expect(segment.question.options).toHaveLength(4);
    }
  });

  it('memuat 8 kasus detektif dengan jawaban valid', () => {
    expect(detectiveCases).toHaveLength(8);
    for (const item of detectiveCases) {
      expect(['asosiatif', 'disosiatif']).toContain(item.answer);
      expect(item.explanation.length).toBeGreaterThan(0);
    }
  });

  it('memakai 10 istilah glosarium untuk permainan mencocokkan', () => {
    expect(matchingPairs).toHaveLength(10);
    expect(new Set(matchingPairs.map((pair) => pair.id)).size).toBe(10);
  });

  it('menyediakan 8 soal kuis dari aspek roda putar', () => {
    expect(quizPool).toHaveLength(8);
    expect(new Set(quizPool.map((question) => question.id)).size).toBe(8);
  });
});
