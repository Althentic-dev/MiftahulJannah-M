import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Gamepad2,
  GraduationCap,
  Home,
  Menu,
  NotebookPen,
  Settings,
  Target,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';

const items: Array<{
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
  center?: boolean;
}> = [
  { to: '/beranda', label: 'Beranda', icon: Home, end: true },
  { to: '/belajar', label: 'Belajar', icon: BookOpen },
  { to: '/media', label: 'Media', icon: Gamepad2, center: true },
  { to: '/evaluasi', label: 'Evaluasi', icon: Target },
];

const moreItems = [
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/refleksi', label: 'Refleksi & Glosarium', icon: NotebookPen },
  { to: '/guru', label: 'Mode Guru', icon: GraduationCap },
  { to: '/pengaturan', label: 'Pengaturan', icon: Settings },
];

export function BottomNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Navigasi utama mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-safe lg:hidden print:hidden"
      >
        <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center px-2">
          {items.map((item) =>
            item.center ? (
              <NavLink
                key={item.to}
                to={item.to}
                aria-label={item.label}
                className="flex min-h-touch flex-col items-center justify-center gap-0.5"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        'flex h-11 w-11 -translate-y-3 items-center justify-center rounded-pill bg-accent-600 text-ink-inverse shadow-lg transition-transform',
                        isActive && 'scale-105 bg-accent-700',
                      )}
                    >
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="-mt-2 text-[11px] font-semibold text-ink">{item.label}</span>
                  </>
                )}
              </NavLink>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-touch flex-col items-center justify-center gap-0.5 rounded-md text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600',
                    isActive ? 'text-primary-900' : 'text-ink-secondary',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={cn('h-5 w-5', isActive && 'text-primary-700')}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ),
          )}

          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger
              aria-label="Menu lainnya"
              className="flex min-h-touch flex-col items-center justify-center gap-0.5 rounded-md text-[11px] font-medium text-ink-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span>Lainnya</span>
            </DrawerTrigger>
            <DrawerContent side="bottom">
              <div className="p-5 pb-2 pr-16">
                <DrawerTitle className="font-display text-lg font-bold">Menu Lainnya</DrawerTitle>
                <DrawerDescription className="text-sm text-ink-secondary">
                  Refleksi, glosarium, mode guru, dan pengaturan aplikasi.
                </DrawerDescription>
              </div>
              <div className="grid gap-1 overflow-y-auto p-3 pb-[calc(1rem+var(--safe-bottom))]">
                {moreItems.map((item) => (
                  <DrawerClose key={item.to} asChild>
                    <Link
                      to={item.to}
                      className="flex min-h-touch items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-50">
                        <item.icon className="h-5 w-5 text-primary-700" aria-hidden="true" />
                      </span>
                      {item.label}
                    </Link>
                  </DrawerClose>
                ))}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </nav>
    </>
  );
}
