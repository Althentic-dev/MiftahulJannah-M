import { Volume2, VolumeX } from 'lucide-react';
import { useGameSound } from '@/hooks/useGameSound';
import { Button } from '@/components/ui/button';

export function SoundToggle() {
  const { enabled, toggle } = useGameSound();

  return (
    <Button variant="outline" size="sm" aria-pressed={enabled} onClick={toggle}>
      {enabled ? (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4" aria-hidden="true" />
      )}
      {enabled ? 'Suara aktif' : 'Suara mati'}
    </Button>
  );
}
