import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { OfflineBanner } from '@/components/feedback/OfflineBanner';
import { PageSkeleton } from '@/components/feedback/LoadingSkeleton';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';

export function AppShell() {
  return (
    <div className="min-h-dvh bg-canvas">
      <OfflineBanner />
      <div className="flex">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Header />
          <main className="mx-auto w-full max-w-5xl px-4 pb-[calc(88px+var(--safe-bottom))] pt-4 md:px-6 md:pt-6 lg:pb-10 print:max-w-none print:p-0">
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
