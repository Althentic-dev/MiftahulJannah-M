import { expect, test } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

test('progres, jawaban pemantik, dan profil tetap tersimpan setelah reload', async ({ page }) => {
  await createProfile(page, 'Budi Santoso');

  await gotoRoute(page, '/belajar');
  await page.getByRole('button', { name: 'Tandai Selesai' }).first().click();
  await expect(page.getByRole('button', { name: 'Selesai' }).first()).toBeVisible();

  await page.reload();
  await expect(page.getByRole('button', { name: 'Selesai' }).first()).toBeVisible();

  await gotoRoute(page, '/beranda');
  await page.getByLabel('Jawabanku').first().fill('Saya melihat sungai dan pasar.');
  await page.getByRole('button', { name: 'Simpan Jawaban' }).first().click();
  await expect(page.getByText('Jawaban pemantik tersimpan').first()).toBeVisible();

  await page.reload();
  await expect(page.getByLabel('Jawabanku').first()).toHaveValue('Saya melihat sungai dan pasar.');
  await expect(page.getByText('Budi Santoso').first()).toBeVisible();
});
