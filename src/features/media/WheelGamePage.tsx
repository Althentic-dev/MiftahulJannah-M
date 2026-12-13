import { useEffect, useRef, useState } from 'react';
import { RotateCw, Sparkles } from 'lucide-react';
import { wheelSegments, type MediaOptionKey, type WheelSegment } from '@/data/media';
import { useGameResult } from '@/hooks/useGameResult';
import { useGameSound } from '@/hooks/useGameSound';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { starsForCorrect } from '@/lib/games';
import { GameShell } from '@/components/media/GameShell';
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const SEGMENTS = wheelSegments.length;
const SEGMENT_ANGLE = 360 / SEGMENTS;
const ROUNDS = 3;
const SEGMENT_COLORS = ['#E0E7FF', '#FFEDD5', '#EEF2FF', '#FED7AA'];

function polar(angleDeg: number, radius: number): [number, number] {
  const angle = ((angleDeg - 90) * Math.PI) / 180;
  return [160 + radius * Math.cos(angle), 160 + radius * Math.sin(angle)];
}

function segmentPath(index: number): string {
  const start = index * SEGMENT_ANGLE;
  const end = start + SEGMENT_ANGLE;
  const [x1, y1] = polar(start, 148);
  const [x2, y2] = polar(end, 148);
  return `M160 160 L${x1.toFixed(2)} ${y1.toFixed(2)} A148 148 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export default function WheelGamePage() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [round, setRound] = useState(0);
  const [segment, setSegment] = useState<WheelSegment | null>(null);
  const [selected, setSelected] = useState<MediaOptionKey | undefined>(undefined);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [lastIndex, setLastIndex] = useState(-1);
  const timeoutRef = useRef<number | undefined>(undefined);
  const reducedMotion = useReducedMotion();
  const { result, saving, finish, reset } = useGameResult('wheel');
  const { play } = useGameSound();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function spin() {
    if (spinning || segment) return;
    let index = Math.floor(Math.random() * SEGMENTS);
    if (index === lastIndex) index = (index + 1) % SEGMENTS;

    const center = index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
    const desiredMod = (360 - center + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (desiredMod - currentMod + 360) % 360;
    const turns = 4 + Math.floor(Math.random() * 2);

    setSpinning(true);
    setLastIndex(index);
    setRotation((value) => value + turns * 360 + delta);
    timeoutRef.current = window.setTimeout(
      () => {
        setSegment(wheelSegments[index]);
        setSpinning(false);
      },
      reducedMotion ? 0 : 2650,
    );
  }

  function check() {
    if (!segment) return;
    setChecked(true);
    if (selected === segment.question.answer) {
      setCorrect((value) => value + 1);
      play('correct');
    } else {
      play('wrong');
    }
  }

  function next() {
    if (round === ROUNDS - 1) {
      void finish({
        stars: starsForCorrect(correct, ROUNDS),
        score: Math.round((correct / ROUNDS) * 100),
        correct,
        total: ROUNDS,
      });
      play('win');
      return;
    }
    setRound((value) => value + 1);
    setSegment(null);
    setSelected(undefined);
    setChecked(false);
  }

  function replay() {
    setRotation(0);
    setSpinning(false);
    setRound(0);
    setSegment(null);
    setSelected(undefined);
    setChecked(false);
    setCorrect(0);
    setLastIndex(-1);
    reset();
  }

  return (
    <GameShell
      title="Roda Putar Interaksi"
      description="Putar roda, jawab tantangan dari aspek yang didapat, dan kumpulkan bintang."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="indigo">
          Putaran {round + 1} dari {ROUNDS}
        </Badge>
        <Badge variant="terracotta">{correct} benar</Badge>
      </div>

      <div className="grid items-start gap-4 rounded-lg border border-border bg-card p-4 sm:p-5 lg:grid-cols-[300px_1fr]">
        <div className="mx-auto w-full max-w-[300px]">
          <div className="relative mx-auto aspect-square w-full">
            <div
              className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1"
              aria-hidden="true"
            >
              <span className="block h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-primary-900" />
            </div>
            <div
              className="h-full w-full"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: reducedMotion
                  ? 'none'
                  : 'transform 2600ms cubic-bezier(0.15, 0.75, 0.15, 1)',
              }}
            >
              <svg
                viewBox="0 0 320 320"
                className="h-full w-full drop-shadow-sm"
                role="img"
                aria-label="Roda putar interaksi berisi 8 aspek pembelajaran"
              >
                <circle cx="160" cy="160" r="156" fill="#312E81" />
                {wheelSegments.map((entry, index) => {
                  const [labelX, labelY] = polar(
                    index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2,
                    100,
                  );
                  return (
                    <g key={entry.id}>
                      <path
                        d={segmentPath(index)}
                        fill={SEGMENT_COLORS[index % SEGMENT_COLORS.length]}
                        stroke="#FDFBF7"
                        strokeWidth="2"
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="#312E81"
                        fontFamily="Plus Jakarta Sans Variable, sans-serif"
                      >
                        {entry.shortLabel}
                      </text>
                    </g>
                  );
                })}
                <circle cx="160" cy="160" r="34" fill="#FDFBF7" stroke="#312E81" strokeWidth="4" />
                <circle cx="160" cy="160" r="24" fill="#EA580C" />
              </svg>
            </div>
            <span
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <Sparkles className="h-5 w-5 text-ink-inverse" />
            </span>
          </div>

          <Button
            className="mt-3 w-full"
            variant="accent"
            onClick={spin}
            disabled={spinning || Boolean(segment)}
          >
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            {spinning ? 'Roda berputar...' : segment ? 'Jawab dulu tantangannya' : 'Putar roda'}
          </Button>
          <p className="mt-1.5 text-center text-[11px] text-ink-muted" aria-live="polite">
            {segment
              ? `Aspek: ${segment.label}`
              : spinning
                ? 'Menunggu roda berhenti...'
                : 'Tekan putar untuk mendapat tantangan.'}
          </p>
        </div>

        <div className="min-w-0">
          {segment ? (
            <PlayQuestionCard
              question={segment.question}
              selected={selected}
              onSelect={setSelected}
              checked={checked}
              onCheck={check}
              onNext={next}
              nextLabel={round === ROUNDS - 1 ? 'Selesai' : 'Putar lagi'}
            />
          ) : (
            <div className="flex h-full min-h-40 flex-col items-center justify-center rounded-md border-2 border-dashed border-border p-5 text-center">
              <RotateCw className="h-8 w-8 text-primary-700" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold text-ink">Roda menunggu diputar</p>
              <p className="mt-0.5 max-w-xs text-xs leading-relaxed text-ink-muted">
                Setiap putaran memberi satu pertanyaan dari materi interaksi sosial. Jawab dengan
                tepat untuk mendapat bintang.
              </p>
            </div>
          )}
        </div>
      </div>
    </GameShell>
  );
}
