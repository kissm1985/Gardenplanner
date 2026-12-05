import { expect, test } from '@playwright/test';

test('Felületek and Objektumok tools: draw, then back to Select; colour saved; lawn strip', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.getByRole('button', { name: 'Felületek', exact: true }).click();
  const surfaces = page.getByRole('toolbar', { name: 'Felületek' });
  await expect(surfaces).toBeVisible();
  for (const name of ['Gyepsáv', 'Térkő, burkolat', 'Járda, ösvény', 'Kavicságy', 'Mulcs']) await expect(surfaces.getByRole('button', { name })).toBeVisible();
  await expect(surfaces.getByRole('button', { name: 'Fal' })).toHaveCount(0);

  const b = (await page.locator('.area-outline').boundingBox())!;
  const cm = b.width / 120;
  const P = (x: number, y: number) => [b.x + x * cm, b.y + y * cm] as const;

  // Paving: drag a rectangle; afterwards the Select tool is active with the new element selected.
  const before = await page.locator('.fx-paving').count();
  await surfaces.getByRole('button', { name: 'Térkő, burkolat' }).click();
  await expect(page.locator('.palette-hint')).toContainText('húzd végig');
  await page.mouse.move(...P(10, 200));
  await page.mouse.down();
  await page.mouse.move(...P(60, 260), { steps: 4 });
  await page.mouse.move(...P(110, 300), { steps: 4 });
  await page.mouse.up();
  await expect(page.locator('.fx-paving')).toHaveCount(before + 1);
  await expect(page.getByRole('button', { name: 'Kijelölés', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const selbar = page.getByRole('toolbar', { name: 'Kijelölt elem' });
  await expect(selbar).toContainText('Térkő, burkolat');

  // Own colour in Details: shown on the plan and kept after a reload.
  await selbar.getByRole('button', { name: 'Adatok' }).click();
  const dlg = page.locator('dialog[open]');
  await dlg.getByLabel('Szín').fill('#336699');
  await expect(page.locator('.fx-paving.is-selected .fx-body')).toHaveAttribute('style', /fill: (rgb\(51, 102, 153\)|#336699)/);
  await expect(dlg.getByRole('button', { name: 'Alapszín' })).toBeVisible();
  await dlg.getByRole('button', { name: 'Kész' }).click();
  await page.waitForTimeout(600);
  await page.reload();
  await page.locator('.home-project.is-current').click();
  await page.locator('.home-area').first().click();
  await expect(page.locator('.fx-paving .fx-body[style*="fill"]')).toHaveCount(1);

  // Objects: a tap places a tap, then Select is active again.
  await page.getByRole('button', { name: 'Objektumok', exact: true }).click();
  const objects = page.getByRole('toolbar', { name: 'Objektumok' });
  for (const name of ['Fal', 'Kerítés', 'Csap', 'Akna', 'Kút', 'Kerti tó', 'Tároló', 'Komposztáló', 'Esővízgyűjtő', 'Magaságyás', 'Fa', 'Pad', 'Egyéb'])
    await expect(objects.getByRole('button', { name, exact: true })).toBeVisible();
  await objects.getByRole('button', { name: 'Csap' }).click();
  await page.mouse.click(...P(60, 700));
  await expect(page.locator('.fx-tap')).toHaveCount(1);
  await expect(objects).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Kijelölés', exact: true })).toHaveAttribute('aria-pressed', 'true');

  // Gyepsáv: straight into drawing mode; the hint says plants may go on it; Done returns to Select.
  await page.getByRole('button', { name: 'Felületek', exact: true }).click();
  await surfaces.getByRole('button', { name: 'Gyepsáv' }).click();
  await expect(page.locator('.shape-bar')).toContainText('Gyepsáv');
  await expect(page.locator('.shape-hint')).toContainText('Gyepsáv: koppints a sarkaira. Növény is kerülhet rá');
  await page.mouse.click(...P(0, 500));
  await page.mouse.click(...P(120, 500));
  await page.mouse.click(...P(120, 600));
  await page.getByRole('button', { name: 'Kész' }).click();
  await expect(page.locator('polygon.fx-lawn')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Kijelölés', exact: true })).toHaveAttribute('aria-pressed', 'true');
});
