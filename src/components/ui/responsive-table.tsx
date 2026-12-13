import { RichText } from '@/features/belajar/RichText';

interface ResponsiveTableProps {
  headers: string[];
  rows: string[][];
  label?: string;
}

/**
 * Tabel konten modul: tabel penuh di tablet/desktop, otomatis menjadi stacked
 * cards di mobile agar tidak pernah terjadi horizontal overflow.
 */
export function ResponsiveTable({ headers, rows, label }: ResponsiveTableProps) {
  return (
    <div className="w-full">
      <div className="grid gap-3 md:hidden">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="rounded-md border border-border bg-card p-3">
            {row.map((cell, cellIndex) => (
              <div
                key={cellIndex}
                className="border-b border-border py-1.5 last:border-0 first:pt-0 last:pb-0"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  {headers[cellIndex]}
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  <RichText text={cell} />
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-md border border-border md:block">
        <table className="w-full table-fixed border-collapse text-left text-sm">
          {label ? <caption className="sr-only">{label}</caption> : null}
          <thead className="bg-subtle">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="break-words px-3 py-2.5 font-display text-xs font-bold uppercase tracking-wide text-ink"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-border align-top">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="break-words px-3 py-2.5 leading-relaxed text-ink-secondary"
                  >
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
