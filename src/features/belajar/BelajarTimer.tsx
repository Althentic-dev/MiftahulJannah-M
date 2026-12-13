import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Timer belajar sederhana (mulai/jeda/reset) tanpa penyimpanan. */
export function BelajarTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const label = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(
    seconds % 60,
  ).padStart(2, '0')}`;

  return (
    <div className="flex items-center gap-1 rounded-pill border border-border bg-card py-0.5 pl-3">
      <Timer className="h-4 w-4 text-primary-700" aria-hidden="true" />
      <span
        aria-live="polite"
        aria-label={`Timer belajar ${label}`}
        className="min-w-[52px] text-center font-mono text-sm font-semibold tabular-nums text-ink"
      >
        {label}
      </span>
      <Button
        size="icon"
        variant={running ? 'secondary' : 'accent'}
        aria-label={running ? 'Jeda timer' : 'Mulai timer'}
        onClick={() => setRunning((value) => !value)}
      >
        {running ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
      </Button>
      <Button
        size="icon"
        variant="ghost"
        aria-label="Reset timer"
        onClick={() => {
          setRunning(false);
          setSeconds(0);
        }}
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
