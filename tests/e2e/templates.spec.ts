import { expect, test } from '@playwright/test';

test('own template: save an area, add it to a project and start a new project with it; rename, delete', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await expect(page.locator('.area-name')).toHaveText('Házoldali sáv');

  // Save the current area as a template (Areas window).
  await page.locator('.area-switch').click();
  const card = page.locator('.area-card.is-current');
  await card.getByRole('button', { name: 'Mentés sablonként' }).click();
  await card.getByLabel('A sablon neve').fill('Saját sáv');
  await card.getByRole('button', { name: 'Sablon mentése' }).click();
  const dlg = page.locator('dialog[open]');
  await expect(dlg.getByRole('status')).toContainText('Sablon mentve: „Saját sáv”');
  // It is offered right away for a new area in this project.
  await dlg.locator('.template-own').locator('button.tpl').click();
  await expect(page.locator('.area-name')).toHaveText('Saját sáv');
  await expect(page.locator('.area-meta')).toContainText('120 × 1200 cm · 0 tő');
  await expect(page.locator('.fx-wall')).toHaveCount(1);

  // Start page: the template block offers it too; a tap starts a new project with it.
  await page.locator('button.topbar-brand').click();
  const block = page.locator('.home-block-templates');
  await expect(block.locator('.template-own')).toContainText('Saját sáv');
  await block.locator('.template-own').locator('button.tpl').click();
  await expect(page.locator('.area-name')).toHaveText('Saját sáv');
  await page.locator('button.topbar-brand').click();
  await expect(page.locator('.home-project')).toHaveCount(2);

  // Rename and delete it from its ⋯ menu; the areas made from it stay.
  await block.getByRole('button', { name: /Sablon műveletei/ }).click();
  await block.getByRole('button', { name: 'Átnevezés' }).click();
  await block.getByLabel('Sablon neve').fill('Keskeny sáv');
  await block.getByRole('button', { name: 'Mentés' }).click();
  await expect(block.locator('.template-own')).toContainText('Keskeny sáv');
  await page.reload();
  await expect(page.locator('.home-block-templates .template-own')).toContainText('Keskeny sáv');
  page.once('dialog', (d) => d.accept());
  await page
    .locator('.home-block-templates')
    .getByRole('button', { name: /Sablon műveletei/ })
    .click();
  await page.locator('.home-block-templates').getByRole('button', { name: 'Törlés' }).click();
  await expect(page.locator('.home-block-templates .template-own')).toHaveCount(0);
  await expect(page.locator('.home-project')).toHaveCount(2);
});
