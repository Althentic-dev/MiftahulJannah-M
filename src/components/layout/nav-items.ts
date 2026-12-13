import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  Home,
  NotebookPen,
  Settings,
  Target,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
}

export const primaryNav: NavItem[] = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/belajar', label: 'Belajar', icon: BookOpen },
  { to: '/lkpd', label: 'LKPD', icon: ClipboardList },
  { to: '/evaluasi', label: 'Evaluasi', icon: Target },
  { to: '/refleksi', label: 'Refleksi & Glosarium', icon: NotebookPen },
];

export const secondaryNav: NavItem[] = [
  { to: '/guru', label: 'Mode Guru', icon: GraduationCap },
  { to: '/pengaturan', label: 'Pengaturan', icon: Settings },
];
