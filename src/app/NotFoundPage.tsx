import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { EmptyState } from '@/components/feedback/EmptyState';
import { buttonVariants } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <EmptyState
      icon={Compass}
      title="Halaman tidak ditemukan"
      description="Sepertinya kamu tersesat di luar lingkungan sekitar. Yuk, kembali ke Beranda."
      action={
        <Link to="/beranda" className={buttonVariants({ variant: 'accent' })}>
          Kembali ke Beranda
        </Link>
      }
    />
  );
}
