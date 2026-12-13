import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import NotFoundPage from '@/app/NotFoundPage';

const BerandaPage = lazy(() => import('@/features/home/BerandaPage'));
const BelajarPage = lazy(() => import('@/features/belajar/BelajarPage'));
const LkpdIndexPage = lazy(() => import('@/features/lkpd/LkpdIndexPage'));
const Lkpd1Page = lazy(() => import('@/features/lkpd/Lkpd1Page'));
const Lkpd2Page = lazy(() => import('@/features/lkpd/Lkpd2Page'));
const Lkpd3Page = lazy(() => import('@/features/lkpd/Lkpd3Page'));
const EvaluasiPage = lazy(() => import('@/features/evaluasi/EvaluasiPage'));
const RefleksiPage = lazy(() => import('@/features/refleksi/RefleksiPage'));
const GuruPage = lazy(() => import('@/features/guru/GuruPage'));
const PengaturanPage = lazy(() => import('@/features/pengaturan/PengaturanPage'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<BerandaPage />} />
        <Route path="belajar" element={<BelajarPage />} />
        <Route path="lkpd">
          <Route index element={<LkpdIndexPage />} />
          <Route path="1" element={<Lkpd1Page />} />
          <Route path="2" element={<Lkpd2Page />} />
          <Route path="3" element={<Lkpd3Page />} />
        </Route>
        <Route path="evaluasi" element={<EvaluasiPage />} />
        <Route path="refleksi" element={<RefleksiPage />} />
        <Route path="guru" element={<GuruPage />} />
        <Route path="pengaturan" element={<PengaturanPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
