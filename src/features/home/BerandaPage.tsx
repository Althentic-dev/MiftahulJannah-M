import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardList, ShieldCheck, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const quickLinks = [
  {
    to: '/belajar',
    icon: BookOpen,
    title: 'Belajar',
    description: 'Bahan ajar dan skenario Discovery Learning Pertemuan 1 & 2.',
    tone: 'bg-primary-50 text-primary-700',
  },
  {
    to: '/lkpd',
    icon: ClipboardList,
    title: 'LKPD Digital',
    description: 'Kerjakan LKPD 1, LKPD 2, dan studio poster LKPD 3.',
    tone: 'bg-accent-100 text-accent-700',
  },
  {
    to: '/evaluasi',
    icon: Target,
    title: 'Evaluasi',
    description: '10 soal pilihan ganda dan 2 soal uraian dengan riwayat nilai.',
    tone: 'bg-info-bg text-info',
  },
];

export default function BerandaPage() {
  return (
    <div className="space-y-6">
      <Card variant="hero" className="overflow-hidden">
        <CardHeader className="gap-3 p-6 sm:p-8">
          <Badge
            variant="terracotta"
            className="w-fit border-accent-200 bg-accent-100 text-accent-700"
          >
            IPAS • Kelas IV • Discovery Learning
          </Badge>
          <CardTitle className="text-[clamp(1.5rem,2.5vw,2.25rem)] font-extrabold leading-tight text-ink-inverse">
            Selamat datang di Harmoni Sekitar
          </CardTitle>
          <CardDescription className="max-w-2xl text-sm leading-relaxed text-accent-100 sm:text-base">
            Aplikasi pembelajaran interaktif tentang lingkungan sekitar dan interaksi sosial di
            masyarakat. Belajar, mengerjakan LKPD, dan evaluasi langsung dari perangkatmu.
          </CardDescription>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link to="/belajar" className={buttonVariants({ variant: 'accent' })}>
              Mulai Belajar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/lkpd"
              className={buttonVariants({
                variant: 'outline',
                className: 'border-primary-700 bg-transparent text-ink-inverse hover:bg-primary-700',
              })}
            >
              Buka LKPD
            </Link>
          </div>
        </CardHeader>
      </Card>

      <section aria-labelledby="cepat" className="space-y-3">
        <h2 id="cepat" className="font-display text-lg font-bold text-ink">
          Mulai dari mana?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) => (
            <Link key={item.to} to={item.to} className="group rounded-lg">
              <Card className="h-full transition-shadow group-hover:shadow-md">
                <CardHeader className="gap-2">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-md ${item.tone}`}>
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center gap-1 text-sm font-semibold text-primary-700">
                  Buka halaman
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Card variant="callout">
        <CardContent className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-center">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-card text-accent-600 shadow-sm">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-ink">Belajar aman, 100% lokal</p>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Semua progresmu tersimpan di perangkat ini. Tidak perlu akun, dan aplikasi tetap
              bisa dipakai saat sinyal lemah.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
