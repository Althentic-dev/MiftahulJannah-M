import { expect, test } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

test.describe.configure({ timeout: 120_000 });

test('alur belajar lengkap: profil, bahan ajar, LKPD 1, LKPD 2, evaluasi', async ({ page }) => {
  await createProfile(page);

  // --- Belajar: bahan ajar & checklist discovery ---
  await gotoRoute(page, '/belajar');
  await expect(page.getByRole('heading', { name: 'Tujuan Pembelajaran' })).toBeVisible();

  await page.getByRole('tab', { name: 'Bahan Ajar' }).click();
  await expect(page.getByRole('button', { name: /Unit 1/ })).toBeVisible();

  await page.getByRole('tab', { name: 'Pertemuan 1' }).click();
  await page.getByRole('button', { name: 'Tandai Selesai' }).first().click();
  await expect(page.getByRole('button', { name: 'Selesai' }).first()).toBeVisible();

  // --- LKPD 1 ---
  await gotoRoute(page, '/lkpd/1');
  await page.getByLabel('Nama kelompok').fill('Kelompok Gotong Royong');
  await page.getByLabel('Kelas/Tanggal').fill('IV / 13 Desember 2026');

  const lkpd1Groups = page.locator('fieldset');
  await lkpd1Groups.nth(0).getByText('Alam', { exact: true }).click();
  await lkpd1Groups.nth(1).getByText('Buatan', { exact: true }).click();
  await lkpd1Groups.nth(2).getByText('Alam', { exact: true }).click();
  await lkpd1Groups.nth(3).getByText('Buatan', { exact: true }).click();
  await lkpd1Groups.nth(4).getByText('Buatan', { exact: true }).click();

  await page.getByLabel('Pelaku interaksi').first().fill('guru dan murid');
  await page.getByLabel('Kegiatan yang dilakukan').first().fill('belajar bersama di kelas');
  await page.getByLabel('Pelaku interaksi').nth(1).fill('penjaga sekolah dan guru');
  await page.getByLabel('Kegiatan yang dilakukan').nth(1).fill('menyapa di halaman');

  const lkpd1BGroups = page.locator('fieldset');
  await lkpd1BGroups.nth(5).getByText('Ya', { exact: true }).click();
  await lkpd1BGroups.nth(6).getByText('Ya', { exact: true }).click();

  await page
    .getByLabel(/Mengapa manusia perlu berinteraksi/)
    .fill('Karena manusia makhluk sosial yang membutuhkan bantuan orang lain.');
  await page
    .getByLabel(/Apa syarat utama agar suatu kegiatan/)
    .fill('Adanya kontak sosial dan komunikasi.');

  await page.getByRole('button', { name: 'Kumpulkan LKPD 1' }).click();
  await expect(page.getByText('Skor otomatis Kegiatan A: 100').first()).toBeVisible();

  // --- LKPD 2 ---
  await gotoRoute(page, '/lkpd/2');
  await page.getByLabel('Nama kelompok').fill('Kelompok Musyawarah');
  await page.getByLabel('Kelas/Tanggal').fill('IV / 13 Desember 2026');

  const lkpd2Groups = page.locator('fieldset');
  await lkpd2Groups.nth(0).getByText('Asosiatif', { exact: true }).click();
  await lkpd2Groups.nth(1).getByText('Disosiatif', { exact: true }).click();
  await lkpd2Groups.nth(2).getByText('Asosiatif', { exact: true }).click();
  await lkpd2Groups.nth(3).getByText('Disosiatif', { exact: true }).click();

  await page.getByRole('button', { name: /Kerja bakti desa/ }).click();
  await page.getByRole('button', { name: /Lingkungan aman, bersih, dan warga hidup rukun/ }).click();
  await page.getByRole('button', { name: /Membuang sampah sembarangan/ }).click();
  await page.getByRole('button', { name: /Lingkungan menjadi kotor dan timbul permusuhan warga/ }).click();

  await page
    .getByLabel(/Bagaimana cara terbaik mengambil keputusan/)
    .fill('Musyawarah untuk mufakat dengan mendengarkan semua pendapat.');
  await page
    .getByLabel(/Tuliskan 1 contoh kata-kata santun/)
    .fill('Menurut saya sebaiknya alat dibagi rata. Bagaimana pendapat kalian?');

  await page.getByRole('button', { name: 'Kumpulkan LKPD 2' }).click();
  await expect(page.getByText('Skor otomatis Kegiatan A & B: 100').first()).toBeVisible();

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
  const skorUraian = page.getByLabel('Skor mandiri (0–10)');
  await skorUraian.first().fill('8');
  await skorUraian.nth(1).fill('9');
  await page.getByRole('button', { name: 'Simpan Nilai Uraian' }).click();
  await expect(page.getByText('Nilai akhir tersimpan').first()).toBeVisible();
  await expect(page.getByText(/Akhir 97\/100/)).toBeVisible();
});
