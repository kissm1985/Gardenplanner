// Usability changes, fourth round (0.9.6).
import { expect, test } from '@playwright/test';

test('selection modes say what they do; help is a panel and the plan stays usable', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.getByRole('button', { name: 'Kijelölés', exact: true }).click();
  const modes = page.getByRole('toolbar', { name: 'Kijelölés módja' });
  await expect(modes.getByRole('button', { name: /Rácsra igazítás/ })).toBeVisible();
  await modes.getByRole('button', { name: /Bekerítés/ }).click();
  await expect(modes.locator('.stage-hint')).toHaveText('Rajzolj kört az elemek köré.');
  await modes.getByRole('button', { name: /Bekerítés/ }).click();
  await expect(modes.locator('.stage-hint')).toHaveCount(0);

  // Help opens as a panel (not modal): the toolbar still works behind it; Esc closes it.
  await page.locator('.topbar').getByRole('button', { name: /Súgó/ }).click();
  const help = page.locator('dialog.sheet-panel[open]');
  await expect(help).toBeVisible();
  await expect(help.locator('.guide')).toBeVisible();
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Növény', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(help).toHaveCount(0);
});

test('the plan as text for screen readers', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  const sum = page.locator('.plan-summary');
  await expect(sum).toContainText('Még nincs növény a területen.');
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  await page.getByLabel('Növény keresése').fill('levendula');
  await page.locator('.palette-item').first().click();
  const b = (await page.locator('.area-outline').boundingBox())!;
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 4);
  await expect(sum).toContainText('1 tő, 1 faj');
  await expect(sum.locator('li')).toHaveText('Levendula: 1 tő');
  await expect(page.getByRole('heading', { level: 2, name: /A terv szövegesen/ })).toBeAttached();
});

test('new project from a template opens the planner; folded details count what is set', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.locator('button.topbar-brand').click();
  await page.getByRole('button', { name: '+ Új projekt' }).click();
  await page.getByLabel('Az új projekt neve').fill('Sablonos');
  await page.getByLabel('Indulás').selectOption({ index: 1 });
  await page.getByRole('button', { name: 'Projekt létrehozása' }).click();
  await expect(page.locator('.area-outline').first()).toBeVisible();

  // Area form: the detailed conditions are folded; the summary counts what is set.
  await page.locator('.area-switch').click();
  await page.locator('dialog[open]').getByRole('button', { name: 'Szerkesztés' }).first().click();
  const dlg = page.locator('dialog[open]');
  const more = dlg.locator('.form-more');
  await expect(more.getByLabel(/^Max. fák/)).toBeHidden();
  const count = async () => Number((await more.locator('summary').textContent())!.match(/(\d+) beállítva/)?.[1] ?? 0);
  const before = await count();
  await more.locator('summary').click();
  await more.getByLabel(/^Max. fák/).fill('2');
  await expect.poll(count).toBe(before + 1);
});
