import { BookOpen, Gamepad2, GraduationCap, Home, NotebookPen, Settings, Target } from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
}

export const primaryNav: NavItem[] = [
  { to: '/beranda', label: 'Beranda', icon: Home, end: true },
  { to: '/belajar', label: 'Belajar', icon: BookOpen },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/media', label: 'Media Digital', icon: Gamepad2 },
  { to: '/evaluasi', label: 'Evaluasi', icon: Target },
  { to: '/refleksi', label: 'Refleksi & Glosarium', icon: NotebookPen },
];

export const secondaryNav: NavItem[] = [
  { to: '/guru', label: 'Mode Guru', icon: GraduationCap },
  { to: '/pengaturan', label: 'Pengaturan', icon: Settings },
];
