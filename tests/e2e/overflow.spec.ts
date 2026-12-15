import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

const routes = [
  '/',
  '/beranda',
  '/belajar',
  '/materi',
  '/media',
  '/media/game/matching',
  '/media/kuis',
  '/media/bintang',
  '/media/sertifikat',
  '/evaluasi',
  '/refleksi',
  '/guru',
  '/pengaturan',
];

const viewports = [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
];

for (const viewport of viewports) {
  test.describe(`viewport ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport });

    for (const route of routes) {
      test(`zero horizontal overflow di ${route}`, async ({ page }) => {
        await gotoRoute(page, route);

        const sizes = await page.evaluate(() => ({
          doc: document.documentElement.scrollWidth,
          body: document.body.scrollWidth,
          inner: window.innerWidth,
        }));

        expect(sizes.doc, `documentElement scrollWidth ${sizes.doc} > ${sizes.inner}`).toBeLessThanOrEqual(
          sizes.inner + 1,
        );
        expect(sizes.body, `body scrollWidth ${sizes.body} > ${sizes.inner}`).toBeLessThanOrEqual(
          sizes.inner + 1,
        );
      });
    }
  });
}
