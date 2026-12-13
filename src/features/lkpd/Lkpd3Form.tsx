import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Controller, useForm, useWatch, type DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Check,
  Download,
  Eraser,
  Paintbrush,
  Palette,
  Save,
  Undo2,
} from 'lucide-react';
import { lkpd3 } from '@/data/modul';
import type { Lkpd3Poster, StudentProfile } from '@/db/database';
import { saveLkpd3 } from '@/db/repositories/lkpdRepo';
import { hitungNilaiPoster } from '@/lib/scoring';
import { nowIso } from '@/lib/id';
import { useProfile } from '@/features/home/ProfileProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/components/ui/toast';
import { cn } from '@/lib/cn';

const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 1200;

const PALETTE = [
  { value: '#312E81', label: 'Deep Indigo' },
  { value: '#EA580C', label: 'Warm Terracotta' },
  { value: '#D97706', label: 'Amber' },
  { value: '#0284C7', label: 'Cerulean' },
  { value: '#DC2626', label: 'Crimson' },
  { value: '#7C3AED', label: 'Violet' },
  { value: '#DB2777', label: 'Pink' },
  { value: '#1E1B2E', label: 'Hitam' },
  { value: '#FFFFFF', label: 'Putih' },
];

const BRUSHES = [
  { value: 4, label: 'Kuas tipis', dot: 4 },
  { value: 10, label: 'Kuas sedang', dot: 8 },
  { value: 20, label: 'Kuas tebal', dot: 14 },
];

const SKALA_KEYS = ['kesesuaianTema', 'kreativitasKerapian', 'sloganSkor'] as const;

const skalaSchema = z.enum(['1', '2', '3', '4'], { error: 'Pilih skor 1–4.' });

const posterSchema = z.object({
  namaSiswa: z.string().trim().min(1, 'Nama siswa wajib diisi.'),
  kelasTanggal: z.string().trim().min(1, 'Kelas/tanggal wajib diisi.'),
  slogan: z
    .string()
    .trim()
    .min(3, 'Tulis slogan ajakanmu (minimal 3 karakter).')
    .max(140, 'Slogan maksimal 140 karakter.'),
  selfAssessment: z.object({
    kesesuaianTema: skalaSchema,
    kreativitasKerapian: skalaSchema,
    sloganSkor: skalaSchema,
  }),
});

type PosterFormValues = z.infer<typeof posterSchema>;

function buildDefaultValues(
  saved: Lkpd3Poster | undefined,
  profile: StudentProfile | undefined,
): DefaultValues<PosterFormValues> {
  return {
    namaSiswa: saved?.namaSiswa ?? profile?.namaSiswa ?? '',
    kelasTanggal: saved?.kelasTanggal ?? '',
    slogan: saved?.slogan ?? '',
    selfAssessment: {
      kesesuaianTema: saved ? (String(saved.selfAssessment.kesesuaianTema) as '1' | '2' | '3' | '4') : undefined,
      kreativitasKerapian: saved ? (String(saved.selfAssessment.kreativitasKerapian) as '1' | '2' | '3' | '4') : undefined,
      sloganSkor: saved ? (String(saved.selfAssessment.sloganSkor) as '1' | '2' | '3' | '4') : undefined,
    },
  };
}

const SKOR_LABEL: Record<number, { label: string; deskripsiKey: 'sangatBaik' | 'baik' | 'cukup' | 'perluBimbingan' }> = {
  4: { label: 'Sangat Baik', deskripsiKey: 'sangatBaik' },
  3: { label: 'Baik', deskripsiKey: 'baik' },
  2: { label: 'Cukup', deskripsiKey: 'cukup' },
  1: { label: 'Perlu Bimbingan', deskripsiKey: 'perluBimbingan' },
};

interface Lkpd3FormProps {
  initial: Lkpd3Poster | undefined;
  profile: StudentProfile | undefined;
}

