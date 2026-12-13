import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { ToastProvider } from '@/components/ui/toast';
import { Lkpd1Form } from '@/features/lkpd/Lkpd1Form';
import { Lkpd2Form } from '@/features/lkpd/Lkpd2Form';
import { ChoiceGroup } from '@/features/lkpd/components/ChoiceGroup';
import { MatchingPairs } from '@/features/lkpd/MatchingPairs';

vi.mock('@/features/home/ProfileProvider', () => ({
  useProfile: () => ({
    profileId: null,
    profile: undefined,
    profiles: [],
    isLoadingProfiles: false,
    setActiveProfile: vi.fn(),
  }),
}));

function renderWithToast(ui: ReactNode) {
  return render(<ToastProvider>{ui}</ToastProvider>);
}

describe('form LKPD', () => {
  it('LKPD 1 menampilkan pesan validasi saat dikumpulkan kosong', async () => {
    const user = userEvent.setup();
    renderWithToast(<Lkpd1Form initial={undefined} profile={undefined} />);

    await user.click(screen.getByRole('button', { name: 'Kumpulkan LKPD 1' }));

    expect(await screen.findByText('Nama kelompok wajib diisi.')).toBeInTheDocument();
    expect(await screen.findByText('Kelas/tanggal wajib diisi.')).toBeInTheDocument();
    expect((await screen.findAllByText('Pilih Alam atau Buatan.')).length).toBeGreaterThan(0);
  });

  it('LKPD 2 menampilkan pesan validasi saat dikumpulkan kosong', async () => {
    const user = userEvent.setup();
    renderWithToast(<Lkpd2Form initial={undefined} profile={undefined} />);

    await user.click(screen.getByRole('button', { name: 'Kumpulkan LKPD 2' }));

    expect(await screen.findByText('Nama kelompok wajib diisi.')).toBeInTheDocument();
    expect(await screen.findByText('Kelas/tanggal wajib diisi.')).toBeInTheDocument();
    expect((await screen.findAllByText('Pilih Asosiatif atau Disosiatif.')).length).toBe(4);
  });
});

describe('ChoiceGroup', () => {
  it('menampilkan opsi sebagai radio card yang dapat dipilih', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ChoiceGroup
        name="uji"
        legend="Pilih jenis"
        options={[
          { value: 'alam', label: 'Alam' },
          { value: 'buatan', label: 'Buatan' },
        ]}
        value={undefined}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByText('Alam'));

    expect(onChange).toHaveBeenCalledWith('alam');
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  it('menandai opsi yang sedang dipilih', () => {
    render(
      <ChoiceGroup
        name="uji"
        legend="Pilih jenis"
        options={[{ value: 'alam', label: 'Alam' }]}
        value="alam"
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByRole('radio', { name: 'Alam' })).toBeChecked();
  });
});

describe('MatchingPairs', () => {
  it('memasangkan kegiatan terpilih dengan dampak yang diketuk', async () => {
    const user = userEvent.setup();
    const onAssign = vi.fn();
    render(
      <MatchingPairs
        kegiatan={[
          { no: 1, teks: 'Kerja bakti desa' },
          { no: 2, teks: 'Membuang sampah sembarangan' },
        ]}
        dampak={[
          { kode: 'a', teks: 'Lingkungan kotor dan permusuhan' },
          { kode: 'b', teks: 'Lingkungan bersih dan rukun' },
        ]}
        assignments={{}}
        onAssign={onAssign}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Kerja bakti desa/ }));
    await user.click(screen.getByRole('button', { name: /Lingkungan bersih dan rukun/ }));

    expect(onAssign).toHaveBeenCalledWith(1, 'b');
  });

  it('menonaktifkan kartu dampak sebelum kegiatan dipilih', () => {
    render(
      <MatchingPairs
        kegiatan={[{ no: 1, teks: 'Kerja bakti' }]}
        dampak={[{ kode: 'a', teks: 'Dampak A' }]}
        assignments={{}}
        onAssign={vi.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: /Dampak A/ })).toBeDisabled();
  });
});
