import { Fragment, type ReactNode } from 'react';

function renderInline(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renderer teks sederhana untuk konten modul: `**tebal**`, `*miring*`, dan
 * baris baru (representasi <br> pada tabel modul).
 */
export function RichText({ text, className }: RichTextProps) {
  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 ? <br /> : null}
          {renderInline(line)}
        </Fragment>
      ))}
    </span>
  );
}
