import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test('landing page tampil di root dan quick menu mengarah ke halaman utama', async ({ page }) => {
  await gotoRoute(page, '/');

  await expect(page.getByRole('heading', { name: 'Siapa namamu, petualang?' })).toBeVisible();

  for (const label of [
    'Beranda',
    'Materi',
    'Petualangan Game',
    'Kuis Tantangan',
    'Evaluasi',
    'Koleksi Bintang',
    'Sertifikat',
  ]) {
    await expect(page.getByRole('link', { name: label })).toBeVisible();
  }
  await expect(page.getByRole('button', { name: 'Suara: mati' })).toBeVisible();

  await page.getByRole('link', { name: 'Materi' }).click();
  await expect(page.getByRole('heading', { name: 'Bahan Ajar Interaksi Sosial' })).toBeVisible();
});

test('mulai petualangan menyimpan dan memperbarui nama profil aktif', async ({ page }) => {
  await gotoRoute(page, '/');

  await page.getByLabel('Namamu').fill('Aisyah Putri');
  await page.getByRole('button', { name: 'Mulai Petualangan' }).click();
  await expect(page.getByRole('heading', { name: 'Halo, Aisyah Putri!' })).toBeVisible();

  await gotoRoute(page, '/');
  await expect(page.getByLabel('Namamu')).toHaveValue('Aisyah Putri');

  await page.getByLabel('Namamu').fill('Aisyah');
  await page.getByRole('button', { name: 'Mulai Petualangan' }).click();
  await expect(page.getByRole('heading', { name: 'Halo, Aisyah!' })).toBeVisible();
});