export function Lkpd3Form({ initial, profile }: Lkpd3FormProps) {
  const { profileId } = useProfile();
  const { toast } = useToast();
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const initialImageRef = useRef(initial?.imageDataUrl);

  const [color, setColor] = useState(PALETTE[0].value);
  const [brush, setBrush] = useState(BRUSHES[1].value);
  const [history, setHistory] = useState<string[]>([]);
  const [hasContent, setHasContent] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PosterFormValues>({
    resolver: zodResolver(posterSchema),
    defaultValues: buildDefaultValues(initial, profile),
  });

  const watchedAssessment = useWatch({ control, name: 'selfAssessment' });
  const previewNilai = hitungNilaiPoster({
    kesesuaianTema: Number(watchedAssessment?.kesesuaianTema) || 0,
    kreativitasKerapian: Number(watchedAssessment?.kreativitasKerapian) || 0,
    sloganSkor: Number(watchedAssessment?.sloganSkor) || 0,
  });

  useEffect(() => {
    const canvas = canvasEl;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const imageDataUrl = initialImageRef.current;
    if (!imageDataUrl) return;

    const image = new Image();
    image.onload = () => {
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      setHasContent(true);
    };
    image.src = imageDataUrl;
  }, [canvasEl]);

  function getPoint(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    setHistory((prev) => [...prev.slice(-19), canvas.toDataURL()]);

    drawingRef.current = true;
    const point = getPoint(event);
    lastPointRef.current = point;

    ctx.beginPath();
    ctx.arc(point.x, point.y, brush / 2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const canvas = event.currentTarget;
    const ctx = canvas.getContext('2d');
    const lastPoint = lastPointRef.current;
    if (!ctx || !lastPoint) return;

    const point = getPoint(event);
    ctx.strokeStyle = color;
    ctx.lineWidth = brush;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPointRef.current = point;
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLCanvasElement>) {
    drawingRef.current = false;
    lastPointRef.current = null;
    setHasContent(true);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleUndo() {
    const canvas = canvasEl;
    if (history.length === 0 || !canvas) return;
    const dataUrl = history[history.length - 1];
    setHistory(history.slice(0, -1));

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const image = new Image();
    image.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0);
    };
    image.src = dataUrl;
  }

  function handleClear() {
    const canvas = canvasEl;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    setHistory((prev) => [...prev.slice(-19), canvas.toDataURL()]);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHasContent(false);
  }

  function handleExportPng() {
    const canvas = canvasEl;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `poster-gotong-royong-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast({ title: 'Poster diunduh sebagai PNG', variant: 'success' });
  }

  const onSubmit = handleSubmit(async (values) => {
    const canvas = canvasEl;
    if (!canvas) return;
    if (!hasContent) {
      toast({
        title: 'Kanvas masih kosong',
        description: 'Gambarkan postermu dulu sebelum menyimpan.',
        variant: 'warning',
      });
      return;
    }
    if (!profileId) {
      toast({ title: 'Buat profil dulu', variant: 'warning' });
      return;
    }

    const selfAssessment = {
      kesesuaianTema: Number(values.selfAssessment.kesesuaianTema) as 1 | 2 | 3 | 4,
      kreativitasKerapian: Number(values.selfAssessment.kreativitasKerapian) as 1 | 2 | 3 | 4,
      sloganSkor: Number(values.selfAssessment.sloganSkor) as 1 | 2 | 3 | 4,
    };

    await saveLkpd3({
      id: `lkpd3_${profileId}`,
      profileId,
      namaSiswa: values.namaSiswa,
      kelasTanggal: values.kelasTanggal,
      slogan: values.slogan,
      imageDataUrl: canvas.toDataURL('image/png'),
      selfAssessment,
      nilaiPoster: hitungNilaiPoster(selfAssessment),
      updatedAt: nowIso(),
    });

    toast({
      title: 'Poster tersimpan!',
      description: `Nilai rubrik mandiri: ${hitungNilaiPoster(selfAssessment)}.`,
      variant: 'success',
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Kanvas Poster
          </CardTitle>
          <CardDescription>
            Gambar dengan jari, mouse, atau stylus. Halaman hanya menggulir di area di luar kanvas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Pilih warna" className="flex flex-wrap gap-1.5">
              {PALETTE.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-label={`Warna ${item.label}`}
                  aria-pressed={color === item.value}
                  onClick={() => setColor(item.value)}
                  className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-pill border-2 shadow-sm transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 focus-visible:ring-offset-2',
                    color === item.value
                      ? 'scale-105 border-primary-900'
                      : 'border-border hover:scale-105',
                  )}
                  style={{ backgroundColor: item.value }}
                >
                  {color === item.value ? (
                    <Check
                      className={cn(
                        'h-5 w-5',
                        item.value === '#FFFFFF' || item.value === '#FFEDD5'
                          ? 'text-primary-900'
                          : 'text-white',
                      )}
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              ))}
            </div>

            <div role="group" aria-label="Ukuran kuas" className="flex gap-1">
              {BRUSHES.map((item) => (
                <Button
                  key={item.value}
                  type="button"
                  size="icon"
                  variant={brush === item.value ? 'primary' : 'outline'}
                  aria-label={item.label}
                  aria-pressed={brush === item.value}
                  onClick={() => setBrush(item.value)}
                >
                  <span
                    className="rounded-pill bg-current"
                    style={{ width: item.dot, height: item.dot }}
                    aria-hidden="true"
                  />
                </Button>
              ))}
            </div>

            <div className="ml-auto flex gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label="Undo goresan"
                    onClick={handleUndo}
                    disabled={history.length === 0}
                  >
                    <Undo2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Undo</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label="Hapus seluruh kanvas"
                    onClick={() => setClearOpen(true)}
                  >
                    <Eraser className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Hapus kanvas</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label="Unduh poster sebagai PNG"
                    onClick={handleExportPng}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Unduh PNG</TooltipContent>
              </Tooltip>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl overflow-hidden rounded-md border-2 border-border-strong bg-card shadow-sm">
            <canvas
              ref={setCanvasEl}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              aria-label="Kanvas poster digital. Gambar ajakan gotong royong di sini."
              className="block h-auto w-full cursor-crosshair touch-none bg-card"
            >
              Gambar postermu di sini.
            </canvas>
          </div>
          <p className="text-center text-xs text-ink-muted">
            {hasContent ? 'Karyamu siap disimpan.' : 'Kanvas masih kosong — mulai menggambar!'}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Identitas & Slogan</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={lkpd3.identitas.namaSiswa}
            htmlFor="poster-nama"
            required
            error={errors.namaSiswa?.message}
          >
            <Input
              id="poster-nama"
              placeholder="Nama lengkap"
              {...register('namaSiswa')}
            />
          </FormField>
          <FormField
            label={lkpd3.identitas.kelasTanggal}
            htmlFor="poster-kelas"
            required
            error={errors.kelasTanggal?.message}
          >
            <Input
              id="poster-kelas"
              placeholder={`${lkpd3.identitas.kelasTanggalPlaceholder} 13 Desember 2026`}
              {...register('kelasTanggal')}
            />
          </FormField>
          <div className="sm:col-span-2">
            <FormField
              label={lkpd3.sloganLabel}
              htmlFor="poster-slogan"
              required
              hint="Singkat, jelas, dan mengajak berbuat baik. Maksimal 140 karakter."
              error={errors.slogan?.message}
            >
              <Input
                id="poster-slogan"
                placeholder="Contoh: Gotong royong, lingkungan bersih!"
                maxLength={140}
                {...register('slogan')}
              />
            </FormField>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Paintbrush className="h-4 w-4 text-accent-600" aria-hidden="true" />
            {lkpd3.rubrik.judul}
          </CardTitle>
          <CardDescription>
            Nilai dirimu dengan jujur. Skor maksimal 12; {lkpd3.rubrik.rumus}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {lkpd3.rubrik.baris.map((kriteria, index) => {
            const key = SKALA_KEYS[index];
            return (
              <Controller
                key={key}
                control={control}
                name={`selfAssessment.${key}`}
                render={({ field, fieldState }) => {
                  const skor = field.value ? Number(field.value) : undefined;
                  const info = skor ? SKOR_LABEL[skor] : undefined;
                  return (
                    <div className="space-y-1.5 rounded-md border border-border p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">{kriteria.kriteria}</p>
                        <Select
                          value={field.value ?? undefined}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            className="w-full sm:w-52"
                            aria-label={`Skor untuk ${kriteria.kriteria}`}
                          >
                            <SelectValue placeholder="Pilih skor" />
                          </SelectTrigger>
                          <SelectContent>
                            {[4, 3, 2, 1].map((nilai) => (
                              <SelectItem key={nilai} value={String(nilai)}>
                                {nilai} • {SKOR_LABEL[nilai].label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <p className="text-xs leading-relaxed text-ink-secondary">
                        {info
                          ? kriteria[info.deskripsiKey]
                          : 'Pilih skor 4 (Sangat Baik) sampai 1 (Perlu Bimbingan).'}
                      </p>
                      {fieldState.error ? (
                        <p role="alert" className="text-xs font-medium text-danger">
                          {fieldState.error.message}
                        </p>
                      ) : null}
                    </div>
                  );
                }}
              />
            );
          })}

          <div className="rounded-md bg-primary-50 p-3">
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-primary-900">
              <span>Pratinjau nilai rubrik</span>
              <span>{previewNilai} / 100</span>
            </div>
            <Progress
              value={previewNilai}
              className="mt-2 bg-primary-100"
              indicatorClassName="bg-primary-700"
              aria-label={`Pratinjau nilai rubrik ${previewNilai}`}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={handleExportPng}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Unduh PNG
        </Button>
        <Button type="submit" variant="accent" disabled={isSubmitting}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan Karya
        </Button>
      </div>

      <ConfirmDialog
        open={clearOpen}
        onOpenChange={setClearOpen}
        title="Hapus seluruh gambar?"
        description="Semua goresan di kanvas akan hilang. Kamu masih bisa menekan Undo setelahnya."
        confirmLabel="Ya, hapus kanvas"
        onConfirm={handleClear}
      />
    </form>
  );
}
