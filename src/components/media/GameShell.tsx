import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GameResultPanel } from '@/components/media/GameResultPanel';
import type { GameRunResult } from '@/hooks/useGameResult';

interface GameShellProps {
  title: string;
  description: string;
  children: ReactNode;
  result: GameRunResult | null;
  saving?: boolean;
  onReplay: () => void;
}

/** Kerangka konsisten untuk seluruh mini-game Media Digital. */
export function GameShell({
  title,
  description,
  children,
  result,
  saving,
  onReplay,
}: GameShellProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/media"
          className="inline-flex min-h-touch items-center gap-1.5 rounded-md text-sm font-semibold text-primary-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Media Digital
        </Link>
        <Badge variant="terracotta">Mini-game</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {result ? (
            <GameResultPanel result={result} saving={saving} onReplay={onReplay} />
          ) : (
            children
          )}
        </CardContent>
      </Card>
    </div>
  );
}
