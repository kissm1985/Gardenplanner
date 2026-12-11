import { expect, test } from '@playwright/test';

// 0.12.0: simpler interface and clearer labels.
test('top bar: labelled facing and sun, Redo and View next to Undo, not in the ⋯ menu', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await expect(page.locator('.area-meta')).toContainText('Fekvés: dél');
  await expect(page.locator('.area-meta')).toContainText(/Napsütés: \S/);

  const bar = page.locator('.top-actions');
  await expect(bar.getByRole('button', { name: 'Visszavonás' })).toBeVisible();
  await expect(bar.getByRole('button', { name: 'Újra' })).toBeDisabled();
  await bar.getByRole('button', { name: 'Nézet és rétegek' }).click();
  await expect(page.locator('dialog[open]')).toContainText('Tervező mód');
  await page.locator('dialog[open] .sheet-head button[aria-label="Bezárás"]').click();

  // Undo, then Redo from the bar.
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  const b = (await page.locator('.area-outline').boundingBox())!;
  await page.locator('.palette-item').first().click();
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 3);
  await expect(page.locator('g.plant')).toHaveCount(1);
  await bar.getByRole('button', { name: 'Visszavonás' }).click();
  await expect(page.locator('g.plant')).toHaveCount(0);
  await bar.getByRole('button', { name: 'Újra' }).click();
  await expect(page.locator('g.plant')).toHaveCount(1);

  await page.getByRole('button', { name: 'Menü' }).click();
  const menu = page.getByRole('menu');
  await expect(menu.getByRole('menuitem', { name: 'Nézet és rétegek' })).toHaveCount(0);
  await expect(menu.getByRole('menuitem', { name: 'Újra' })).toHaveCount(0);
});
