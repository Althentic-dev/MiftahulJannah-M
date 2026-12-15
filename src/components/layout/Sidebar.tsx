import { NavLink } from 'react-router-dom';
import { CloudOff, GraduationCap, Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Brand } from '@/components/layout/Brand';
import { primaryNav, secondaryNav } from '@/components/layout/nav-items';
import { Badge } from '@/components/ui/badge';

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'flex min-h-touch items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
    isActive
      ? 'bg-primary-50 font-semibold text-primary-900'
      : 'text-ink-secondary hover:bg-subtle hover:text-ink',
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-[260px] shrink-0 flex-col border-r border-border bg-card px-4 py-5 lg:flex print:hidden">
      <Brand className="px-2" to="/beranda" />

      <nav aria-label="Navigasi utama" className="mt-6 flex flex-1 flex-col gap-1">
        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Belajar
        </p>
        {primaryNav.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
            <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}

        <p className="mt-4 px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Pendamping
        </p>
        {secondaryNav.map((item) => (
          <NavLink key={item.to} to={item.to} className={navLinkClass}>
            <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 space-y-3 rounded-lg border border-border bg-subtle p-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
          <p className="text-xs font-semibold text-ink">Belajar di mana saja</p>
        </div>
        <p className="text-xs leading-relaxed text-ink-secondary">
          Semua progresmu tersimpan di perangkat ini. Tidak perlu akun atau internet.
        </p>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="indigo">
            <GraduationCap className="h-3 w-3" aria-hidden="true" /> Kelas IV
          </Badge>
          <Badge variant="amber">
            <CloudOff className="h-3 w-3" aria-hidden="true" /> Offline siap
          </Badge>
        </div>
      </div>
    </aside>
  );
}
