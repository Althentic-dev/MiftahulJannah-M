import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center gap-2 border-b border-warning bg-warning-bg px-4 py-2 text-center text-xs font-medium text-ink sm:text-sm print:hidden"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
      <span>
        Mode Offline Aktif. Semua tugasmu tetap tersimpan aman di perangkat ini.
      </span>
    </div>
  );
}
