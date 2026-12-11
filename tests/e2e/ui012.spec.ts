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

test('Felületek and Objektumok: new types offered, wall, window, tree and walnut not; a pergola is drawn', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.getByRole('button', { name: 'Felületek', exact: true }).click();
  const surfaces = page.getByRole('toolbar', { name: 'Felületek' }).locator('.palette-item');
  await expect(surfaces).toHaveCount(15);
  for (const n of ['Fa terasz', 'Lépőkősor', 'Betonfelület', 'Kocsibeálló', 'Gyeprács', 'Műfű', 'Homokozó', 'Virágos rét', 'Sziklakert', 'Esőkert'])
    await expect(surfaces.filter({ hasText: n })).toHaveCount(1);

  await page.getByRole('button', { name: 'Objektumok', exact: true }).click();
  const objects = page.getByRole('toolbar', { name: 'Objektumok' }).locator('.palette-item');
  await expect(objects).toHaveCount(16);
  for (const n of ['Pergola', 'Kerti asztal székekkel', 'Tűzrakóhely, grill', 'Kerti lámpa', 'Madáritató']) await expect(objects.filter({ hasText: n })).toHaveCount(1);
  for (const n of [/^\S+\s*Fal$/, /Ablak/, /Diófa/, /^\S+\s*Fa$/]) await expect(objects.filter({ hasText: n })).toHaveCount(0);

  // The template's house wall and walnut stay on the plan.
  await expect(page.locator('.fx-wall')).toHaveCount(1);
  await objects.filter({ hasText: 'Pergola' }).click();
  const b = (await page.locator('.area-outline').boundingBox())!;
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  await expect(page.locator('.fx-pergola')).toHaveCount(1);
});
