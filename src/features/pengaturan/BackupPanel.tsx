import { useState } from 'react';
import { Download, FileJson, Upload } from 'lucide-react';
import {
  BackupPayloadSchema,
  MAX_BACKUP_BYTES,
  downloadBackup,
  importBackup,
  type ImportMode,
  type ParsedBackupPayload,
} from '@/db/backup';
import { readJsonFile } from '@/lib/file';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ErrorState } from '@/components/feedback/ErrorState';
import { FilePicker } from '@/components/ui/file-picker';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/toast';

interface PendingImport {
  raw: unknown;
  summary: ParsedBackupPayload;
}

const RINGKASAN_LABEL: Record<keyof ParsedBackupPayload['data'], string> = {
  profiles: 'Profil',
  pemantikAnswers: 'Jawaban pemantik',
  pertemuanProgress: 'Progres pertemuan',
  evaluasiAttempts: 'Percobaan evaluasi',
  refleksiEntries: 'Refleksi',
  guruAssessments: 'Penilaian guru',
  gameProgress: 'Bintang media',
};

export function BackupPanel() {
  const { toast } = useToast();
  const [mode, setMode] = useState<ImportMode>('replace');
  const [pending, setPending] = useState<PendingImport | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  async function handleExport() {
    setIsBusy(true);
    try {
      const filename = await downloadBackup();
      toast({
        title: 'Backup berhasil diunduh',
        description: filename,
        variant: 'success',
      });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleFile(file: File) {
    setError(null);
    setPending(null);
    setFileName(file.name);
    if (file.size > MAX_BACKUP_BYTES) {
      setError('Ukuran file melebihi batas 5 MB. Pilih file backup yang lebih kecil.');
      return;
    }
    try {
      const raw = await readJsonFile(file);
      const parsed = BackupPayloadSchema.safeParse(raw);
      if (!parsed.success) {
        setError('File backup tidak valid. Pastikan file berasal dari aplikasi Harmoni Sekitar.');
        return;
      }
      setPending({ raw, summary: parsed.data });
    } catch (fileError) {
      setError(fileError instanceof Error ? fileError.message : 'Gagal membaca file.');
    }
  }

  async function handleImport() {
    if (!pending) return;
    setIsBusy(true);
    try {
      const summary = await importBackup(pending.raw, mode);
      const total = Object.values(summary.counts).reduce((sum, count) => sum + count, 0);
      toast({
        title: 'Data berhasil dipulihkan',
        description: `${total} baris data dimuat kembali${mode === 'replace' ? ' (data lama diganti).' : ' (digabung dengan data lama).'}`,
        variant: 'success',
      });
    } catch (importError) {
      setError(
        importError instanceof Error ? importError.message : 'Impor gagal. Coba lagi.',
      );
    } finally {
      setIsBusy(false);
    }
  }

  const ringkasan = pending
    ? (Object.keys(pending.summary.data) as (keyof ParsedBackupPayload['data'])[])
        .map((key) => ({
          label: RINGKASAN_LABEL[key],
          count: pending.summary.data[key].length,
        }))
        .filter((item) => item.count > 0)
    : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileJson className="h-4 w-4 text-primary-700" aria-hidden="true" />
          Cadangan Data (JSON)
        </CardTitle>
        <CardDescription>
          Ekspor seluruh data belajar ke satu file, lalu impor kembali di perangkat lain. Tidak
          perlu akun atau internet.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={handleExport} disabled={isBusy}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Ekspor Backup JSON
          </Button>
        </div>

        <div className="space-y-2 rounded-md border border-border p-3">
          <Label htmlFor="backup-file" className="flex items-center gap-2">
            <Upload className="h-4 w-4" aria-hidden="true" />
            Impor Backup JSON
          </Label>
          <FilePicker
            id="backup-file"
            accept="application/json,.json"
            onFile={(file) => void handleFile(file)}
            fileName={fileName}
            onClear={() => {
              setFileName(null);
              setPending(null);
              setError(null);
            }}
            label="Pilih File Backup"
            hint="File akan divalidasi dengan skema resmi sebelum data dimuat."
          />

          <div className="space-y-1.5">
            <Label htmlFor="backup-mode">Cara memulihkan</Label>
            <Select value={mode} onValueChange={(value) => setMode(value as ImportMode)}>
              <SelectTrigger id="backup-mode" className="sm:max-w-72" aria-label="Cara memulihkan data">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="replace">Ganti semua data lama</SelectItem>
                <SelectItem value="merge">Gabungkan dengan data lama</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {error ? (
          <ErrorState
            title="Impor belum berhasil"
            description={error}
            onRetry={() => setError(null)}
          />
        ) : null}
      </CardContent>

      <ConfirmDialog
        open={Boolean(pending)}
        onOpenChange={(open) => {
          if (!open) {
            setPending(null);
            setFileName(null);
          }
        }}
        title="Pulihkan data dari backup?"
        description={
          <div className="space-y-2">
            <p>
              Mode <strong>{mode === 'replace' ? 'ganti semua' : 'gabung'}</strong> akan
              diterapkan. Data yang ada saat ini{' '}
              {mode === 'replace' ? 'akan diganti' : 'tetap dipertahankan'}.
            </p>
            {ringkasan.length > 0 ? (
              <ul className="flex flex-wrap gap-1.5">
                {ringkasan.map((item) => (
                  <li key={item.label}>
                    <Badge variant="neutral">
                      {item.label}: {item.count}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p>File backup tidak berisi data siswa.</p>
            )}
          </div>
        }
        confirmLabel="Ya, pulihkan data"
        destructive={mode === 'replace'}
        onConfirm={handleImport}
      />
    </Card>
  );
}
