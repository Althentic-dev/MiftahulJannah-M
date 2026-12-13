import { expect, test } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

test('progres dan draft LKPD tetap tersimpan setelah reload', async ({ page }) => {
  await createProfile(page, 'Budi Santoso');

  await gotoRoute(page, '/belajar');
  await page.getByRole('button', { name: 'Tandai Selesai' }).first().click();
  await expect(page.getByRole('button', { name: 'Selesai' }).first()).toBeVisible();

  await page.reload();
  await expect(page.getByRole('button', { name: 'Selesai' }).first()).toBeVisible();

  await gotoRoute(page, '/lkpd/1');
  await page.getByLabel('Nama kelompok').fill('Kelompok Alpha');
  await page.getByLabel('Kelas/Tanggal').fill('IV / 13 Desember 2026');
  await page.getByRole('button', { name: 'Simpan Draft' }).click();
  await expect(page.getByText('Draft LKPD 1 tersimpan').first()).toBeVisible();

  await page.reload();
  await expect(page.getByLabel('Nama kelompok')).toHaveValue('Kelompok Alpha');
  await expect(page.getByText('Draft tersimpan', { exact: true })).toBeVisible();

  await gotoRoute(page, '/');
  await expect(page.getByText('Budi Santoso').first()).toBeVisible();
});
