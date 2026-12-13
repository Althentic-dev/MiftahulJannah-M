import { expect, test } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

test('aplikasi tetap berjalan saat offline setelah aset ter-cache', async ({ page, context }) => {
  await createProfile(page, 'Rina Offline');

  // Tunggu Service Worker aktif tanpa menggantung pada promise ready.
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          if (!('serviceWorker' in navigator)) return false;
          const registration = await navigator.serviceWorker.getRegistration();
          return Boolean(registration?.active);
        }),
      { timeout: 30_000, message: 'Service worker PWA belum aktif' },
    )
    .toBe(true);

  // Reload online sekali agar halaman dikendalikan Service Worker.
  await page.reload();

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
