import { useLiveQuery } from 'dexie-react-hooks';
import { History } from 'lucide-react';
import { listEvaluasiAttempts } from '@/db/repositories/evaluasiRepo';
import { formatTanggal } from '@/lib/id';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';

export function EvaluasiHistory({ profileId }: { profileId: string }) {
  const attempts = useLiveQuery(() => listEvaluasiAttempts(profileId), [profileId]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-4 w-4 text-primary-700" aria-hidden="true" />
          Riwayat Evaluasi
        </CardTitle>
        <CardDescription>Semua percobaan evaluasi tersimpan di perangkat ini.</CardDescription>
      </CardHeader>
      <CardContent>
        {!attempts ? (
          <Skeleton className="h-20 w-full" />
        ) : attempts.length === 0 ? (
          <EmptyState
            icon={History}
            title="Belum ada percobaan"
            description="Kerjakan evaluasi di atas; hasilnya akan muncul di sini."
          />
        ) : (
          <ul className="space-y-2">
            {attempts.map((attempt) => (
              <li
                key={attempt.id}
                className="flex flex-wrap items-center gap-2 rounded-md border border-border p-3 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">
                    {attempt.nama} • Absen {attempt.noAbsen}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    {formatTanggal(attempt.submittedAt)} • {attempt.hariTanggal}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="indigo">PG {attempt.skorPG}/80</Badge>
                  <Badge variant="terracotta">
                    Uraian {attempt.skorUraian.soal1 + attempt.skorUraian.soal2}/20
                  </Badge>
                  <Badge variant="neutral">Akhir {attempt.nilaiAkhir}/100</Badge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
