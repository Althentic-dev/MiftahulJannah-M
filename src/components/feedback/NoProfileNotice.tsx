import { Link } from 'react-router-dom';
import { UserRound } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { buttonVariants } from '@/components/ui/button';

export function NoProfileNotice({
  description = 'Buat atau pilih profil belajar di Beranda agar jawabanmu tersimpan di perangkat ini.',
}: {
  description?: string;
}) {
  return (
    <EmptyState
      icon={UserRound}
      title="Belum ada profil belajar"
      description={description}
      action={
        <Link to="/beranda" className={buttonVariants({ variant: 'accent' })}>
          Ke Beranda
        </Link>
      }
    />
  );
}
