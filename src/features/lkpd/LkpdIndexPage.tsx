import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, FilePenLine, Palette } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/layout/PageHeader';

const lkpdItems = [
  {
    to: '/lkpd/1',
    icon: ClipboardList,
    title: 'LKPD 1',
    subtitle: 'Mengamati Lingkungan & Interaksi',
    description: 'Kelompokkan komponen lingkungan, catat observasi interaksi, dan jawab analisis.',
    badge: 'Wajib',
    variant: 'indigo' as const,
  },
  {
    to: '/lkpd/2',
    icon: FilePenLine,
    title: 'LKPD 2',
    subtitle: 'Bentuk Interaksi & Musyawarah',
    description: 'Identifikasi interaksi asosiatif/disosiatif, hubungkan dampak, dan simulasi musyawarah.',
    badge: 'Wajib',
    variant: 'indigo' as const,
  },
  {
    to: '/lkpd/3',
    icon: Palette,
    title: 'LKPD 3',
    subtitle: 'Studio Poster Gotong Royong',
    description: 'Buat poster digital, tulis slogan ajakan, dan nilai karyamu dengan rubrik.',
    badge: 'Pengayaan',
    variant: 'terracotta' as const,
  },
];

export default function LkpdIndexPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Lembar Kerja Peserta Didik"
        title="LKPD Digital"
        description="Kerjakan lembar kerja langsung di layar. Progres tersimpan otomatis di perangkat ini."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lkpdItems.map((item) => (
          <Link key={item.to} to={item.to} className="group rounded-lg">
            <Card className="h-full transition-shadow group-hover:shadow-md">
              <CardHeader className="gap-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Badge variant={item.variant}>{item.badge}</Badge>
                </div>
                <CardTitle>{item.title}</CardTitle>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">
                  {item.subtitle}
                </p>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-1 text-sm font-semibold text-primary-700">
                Buka LKPD
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
