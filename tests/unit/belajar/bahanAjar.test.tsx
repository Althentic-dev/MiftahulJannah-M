import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BahanAjarPanel } from '@/features/belajar/BahanAjarPanel';
import { RichText } from '@/features/belajar/RichText';

describe('Bahan Ajar', () => {
  it('menampilkan 5 unit bahan ajar dan rangkuman', () => {
    render(<BahanAjarPanel />);

    expect(
      screen.getByRole('button', { name: /Unit 1\s*Mengenal Lingkungan Sekitar Kita/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Unit 2\s*Interaksi Sosial di Masyarakat/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Unit 5\s*Aturan dan Norma di Lingkungan Masyarakat/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Rangkuman')).toBeInTheDocument();
  });

  it('merender teks tebal dan miring dari modul', () => {
    render(<RichText text={'**Asosiatif**\n*(mengarah pada persatuan)*'} />);

    expect(screen.getByText('Asosiatif').tagName).toBe('STRONG');
    expect(screen.getByText('(mengarah pada persatuan)').tagName).toBe('EM');
  });
});
