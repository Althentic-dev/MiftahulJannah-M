import { useCallback, useState } from 'react';
import { readUiPrefs, writeUiPrefs } from '@/lib/storage';

export type SoundKind = 'correct' | 'wrong' | 'win';

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null;
  audioContext ??= new AudioContext();
  return audioContext;
}

function tone(
  context: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.05,
): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + startOffset;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

/**
 * Efek suara ringan untuk mini-game. Preferensi disimpan di `hs_ui_prefs`
 * agar tidak menambah kunci localStorage baru.
 */
export function useGameSound() {
  const [enabled, setEnabled] = useState(() => Boolean(readUiPrefs().soundEnabled));

  const toggle = useCallback(() => {
    const next = !enabled;
    setEnabled(next);
    writeUiPrefs({ ...readUiPrefs(), soundEnabled: next });
  }, [enabled]);

  const play = useCallback(
    (kind: SoundKind) => {
      if (!enabled) return;
      const context = getAudioContext();
      if (!context) return;
      if (context.state === 'suspended') void context.resume();

      if (kind === 'correct') {
        tone(context, 523.25, 0, 0.12);
        tone(context, 659.25, 0.1, 0.16);
      } else if (kind === 'wrong') {
        tone(context, 220, 0, 0.16, 'triangle', 0.04);
        tone(context, 174.61, 0.12, 0.2, 'triangle', 0.04);
      } else {
        tone(context, 523.25, 0, 0.12);
        tone(context, 659.25, 0.1, 0.12);
        tone(context, 783.99, 0.2, 0.24);
      }
    },
    [enabled],
  );

  return { enabled, toggle, play };
}
