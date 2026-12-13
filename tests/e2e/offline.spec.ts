import { expect, test } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

test('aplikasi tetap berjalan saat offline setelah aset ter-cache', async ({ page, context }) => {
  await createProfile(page, 'Rina Offline');

  // Pastikan Service Worker selesai dipasang sebelum memutus koneksi.
  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.ready;
    }
  });

  await context.setOffline(true);
  await page.reload();

  await expect(page.getByText(/Mode Offline Aktif/)).toBeVisible();
  await expect(page.getByText('Rina Offline').first()).toBeVisible();

  await gotoRoute(page, '/lkpd/1');
  await expect(
    page.getByRole('heading', { name: /Mengamati Lingkungan Sekitar dan Interaksi Sosial/ }),
  ).toBeVisible();

  await context.setOffline(false);
});
