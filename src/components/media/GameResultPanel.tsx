import { Link } from 'react-router-dom';
import { Award, RotateCcw } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { StarRating } from '@/components/media/StarRating';
import type { GameRunResult } from '@/hooks/useGameResult';

interface GameResultPanelProps {
  result: GameRunResult;
  saving?: boolean;
  onReplay: () => void;
}

export function GameResultPanel({ result, saving, onReplay }: GameResultPanelProps) {
  const judul =
    result.stars === 3 ? 'Sempurna!' : result.stars > 0 ? 'Kerja bagus!' : 'Coba lagi, ya!';

  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-pill bg-accent-100 text-accent-700">
        <Award className="h-8 w-8" aria-hidden="true" />
      </span>
      <h3 className="font-display text-xl font-extrabold text-ink">{judul}</h3>
      <StarRating stars={result.stars} size={30} />
      <p className="text-sm text-ink-secondary">
        Skor {result.score} dari 100 • {result.correct} benar dari {result.total}
      </p>
      <p className="text-xs text-ink-muted" role="status" aria-live="polite">
        {saving ? 'Menyimpan bintang...' : 'Bintang terbaikmu tersimpan di perangkat ini.'}
      </p>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        <Button variant="accent" onClick={onReplay}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Main lagi
        </Button>
        <Link to="/media/bintang" className={buttonVariants({ variant: 'outline' })}>
          Lihat koleksi bintang
        </Link>
      </div>
    </div>
  );
}
