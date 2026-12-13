import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { NumberStepper } from '@/components/ui/number-stepper';
import { StarRating } from '@/components/media/StarRating';

describe('NumberStepper', () => {
  it('menaikkan dan menurunkan nilai lewat tombol kustom', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberStepper id="skor" label="Skor" value={5} onChange={onChange} min={0} max={10} />);

    await user.click(screen.getByRole('button', { name: 'Tambah Skor' }));
    expect(onChange).toHaveBeenCalledWith(6);

    await user.click(screen.getByRole('button', { name: 'Kurangi Skor' }));
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('menonaktifkan tombol pada batas min dan max', () => {
    const { rerender } = render(
      <NumberStepper id="skor" label="Skor" value={10} onChange={vi.fn()} min={0} max={10} />,
    );
    expect(screen.getByRole('button', { name: 'Tambah Skor' })).toBeDisabled();

    rerender(
      <NumberStepper id="skor" label="Skor" value={0} onChange={vi.fn()} min={0} max={10} />,
    );
    expect(screen.getByRole('button', { name: 'Kurangi Skor' })).toBeDisabled();
  });
});

describe('StarRating', () => {
  it('mengumumkan jumlah bintang ke screen reader', () => {
    render(<StarRating stars={2} />);
    expect(screen.getByRole('img', { name: '2 dari 3 bintang' })).toBeInTheDocument();
  });

  it('membatasi nilai di luar rentang', () => {
    render(<StarRating stars={9} max={3} />);
    expect(screen.getByRole('img', { name: '3 dari 3 bintang' })).toBeInTheDocument();
  });
});
