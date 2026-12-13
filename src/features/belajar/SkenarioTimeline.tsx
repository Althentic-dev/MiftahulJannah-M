import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Check, Clock3 } from 'lucide-react';
import type { SkenarioStep } from '@/data/modul/types';
import { getPertemuanProgress, setStepCompleted } from '@/db/repositories/progressRepo';
import { useProfile } from '@/features/home/ProfileProvider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/toast';
import { BelajarTimer } from '@/features/belajar/BelajarTimer';
import { cn } from '@/lib/cn';

interface SkenarioTimelineProps {
  pertemuan: 1 | 2;
  steps: SkenarioStep[];
}

export function SkenarioTimeline({ pertemuan, steps }: SkenarioTimelineProps) {
  const { profileId } = useProfile();
  const { toast } = useToast();
  const [savingStep, setSavingStep] = useState<string | null>(null);

  const progress = useLiveQuery(
    () => (profileId ? getPertemuanProgress(profileId, pertemuan) : undefined),
    [profileId, pertemuan],
  );

  const completed = new Set(progress?.completedStepIds ?? []);
  const total = steps.length;
  const done = steps.filter((step) => completed.has(step.id)).length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const totalMenit = steps.reduce((sum, step) => sum + step.waktuMenit, 0);

  async function toggleStep(stepId: string, checked: boolean) {
    if (!profileId) {
      toast({
        title: 'Buat profil dulu',
        description: 'Ceklis tahapan disimpan per profil belajar.',
        variant: 'warning',
      });
      return;
    }
    setSavingStep(stepId);
    try {
      await setStepCompleted(profileId, pertemuan, stepId, checked);
    } finally {
      setSavingStep(null);
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="font-display text-sm font-bold text-ink">
                Progres Pertemuan {pertemuan}
              </p>
              <p className="text-xs text-ink-secondary">
                {done} dari {total} tahapan • total {totalMenit} menit
              </p>
            </div>
            <BelajarTimer />
          </div>
          <Progress value={percent} aria-label={`Progres Pertemuan ${pertemuan}: ${percent}%`} />
          {!profileId ? (
            <p className="text-xs text-ink-muted">
              Buat profil di Beranda agar ceklis tahapan tersimpan.
            </p>
          ) : null}
        </CardContent>
      </Card>

      <ol className="relative space-y-3 border-l-2 border-border pl-4 sm:pl-6">
        {steps.map((step, index) => {
          const isDone = completed.has(step.id);
          const isInti = step.tahapan.startsWith('Inti');
          return (
            <li key={step.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -left-[26px] top-4 flex h-4 w-4 items-center justify-center rounded-pill border-2 sm:-left-[34px]',
                  isDone
                    ? 'border-accent-600 bg-accent-600'
                    : 'border-border-strong bg-canvas',
                )}
              >
                {isDone ? <Check className="h-2.5 w-2.5 text-white" /> : null}
              </span>
              <Card className={cn(isDone && 'border-primary-100')}>
                <CardContent className="space-y-2 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        isInti ? 'indigo' : step.tahapan === 'Pendahuluan' ? 'terracotta' : 'neutral'
                      }
                    >
                      {step.tahapan}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                      <Clock3 className="h-3 w-3" aria-hidden="true" />
                      {step.waktuMenit} menit
                    </span>
                    <span className="text-xs text-ink-muted">Langkah {index + 1}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary">{step.deskripsi}</p>
                  <Button
                    size="sm"
                    variant={isDone ? 'secondary' : 'outline'}
                    aria-pressed={isDone}
                    disabled={savingStep === step.id}
                    onClick={() => toggleStep(step.id, !isDone)}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {isDone ? 'Selesai' : 'Tandai Selesai'}
                  </Button>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
