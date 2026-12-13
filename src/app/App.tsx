import { HashRouter } from 'react-router-dom';
import { AppRoutes } from '@/app/routes';
import { ProfileProvider } from '@/features/home/ProfileProvider';
import { ToastProvider } from '@/components/ui/toast';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function App() {
  return (
    <HashRouter>
      <TooltipProvider delayDuration={200}>
        <ToastProvider>
          <ProfileProvider>
            <AppRoutes />
          </ProfileProvider>
        </ToastProvider>
      </TooltipProvider>
    </HashRouter>
  );
}
