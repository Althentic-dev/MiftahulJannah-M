import { expect, type Page } from '@playwright/test';

/** Navigasi hash-router tanpa kehilangan base path GitHub Pages. */
export async function gotoRoute(page: Page, route: string) {
  await page.goto(`./#${route}`);
  await expect(page.locator('main')).toBeVisible();
  await page.waitForTimeout(250);
}

export async function createProfile(page: Page, nama = 'Siti Rahma') {
  await gotoRoute(page, '/beranda');
  await page.getByRole('button', { name: 'Buat Profil' }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByLabel('Nama siswa').fill(nama);
  await dialog.getByLabel('No. absen').fill('12');
  await dialog.getByLabel('Kelas').fill('IV');
  await dialog.getByLabel('Nama kelompok').fill('Kelompok Gotong Royong');
  await dialog.getByLabel('Anggota kelompok').fill('Budi, Rina');
  await dialog.getByRole('button', { name: 'Buat Profil' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText(nama).first()).toBeVisible();
}
