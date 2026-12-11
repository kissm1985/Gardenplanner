import { readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { menuItem } from './helpers';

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

test('Visualisation from the ⋯ menu in one block; Project sheet: print and export together', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await menuItem(page, 'Projekt: mentés, nyomtatás');
  let dlg = page.locator('dialog[open]');
  await expect(dlg.getByText('Nyomtatás és exportálás')).toBeVisible(); // the sheet loads lazily
  const legends = await dlg.locator('legend').allTextContents();
  expect(legends).toContain('Nyomtatás és exportálás');
  expect(legends.join('|')).not.toMatch(/Látványterv|Megosztás|Helyszín|Kép a rajzról/);
  const block = dlg.locator('fieldset', { has: page.locator('legend', { hasText: 'Nyomtatás és exportálás' }) });
  await expect(block.locator('h4')).toHaveText([/^Kép a rajzról/, 'Nyomtatás / PDF (A4)']);
  await expect(block.getByRole('button', { name: 'PNG', exact: true })).toBeVisible();
  await expect(block.getByRole('button', { name: 'Nyomtatás / mentés PDF-be' })).toBeVisible();
  await dlg.locator('.sheet-head button[aria-label="Bezárás"]').click();

  await menuItem(page, 'Látványterv');
  dlg = page.locator('dialog[open]');
  await expect(dlg.locator('.sheet-head')).toContainText('Látványterv');
  const viz = dlg.locator('fieldset.visual-block');
  await expect(viz.locator('legend')).toHaveText('Látványkép ChatGPT-vel');
  await expect(viz.locator('h4')).toHaveText(['1. Nézőpont', '2. Stílus és hangulat', /^3\. Kész látványképek/]);
  // The former separate boxes are gone (the 3D block above stays on its own).
  expect((await dlg.locator('legend').allTextContents()).join('|')).not.toMatch(/^Nézőpont|\|Nézőpont|Stílus és hangulat|Kész látványképek/);
  await expect(dlg.getByRole('button', { name: 'Küldés a ChatGPT-nek' })).toBeVisible();
  await expect(dlg.locator('.visual-privacy')).toContainText('ChatGPT');
  await expect(dlg.locator('.visual-privacy')).not.toContainText('település');
});

test('an old plan (retired objects, saved location and dates) still opens and works', async ({ page }, info) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await menuItem(page, 'Projekt: mentés, nyomtatás');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Teljes mentés (JSON)' }).click()]);
  const p = JSON.parse(readFileSync((await dl.path())!, 'utf8'));
  // As an older version saved it.
  p.name = 'Régi terv';
  p.settings.location = { name: 'Miskolc', lastFrost: { month: 4, day: 25 }, firstFrost: { month: 10, day: 15 } };
  p.schedule = { start: '2025-09-01', end: '2025-09-07', done: [] };
  const a = p.areas[0];
  a.fixtures.push(
    { id: 'old-wall', type: 'wall', x: 0, y: 0, w: 120, h: 20 },
    { id: 'old-window', type: 'window', x: 20, y: 0, w: 60, h: 10 },
    { id: 'old-walnut', type: 'walnut', x: 60, y: 300, radius: 40 },
    { id: 'old-tree', type: 'tree', x: 60, y: 600, radius: 30 },
  );
  const file = info.outputPath('old-plan.json');
  writeFileSync(file, JSON.stringify(p));
  page.once('dialog', (d) => d.accept());
  await page.locator('dialog[open] input[type=file]').setInputFiles(file);
  await expect(page.locator('dialog[open]')).toHaveCount(0);

  // Drawn, and the walnut's juglone zone still shows.
  await expect(page.locator('.fx-wall .fx-body, .fx-wall').first()).toBeVisible();
  await expect(page.locator('.fx-walnut').first()).toBeVisible();
  expect(await page.locator('.zone-juglone').count()).toBeGreaterThan(0);
  await expect(page.locator('.fx-tree').first()).toBeVisible();
  await expect(page.locator('.fx-window').first()).toBeAttached();
  // The saved schedule window is kept; no town name anywhere.
  await page.getByRole('button', { name: 'Lista', exact: true }).click();
  await page.getByRole('button', { name: /Ültetési menetrend és gondozás/ }).click();
  await expect(page.locator('.sched-window')).toHaveText('Ültetési időszak: szeptember 1. – szeptember 7.');
  await expect(page.locator('body')).not.toContainText('Miskolc');
});
