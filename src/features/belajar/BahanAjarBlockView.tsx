import type { BahanAjarBlock } from '@/data/modul/types';
import { RichText } from '@/features/belajar/RichText';
import { ResponsiveTable } from '@/components/ui/responsive-table';

export function BahanAjarBlockView({ block }: { block: BahanAjarBlock }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
          <RichText text={block.text} />
        </p>
      );
    case 'table':
      return <ResponsiveTable headers={block.headers} rows={block.rows} />;
    case 'list':
      return (
        <ul className="space-y-2.5">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-2 text-sm leading-relaxed text-ink-secondary">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-accent-600" aria-hidden="true" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case 'callout':
      return (
        <div className="rounded-md border-l-4 border-l-accent-600 bg-accent-50 p-4 text-sm leading-relaxed text-ink">
          <RichText text={block.text} />
        </div>
      );
    default:
      return null;
  }
}
