import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { GlosariumPanel } from '@/features/refleksi/GlosariumPanel';

describe('GlosariumPanel', () => {
  it('menampilkan seluruh 10 istilah pada awalnya', () => {
    render(<GlosariumPanel />);
    expect(screen.getByText('10 dari 10 istilah')).toBeInTheDocument();
  });

  it('memfilter istilah secara realtime (case-insensitive)', async () => {
    const user = userEvent.setup();
    render(<GlosariumPanel />);

    await user.type(screen.getByRole('textbox', { name: 'Cari istilah glosarium' }), 'NORMA');

    expect(screen.getByText('Norma')).toBeInTheDocument();
    expect(screen.queryByText('Gotong royong')).not.toBeInTheDocument();
    expect(screen.getByText('1 dari 10 istilah')).toBeInTheDocument();
  });

  it('menampilkan empty state saat istilah tidak ditemukan', async () => {
    const user = userEvent.setup();
    render(<GlosariumPanel />);

    await user.type(screen.getByRole('textbox', { name: 'Cari istilah glosarium' }), 'zzzz');

    expect(screen.getByText('Istilah tidak ditemukan')).toBeInTheDocument();
    expect(screen.getByText('0 dari 10 istilah')).toBeInTheDocument();
  });
});
