import { expect, test, type Page } from '@playwright/test';
import { createProfile, gotoRoute } from './helpers';

/** Membaca pasangan istilah-arti dari halaman Glosarium agar permainan bisa dijawab tepat. */
async function readGlossary(page: Page): Promise<Map<string, string>> {
  await gotoRoute(page, '/refleksi');
  await page.getByRole('tab', { name: 'Glosarium' }).click();
  const pairs = await page.locator('dl > div').evaluateAll((nodes) =>
    nodes.map((node) => ({
      term: node.querySelector('dt')?.textContent?.trim() ?? '',
      definition: node.querySelector('dd')?.textContent?.trim() ?? '',
    })),
  );
  return new Map(pairs.map((pair) => [pair.term, pair.definition]));
}

test('bermain cocokkan pasangan menyimpan bintang setelah reload', async ({ page }) => {
  await createProfile(page, 'Siti Media');
  const glossary = await readGlossary(page);

  await gotoRoute(page, '/media');
  await expect(page.getByRole('heading', { name: 'Ruang Bermain & Tantangan' })).toBeVisible();
  await page.getByRole('link', { name: 'Mainkan' }).click();
  await expect(page.getByRole('heading', { name: 'Cocokkan Pasangan' })).toBeVisible();

  for (let round = 0; round < 6; round += 1) {
    const term = page.locator('[data-testid="matching-term"]:not([disabled])').first();
    const termText = (await term.innerText()).trim();
    const definition = glossary.get(termText);
    expect(definition, `Definisi untuk "${termText}"`).toBeTruthy();

    await term.click();
    await page.getByRole('button', { name: definition, exact: true }).click();

    if (round < 5) {
      await expect(page.getByText(`${round + 1}/6 pasangan`)).toBeVisible();
    } else {
      await expect(page.getByText('Skor 100 dari 100')).toBeVisible();
    }
  }

  await page.getByRole('link', { name: 'Lihat koleksi bintang' }).click();
  await expect(page.getByText(/1× dimainkan/)).toBeVisible();

  await page.reload();
  await expect(page.getByText(/1× dimainkan/)).toBeVisible();
});
