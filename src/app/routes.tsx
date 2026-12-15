import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import NotFoundPage from '@/app/NotFoundPage';

const LandingPage = lazy(() => import('@/features/landing/LandingPage'));
const BerandaPage = lazy(() => import('@/features/home/BerandaPage'));
const BelajarPage = lazy(() => import('@/features/belajar/BelajarPage'));
const MateriPage = lazy(() => import('@/features/belajar/MateriPage'));
const MediaHubPage = lazy(() => import('@/features/media/MediaHubPage'));
const MatchingGamePage = lazy(() => import('@/features/media/MatchingGamePage'));
const WheelGamePage = lazy(() => import('@/features/media/WheelGamePage'));
const DetectiveGamePage = lazy(() => import('@/features/media/DetectiveGamePage'));
const QuizGamePage = lazy(() => import('@/features/media/QuizGamePage'));
const StarCollectionPage = lazy(() => import('@/features/media/StarCollectionPage'));
const CertificatePage = lazy(() => import('@/features/media/CertificatePage'));
const EvaluasiPage = lazy(() => import('@/features/evaluasi/EvaluasiPage'));
const RefleksiPage = lazy(() => import('@/features/refleksi/RefleksiPage'));
const GuruPage = lazy(() => import('@/features/guru/GuruPage'));
const PengaturanPage = lazy(() => import('@/features/pengaturan/PengaturanPage'));

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<AppShell />}>
        <Route path="beranda" element={<BerandaPage />} />
        <Route path="belajar" element={<BelajarPage />} />
        <Route path="materi" element={<MateriPage />} />
        <Route path="media">
          <Route index element={<MediaHubPage />} />
          <Route path="game/matching" element={<MatchingGamePage />} />
          <Route path="game/wheel" element={<WheelGamePage />} />
          <Route path="game/detective" element={<DetectiveGamePage />} />
          <Route path="kuis" element={<QuizGamePage />} />
          <Route path="bintang" element={<StarCollectionPage />} />
          <Route path="sertifikat" element={<CertificatePage />} />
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
