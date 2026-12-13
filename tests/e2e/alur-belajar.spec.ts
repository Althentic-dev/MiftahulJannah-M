import { expect, test } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

test.describe.configure({ timeout: 120_000 });

test('alur belajar lengkap: profil, bahan ajar, dan evaluasi', async ({ page }) => {
  await createProfile(page);

  // --- Belajar: bahan ajar & checklist discovery ---
  await gotoRoute(page, '/belajar');
  await expect(page.getByRole('heading', { name: 'Tujuan Pembelajaran' })).toBeVisible();

  await page.getByRole('tab', { name: 'Bahan Ajar' }).click();
  await expect(page.getByRole('button', { name: /Unit 1/ })).toBeVisible();

  await page.getByRole('tab', { name: 'Pertemuan 1' }).click();
  await page.getByRole('button', { name: 'Tandai Selesai' }).first().click();
  await expect(page.getByRole('button', { name: 'Selesai' }).first()).toBeVisible();

  // --- Evaluasi Sumatif ---
  await gotoRoute(page, '/evaluasi');
  await page.getByLabel('Hari/Tanggal').fill('13 Desember 2026');

  const kunci: Array<[number, string]> = [
    [0, 'Gunung'],
    [1, 'Sekolah'],
    [2, 'Membutuhkan bantuan orang lain'],
    [3, 'Interaksi sosial'],
    [4, 'Kontak sosial dan komunikasi'],
    [5, 'Kerja bakti membersihkan lingkungan'],
    [6, 'Mencapai keputusan bersama'],
    [7, 'Pekerjaan cepat selesai dan warga rukun'],
    [8, 'Menyapa dengan ramah'],
    [9, 'Kesopanan'],
  ];
  const pgFields = page.locator('fieldset');
  for (const [index, option] of kunci) {
    await pgFields.nth(index).getByText(option, { exact: true }).click();
  }

  await page.getByLabel(/Jelaskan perbedaan antara lingkungan alam/).fill(
    'Alam tercipta oleh Tuhan, contoh gunung dan sungai. Buatan dibuat manusia, contoh sekolah dan jalan raya.',
  );
  await page
    .getByLabel(/Sebutkan 2 contoh kegiatan interaksi sosial positif/)
    .fill('Kerja bakti dan musyawarah pemilihan ketua RT.');

  await page.getByRole('button', { name: 'Kumpulkan Evaluasi' }).click();
  await expect(page.getByText('Hasil Evaluasi')).toBeVisible();
  await expect(page.getByText('10 dari 10 PG benar')).toBeVisible();

  const skorUraian = page.getByRole('textbox', { name: 'Skor mandiri' });
  await skorUraian.first().fill('8');
  await skorUraian.nth(1).fill('9');
  await page.getByRole('button', { name: 'Simpan Nilai Uraian' }).click();
  await expect(page.getByText('Nilai akhir tersimpan').first()).toBeVisible();
  await expect(page.getByText(/Akhir 97\/100/)).toBeVisible();
});
