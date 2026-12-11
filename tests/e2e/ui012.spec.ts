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

test('list: sortable columns and the status filter in the table (wide screen)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  const b = (await page.locator('.area-outline').boundingBox())!;
  for (const [q, y] of [
    ['levendula', 0.2],
    ['ligeti', 0.4],
    ['ligeti', 0.6],
  ] as const) {
    await page.getByLabel('Növény keresése').fill(q);
    await page.locator('.palette-item').first().click();
    await page.mouse.click(b.x + b.width / 2, b.y + b.height * y);
  }
  await page.getByRole('button', { name: 'Lista', exact: true }).click();
  const first = page.locator('table.bom tbody tr').first();
  const head = page.locator('table.bom thead');
  await expect(page.locator('.seg[aria-label="Státusz szűrő"]')).toHaveCount(0);
  await expect(page.locator('.lv-sortbar')).toBeHidden();

  // Planted count: ascending puts lavender (1) first, descending the sage (2).
  await head.getByRole('button', { name: /Ültetés/ }).click();
  await expect(head.locator('th[aria-sort="ascending"]')).toContainText('Ültetés');
  await expect(first).toContainText('Levendula');
  await head.getByRole('button', { name: /Ültetés/ }).click();
  await expect(head.locator('th[aria-sort="descending"]')).toContainText('Ültetés');
  await expect(first).toContainText('Ligeti zsálya');
  // Every column header sorts.
  await expect(head.locator('th .th-sort')).toHaveCount(await head.locator('th').count());

  // Filter in the Status header.
  await page.getByLabel('Levendula státusza').selectOption('ordered');
  await head.getByLabel('Szűrés státusz szerint').selectOption('ordered');
  await expect(page.locator('table.bom tbody tr:not(.tot)')).toHaveCount(1);
  await expect(first).toContainText('Levendula');
});
