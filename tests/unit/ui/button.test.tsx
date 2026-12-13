import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('merender tombol dengan label teks', () => {
    render(<Button>Simpan</Button>);
    expect(screen.getByRole('button', { name: 'Simpan' })).toBeInTheDocument();
  });

  it('memanggil handler saat diklik', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Klik aku</Button>);

    await user.click(screen.getByRole('button', { name: 'Klik aku' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('tidak memanggil handler saat disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Nonaktif
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Nonaktif' }));

    expect(onClick).not.toHaveBeenCalled();
  });
});
