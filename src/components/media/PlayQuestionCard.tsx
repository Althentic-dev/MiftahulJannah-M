import { CheckCircle2, XCircle } from 'lucide-react';
import type { MediaOptionKey, MediaQuestion } from '@/data/media';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/cn';

interface PlayQuestionCardProps {
  question: MediaQuestion;
  selected?: MediaOptionKey;
  onSelect: (key: MediaOptionKey) => void;
  checked: boolean;
  onCheck: () => void;
  onNext: () => void;
  nextLabel: string;
}

export function PlayQuestionCard({
  question,
  selected,
  onSelect,
  checked,
  onCheck,
  onNext,
  nextLabel,
}: PlayQuestionCardProps) {
  const isCorrect = selected === question.answer;

  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="text-sm font-semibold leading-snug text-ink">{question.prompt}</p>
      <div className="mt-3 grid gap-2">
        {question.options.map((option) => {
          const isSelected = selected === option.key;
          const showCorrect = checked && option.key === question.answer;
          const showWrong = checked && isSelected && option.key !== question.answer;
          return (
            <button
              key={option.key}
              type="button"
              data-testid="media-option"
              onClick={() => onSelect(option.key)}
              disabled={checked}
              aria-pressed={isSelected}
              className={cn(
                'flex min-h-touch items-start gap-2.5 rounded-md border p-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 disabled:cursor-default',
                showCorrect
                  ? 'border-primary-600 bg-primary-50'
                  : showWrong
                    ? 'border-danger bg-danger-bg'
                    : isSelected
                      ? 'border-accent-600 bg-accent-50'
                      : 'border-border-strong bg-card hover:bg-subtle',
              )}
            >
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-pill text-xs font-bold',
                  showCorrect
                    ? 'bg-primary-600 text-ink-inverse'
                    : showWrong
                      ? 'bg-danger text-ink-inverse'
                      : isSelected
                        ? 'bg-accent-600 text-ink-inverse'
                        : 'bg-subtle text-ink-secondary',
                )}
                aria-hidden="true"
              >
                {option.key}
              </span>
              <span className="leading-relaxed text-ink-secondary">{option.text}</span>
            </button>
          );
        })}
      </div>

      {!checked ? (
        <Button className="mt-3 w-full" variant="accent" onClick={onCheck} disabled={!selected}>
          Periksa Jawaban
        </Button>
      ) : (
        <div className="mt-3 space-y-2">
          <div
            role="status"
            className={cn(
              'rounded-md border p-3 text-sm',
              isCorrect ? 'border-primary-100 bg-primary-50' : 'border-danger bg-danger-bg',
            )}
          >
            <p
              className={cn(
                'flex items-center gap-1.5 font-bold',
                isCorrect ? 'text-primary-700' : 'text-danger',
              )}
            >
              {isCorrect ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <XCircle className="h-4 w-4" aria-hidden="true" />
              )}
              {isCorrect ? 'Tepat!' : `Belum tepat. Jawaban: ${question.answer}.`}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              {question.explanation}
            </p>
          </div>
          <Button className="w-full" onClick={onNext}>
            {nextLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
