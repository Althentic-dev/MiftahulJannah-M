import { useEffect, useMemo, useRef, useState } from 'react';
import { BookMarked, Check, MessageSquare, RotateCcw } from 'lucide-react';
import { MATCHING_PAIR_COUNT, matchingPairs } from '@/data/media';
import { useGameResult } from '@/hooks/useGameResult';
import { useProfile } from '@/features/home/ProfileProvider';
import { shuffle, starsForMistakes } from '@/lib/games';
import { GameShell } from '@/components/media/GameShell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/cn';

function buildRound() {
  return shuffle(matchingPairs).slice(0, MATCHING_PAIR_COUNT);
}

export default function MatchingGamePage() {
  const { profileId } = useProfile();
  const [pairs, setPairs] = useState(buildRound);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrongDefinition, setWrongDefinition] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);
  const { result, saving, finish, reset } = useGameResult('matching');

  const definitions = useMemo(() => shuffle(pairs), [pairs]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function chooseDefinition(pairId: string) {
    if (matched.includes(pairId)) return;
    if (!selectedTerm) {
      setNotice('Pilih salah satu istilah di kolom kiri dulu, ya.');
      return;
    }
    if (selectedTerm === pairId) {
      const nextMatched = [...matched, pairId];
      setMatched(nextMatched);
      setSelectedTerm(null);
      setNotice(null);
      if (nextMatched.length === pairs.length) {
        void finish({
          stars: starsForMistakes(mistakes),
          score: Math.max(0, 100 - mistakes * 10),
          correct: Math.max(0, pairs.length - mistakes),
          total: pairs.length,
        });
      }
      return;
    }

    setMistakes((value) => value + 1);
    setWrongDefinition(pairId);
    setNotice('Belum cocok. Coba baca arti lainnya dengan teliti.');
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setWrongDefinition(null), 900);
  }

  function replay() {
    setPairs(buildRound());
    setSelectedTerm(null);
    setMatched([]);
    setMistakes(0);
    setWrongDefinition(null);
    setNotice(null);
    reset();
  }

  return (
    <GameShell
      title="Cocokkan Pasangan"
      description="Pasangkan istilah dengan artinya. Pilih istilah dulu, lalu pilih arti yang cocok."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="indigo">
          {matched.length}/{pairs.length} pasangan
        </Badge>
        <Badge variant={mistakes > 3 ? 'amber' : 'info'}>{mistakes} kesalahan</Badge>
      </div>
      <Progress
        value={(matched.length / pairs.length) * 100}
        className="mb-3"
        aria-label={`Progres mencocokkan ${matched.length} dari ${pairs.length}`}
      />

      {!profileId ? (
        <p className="mb-2 rounded-md bg-warning-bg p-2 text-xs text-ink">
          Bintang tidak tersimpan karena belum ada profil. Buat profil di Beranda.
        </p>
      ) : null}

      <p className="mb-2 text-sm text-ink-secondary" aria-live="polite">
        {notice ??
          (selectedTerm
            ? 'Sekarang pilih arti yang cocok di kolom kanan.'
            : 'Pilih satu istilah di kolom kiri.')}
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        <section
          aria-labelledby="matching-terms"
          className="rounded-md border border-border bg-card p-3"
        >
          <h2
            id="matching-terms"
            className="mb-2 flex items-center gap-1.5 text-sm font-bold text-ink"
          >
            <BookMarked className="h-4 w-4 text-primary-700" aria-hidden="true" />
            Istilah
          </h2>
          <ul className="space-y-1.5">
            {pairs.map((pair) => {
              const isMatched = matched.includes(pair.id);
              const isSelected = selectedTerm === pair.id;
              return (
                <li key={pair.id}>
                  <button
                    type="button"
                    data-testid="matching-term"
                    onClick={() => {
                      if (isMatched) return;
                      setSelectedTerm(pair.id);
                      setNotice(null);
                    }}
                    disabled={isMatched}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex min-h-touch w-full items-center justify-between gap-2 rounded-sm border px-3 py-2 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 disabled:cursor-default',
                      isMatched
                        ? 'border-primary-100 bg-primary-50 text-primary-700'
                        : isSelected
                          ? 'border-accent-600 bg-accent-100 text-accent-700'
                          : 'border-border-strong bg-card text-ink hover:bg-subtle',
                    )}
                  >
                    <span className="min-w-0">{pair.term}</span>
                    <Check
                      className={cn('h-4 w-4 shrink-0', isMatched ? 'opacity-100' : 'opacity-0')}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="matching-definitions"
          className="rounded-md border border-border bg-card p-3"
        >
          <h2
            id="matching-definitions"
            className="mb-2 flex items-center gap-1.5 text-sm font-bold text-ink"
          >
            <MessageSquare className="h-4 w-4 text-primary-700" aria-hidden="true" />
            Arti
          </h2>
          <ul className="space-y-1.5">
            {definitions.map((pair) => {
              const isMatched = matched.includes(pair.id);
              const isWrong = wrongDefinition === pair.id;
              return (
                <li key={pair.id}>
                  <button
                    type="button"
                    data-testid="matching-definition"
                    onClick={() => chooseDefinition(pair.id)}
                    disabled={isMatched}
                    className={cn(
                      'flex min-h-touch w-full items-start gap-2 rounded-sm border px-3 py-2 text-left text-xs leading-relaxed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 disabled:cursor-default',
                      isMatched
                        ? 'border-primary-100 bg-primary-50 text-primary-700'
                        : isWrong
                          ? 'border-danger bg-danger-bg text-danger'
                          : 'border-border-strong bg-card text-ink-secondary hover:bg-subtle',
                    )}
                  >
                    <Check
                      className={cn(
                        'mt-0.5 h-3.5 w-3.5 shrink-0',
                        isMatched ? 'opacity-100' : 'opacity-0',
                      )}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">{pair.definition}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="mt-3 flex justify-end">
        <Button variant="ghost" size="sm" onClick={replay}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Ulangi permainan
        </Button>
      </div>
    </GameShell>
  );
}
