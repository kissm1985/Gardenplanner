// Desktop layout (0.10.0, audit #32): tools on the left, the plan, a fixed panel on the right.
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1 });

test('wide screen: tools on the left, palette and selection in the right panel, sheets over the panel', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();

  const side = page.locator('aside.side');
  await expect(side).toContainText('Kattints egy növényre vagy foltra');
  // The tools form a column on the left of the plan.
  const bar = (await page.locator('nav.toolbar').boundingBox())!;
  const stage = (await page.locator('main.stage').boundingBox())!;
  expect(bar.width).toBeLessThan(120);
  expect(bar.x + bar.width).toBeLessThanOrEqual(stage.x + 1);
  expect(bar.height).toBeGreaterThan(stage.height - 2);

  // Selection with nothing selected: what to do, in the panel on the right.
  const sb = (await side.boundingBox())!;
  expect(sb.x).toBeGreaterThanOrEqual(stage.x + stage.width - 1);

  // Plant: the palette is in the panel, the cards in rows; placing works.
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  await expect(side.locator('.palette')).toBeVisible();
  const cards = side.locator('.palette-item');
  const c0 = (await cards.nth(0).boundingBox())!;
  const c3 = (await cards.nth(3).boundingBox())!;
  expect(c3.y).toBeGreaterThan(c0.y + c0.height - 1);
  await page.getByLabel('Növény keresése').fill('levendula');
  await cards.first().click();
  const area = (await page.locator('.area-outline').boundingBox())!;
  await page.mouse.click(area.x + area.width / 2, area.y + area.height / 4);
  await expect(page.locator('.meta-count')).toHaveText('1 tő');

  // Select it: actions and details side by side with the plan, no floating bar, no sheet.
  await page.getByRole('button', { name: 'Kijelölés', exact: true }).click();
  await page.mouse.click(area.x + area.width / 2, area.y + area.height / 4);
  await expect(side).toContainText('Kijelölés · 1 elem');
  await expect(side.getByRole('button', { name: 'Másolás' })).toBeVisible();
  await expect(side.getByLabel(/Faj/)).toBeVisible();
  await expect(page.locator('main .selbar')).toHaveCount(0);
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await side.getByRole('button', { name: 'Törlés' }).click();
  await expect(page.locator('.meta-count')).toHaveText('0 tő');

  // A fixed element: its details in the panel too, no floating bar.
  await page.getByRole('button', { name: 'Objektumok', exact: true }).click();
  await expect(side).toContainText('itt, a panelben szerkeszted');
  await side.locator('.fx-tool').first().click();
  await page.mouse.click(area.x + area.width / 2, area.y + area.height / 2);
  await expect(side).toContainText('Kijelölt elem · Kerítés');
  await expect(side.getByLabel('Felirat')).toHaveValue('Kerítés');
  await expect(page.locator('main .selbar')).toHaveCount(0);
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await side.getByRole('button', { name: 'Kész' }).click();
  await expect(side).toContainText('Kattints egy növényre vagy foltra');
  await page.getByRole('button', { name: 'Kijelölés', exact: true }).click();

  // A sheet opens over the panel, not over the plan, and is not modal.
  await page.locator('.warn-badge').click();
  const sheet = page.locator('dialog.sheet-panel[open]');
  await expect(sheet).toBeVisible();
  const db = (await sheet.boundingBox())!;
  expect(Math.round(db.x)).toBe(Math.round(sb.x));
  await page.getByRole('button', { name: 'Évszak', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Évszak', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(sheet).toHaveCount(0);
  await expect(side.locator('.season-panel')).toBeVisible();

  // The list has no panel: it takes the whole width.
  await page.getByRole('button', { name: 'Lista', exact: true }).click();
  await expect(side).toBeHidden();
});

test('below 1100 px the phone layout stays: the tools at the bottom, the palette under the plan', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  await expect(page.locator('.palette-item').first()).toBeVisible();
  const stage = (await page.locator('main.stage').boundingBox())!;
  const bar = (await page.locator('nav.toolbar').boundingBox())!;
  const pal = (await page.locator('.palette').boundingBox())!;
  expect(bar.y).toBeGreaterThanOrEqual(pal.y + pal.height - 1);
  expect(pal.y).toBeGreaterThanOrEqual(stage.y + stage.height - 1);
});
