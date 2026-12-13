import { useState } from 'react';
import {
  BookOpen,
  Handshake,
  HeartHandshake,
  Scale,
  Trees,
  Users,
} from 'lucide-react';
import { bahanAjar, rangkuman } from '@/data/modul';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { BahanAjarBlockView } from '@/features/belajar/BahanAjarBlockView';

const unitIcons = [Trees, Users, Handshake, HeartHandshake, Scale];

export function BahanAjarPanel() {
  const [openUnits, setOpenUnits] = useState<string[]>([bahanAjar[0]?.id ?? '']);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-5">
          <Accordion
            type="multiple"
            value={openUnits}
            onValueChange={setOpenUnits}
            className="w-full"
          >
            {bahanAjar.map((unit, index) => {
              const Icon = unitIcons[index] ?? BookOpen;
              return (
                <AccordionItem key={unit.id} value={unit.id} className="last:border-b-0">
                  <AccordionTrigger>
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 text-left">
                        <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                          Unit {unit.nomor}
                        </span>
                        <span className="block">{unit.judul}</span>
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 sm:pl-12">
                    {unit.blocks.map((block, blockIndex) => (
                      <BahanAjarBlockView key={blockIndex} block={block} />
                    ))}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>

      <Card variant="callout">
        <CardContent className="space-y-2 pt-5">
          <Badge variant="terracotta">Rangkuman</Badge>
          <p className="text-sm leading-relaxed text-ink sm:text-base">{rangkuman}</p>
        </CardContent>
      </Card>
    </div>
  );
}
