import { Brain, Puzzle, RotateCw, Search, type LucideIcon } from 'lucide-react';
import type { GameKey } from '@/db/database';

export interface GameMeta {
  title: string;
  description: string;
  icon: LucideIcon;
  to?: string;
  available: boolean;
}

export const gameOrder: GameKey[] = ['matching', 'wheel', 'detective', 'quiz'];

export const gameMeta: Record<GameKey, GameMeta> = {
  matching: {
    title: 'Cocokkan Pasangan',
    description: 'Pasangkan istilah penting dengan artinya dari glosarium modul.',
    icon: Puzzle,
    to: '/media/game/matching',
    available: true,
  },
  wheel: {
    title: 'Roda Putar Interaksi',
    description: 'Putar roda dan jawab tantangan dari aspek interaksi sosial.',
    icon: RotateCw,
    to: '/media/game/wheel',
    available: true,
  },
  detective: {
    title: 'Detektif Interaksi',
    description: 'Baca petunjuk, lalu tentukan interaksi asosiatif atau disosiatif.',
    icon: Search,
    to: '/media/game/detective',
    available: true,
  },
  quiz: {
    title: 'Kuis Tantangan',
    description: 'Delapan soal campuran untuk menguji pemahaman interaksi sosial.',
    icon: Brain,
    to: '/media/kuis',
    available: true,
  },
};
