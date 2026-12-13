import { useState } from 'react';
import { Handshake, Search, Split } from 'lucide-react';
import { detectiveCases } from '@/data/media';
import { useGameResult } from '@/hooks/useGameResult';
import { useGameSound } from '@/hooks/useGameSound';
import { shuffle, starsForCorrect } from '@/lib/games';
import { GameShell } from '@/components/media/GameShell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/cn';

const CASE_COUNT = 5;

export default function DetectiveGamePage() {
  const [cases, setCases] = useState(() => shuffle(detectiveCases).slice(0, CASE_COUNT));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<'asosiatif' | 'disosiatif'>();
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);
  const { result, saving, finish, reset } = useGameResult('detective');
  const { play } = useGameSound();

  const current = cases[index];
  const isLast = index === cases.length - 1;
  const wasCorrect = selected === current.answer;

  function choose(kind: 'asosiatif' | 'disosiatif') {
    if (answered) return;
    setSelected(kind);
    setAnswered(true);
    if (kind === current.answer) {
      setCorrect((value) => value + 1);
      play('correct');
    } else {
      play('wrong');
    }
  }

  function next() {
    if (isLast) {
      void finish({
        stars: starsForCorrect(correct, cases.length),
        score: Math.round((correct / cases.length) * 100),
        correct,
        total: cases.length,
      });
      play('win');
      return;
    }
    setIndex((value) => value + 1);
    setSelected(undefined);
    setAnswered(false);
  }

  function replay() {
    setCases(shuffle(detectiveCases).slice(0, CASE_COUNT));
    setIndex(0);
    setSelected(undefined);
    setAnswered(false);
    setCorrect(0);
    reset();
  }

  return (
    <GameShell
      title="Detektif Interaksi"
      description="Baca laporan kasus, lalu tentukan apakah interaksi ini asosiatif (mempersatukan) atau disosiatif (memecah)."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="indigo">
          Kasus {index + 1} dari {cases.length}
        </Badge>
        <Badge variant="terracotta">{correct} tepat</Badge>
      </div>
      <Progress
        value={((index + (answered ? 1 : 0)) / cases.length) * 100}
        className="mb-3"
        aria-label="Progres kasus"
      />

      <div className="rounded-lg border border-border bg-card p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-pill bg-primary-50 text-primary-700">
            <Search className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">
              Laporan detektif
            </p>
            <h2 className="font-display text-base font-bold text-ink">
              Interaksi apa yang terjadi?
            </h2>
          </div>
        </div>

        <blockquote className="mt-3 rounded-md bg-subtle px-3 py-2.5 text-sm leading-relaxed text-ink">
          “{current.kasus}”
        </blockquote>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {(['asosiatif', 'disosiatif'] as const).map((kind) => {
            const isSelected = selected === kind;
            const isAnswer = answered && kind === current.answer;
            const isWrong = answered && isSelected && kind !== current.answer;
            const Icon = kind === 'asosiatif' ? Handshake : Split;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => choose(kind)}
                disabled={answered}
                aria-pressed={isSelected}
                className={cn(
                  'flex min-h-14 items-center justify-center gap-2 rounded-md border-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 disabled:cursor-default',
                  isAnswer
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : isWrong
                      ? 'border-danger bg-danger-bg text-danger'
                      : !answered
                        ? 'border-border bg-card text-ink hover:bg-subtle'
                        : 'border-border text-ink-muted opacity-60',
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {kind === 'asosiatif' ? 'Asosiatif' : 'Disosiatif'}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div
            role="status"
            className={cn(
              'mt-3 rounded-md border p-3 text-sm',
              wasCorrect ? 'border-primary-100 bg-primary-50' : 'border-danger bg-danger-bg',
            )}
          >
            <p className={cn('font-bold', wasCorrect ? 'text-primary-700' : 'text-danger')}>
              {wasCorrect
                ? 'Detektif tepat!'
                : `Belum tepat. Jawaban: ${current.answer === 'asosiatif' ? 'Asosiatif' : 'Disosiatif'}.`}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              {current.explanation}
            </p>
          </div>
        ) : null}

        {answered ? (
          <div className="mt-3 flex justify-end">
            <Button onClick={next}>{isLast ? 'Selesai' : 'Kasus berikutnya'}</Button>
          </div>
        ) : null}
      </div>
    </GameShell>
  );
}
