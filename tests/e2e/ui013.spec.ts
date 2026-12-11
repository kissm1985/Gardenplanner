import { expect, test, type Page } from '@playwright/test';
import { menuItem } from './helpers';

// 0.13.0: search in the help, back from the list, project name in the top bar, terms wording.
const openHelp = (page: Page) => page.locator('.top-actions').getByRole('button', { name: 'Súgó: felhasználói útmutató' }).click();

async function searchWorks(page: Page) {
  await openHelp(page);
  const dlg = page.locator('dialog[open]');
  const box = dlg.getByLabel('Keresés a súgóban');
  await box.fill('juglone');
  await expect(dlg.locator('.help-status')).toContainText('fejezetben található');
  await expect(dlg.locator('.help-results li').first()).toBeVisible();
  expect(await dlg.locator('mark.help-hit').count()).toBeGreaterThan(0);
  // Accents and case do not matter.
  await box.fill('MULCSAJANLAS');
  await expect(dlg.locator('.help-results')).toContainText('Mulcsajánlás');
  // A result jumps to its chapter.
  const first = dlg.locator('.help-results button').first();
  const title = (await first.locator('b').textContent())!;
  await first.click();
  await expect(dlg.locator('.guide').getByRole('heading', { name: title, exact: true }).first()).toBeInViewport();
  // Nothing found.
  await box.fill('xylofonzenekar');
  await expect(dlg.locator('.help-status')).toHaveText('Nincs találat erre: „xylofonzenekar”.');
  await expect(dlg.locator('mark.help-hit')).toHaveCount(0);
  await box.fill('');
  await expect(dlg.locator('.help-results')).toHaveCount(0);
}

test('help search: results, highlights, no result; also offline', async ({ page, context }) => {
  await page.goto('/');
  await page
    .waitForFunction(() => navigator.serviceWorker?.controller != null, null, { timeout: 15_000 })
    .catch(async () => {
      await page.reload();
      await page.waitForFunction(() => navigator.serviceWorker?.controller != null, null, { timeout: 15_000 });
    });
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await searchWorks(page);

  // Airplane mode: the guide comes from the cache, the search works the same.
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: /Folytatás/ }).click();
  await searchWorks(page);
  await context.setOffline(false);
});

test('list: back to the plan, plan unchanged', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  const count = await page.locator('.meta-count').textContent();
  await page.getByRole('button', { name: 'Lista', exact: true }).click();
  await expect(page.locator('.listview')).toBeVisible();
  const back = page.getByRole('button', { name: '← Vissza a tervhez' });
  await expect(back).toBeInViewport();
  // On a phone the title and the button do not overlap.
  const [a, b] = [(await page.locator('.lv-title .eyebrow').boundingBox())!, (await back.boundingBox())!];
  expect(a.x + a.width <= b.x + 0.5 || a.y + a.height <= b.y + 0.5).toBe(true);
  await back.click();
  await expect(page.locator('.listview')).toHaveCount(0);
  await expect(page.locator('.area-outline')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Kijelölés', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.meta-count')).toHaveText(count!);
});

test('top bar: project name above the area name, both languages, no overlap on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  const proj = page.locator('.area-switch .project-name');
  const area = page.locator('.area-switch .area-name');
  await expect(proj).toHaveText('Projekt neve: „Kertem”');
  await expect(area).toHaveText('Házoldali sáv');
  const [p, a] = [(await proj.boundingBox())!, (await area.boundingBox())!];
  expect(p.y + p.height).toBeLessThanOrEqual(a.y + 0.5);
  const sw = (await page.locator('.area-switch').boundingBox())!;
  expect(p.x + p.width).toBeLessThanOrEqual(sw.x + sw.width + 0.5);
  // Renamed project: the label follows.
  await menuItem(page, 'Projekt: mentés, nyomtatás');
  const name = page.locator('dialog[open]').getByLabel('Projekt neve');
  await name.fill('Nyaraló');
  await name.blur();
  await page.locator('dialog[open] .sheet-head button[aria-label="Bezárás"]').click();
  await expect(proj).toHaveText('Projekt neve: „Nyaraló”');
  // English.
  await menuItem(page, 'English');
  await expect(proj).toHaveText('Project name: “Nyaraló”');
});

test('terms: plant data is informational, without "and prices"', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await menuItem(page, 'Projekt: mentés, nyomtatás');
  await page
    .locator('dialog[open]')
    .getByRole('button', { name: /Jogi információk/ })
    .click();
  const legal = page.locator('dialog[open]').filter({ hasText: 'Felhasználási feltételek' });
  await expect(legal).toContainText('juglone-tűrés, talaj, virágzás) tájékoztató jellegűek;');
  await expect(legal).not.toContainText('és az árak tájékoztató');
  await expect(legal).toContainText('Hatályos: 2026. december 11-től.');
});
