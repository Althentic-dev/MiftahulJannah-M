import { useRef, type ChangeEvent } from 'react';
import { FileJson, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FilePickerProps {
  id: string;
  onFile: (file: File) => void;
  accept?: string;
  label?: string;
  hint?: string;
  fileName?: string | null;
  onClear?: () => void;
  disabled?: boolean;
}

/**
 * Pemilih file kustom: input file asli disembunyikan dan diganti tombol serta
 * chip nama file bergaya aplikasi. Dialog pemilih file milik sistem operasi
 * tetap digunakan karena itu satu-satunya cara sah memilih file.
 */
export function FilePicker({
  id,
  onFile,
  accept,
  label = 'Pilih File',
  hint,
  fileName,
  onClear,
  disabled,
}: FilePickerProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onFile(file);
  }

  return (
    <div className="space-y-1.5">
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          {label}
        </Button>
        {fileName ? (
          <span className="flex min-w-0 items-center gap-1.5 rounded-pill bg-subtle px-3 py-1.5 text-xs font-medium text-ink">
            <FileJson className="h-3.5 w-3.5 shrink-0 text-primary-700" aria-hidden="true" />
            <span className="max-w-[16rem] truncate">{fileName}</span>
            {onClear ? (
              <button
                type="button"
                onClick={onClear}
                aria-label="Hapus file terpilih"
                className="inline-flex h-6 w-6 items-center justify-center rounded-pill text-ink-secondary transition-colors hover:bg-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </span>
        ) : null}
      </div>
      {hint ? <p className="text-xs leading-relaxed text-ink-muted">{hint}</p> : null}
    </div>
  );
}
