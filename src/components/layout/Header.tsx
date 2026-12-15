import { NavLink } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Brand } from '@/components/layout/Brand';
import { primaryNav } from '@/components/layout/nav-items';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas pt-safe print:hidden">
      <div className="flex h-14 items-center gap-3 px-4 md:h-16 md:px-6">
        <div className="md:hidden">
          <Brand compact to="/beranda" />
        </div>
        <span className="hidden truncate font-display text-sm font-bold text-ink md:block lg:hidden">
          Harmoni Sekitar
        </span>

        <nav aria-label="Navigasi tablet" className="hidden items-center gap-1 md:flex lg:hidden">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex min-h-touch items-center gap-1.5 rounded-pill px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
                  isActive
                    ? 'bg-primary-50 font-semibold text-primary-900'
                    : 'text-ink-secondary hover:bg-subtle',
                )
              }
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label.split(' ')[0]}</span>
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Badge variant="terracotta" className="hidden sm:inline-flex">
            IPAS • Kelas IV
          </Badge>
          <Tooltip>
            <TooltipTrigger asChild>
              <NavLink
                to="/guru"
                aria-label="Buka Mode Guru"
                className={({ isActive }) =>
                  cn(
                    'inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
                    isActive && 'border-primary-100 bg-primary-50 text-primary-900',
                  )
                }
              >
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </NavLink>
            </TooltipTrigger>
            <TooltipContent>Mode Guru</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
