import { expect, test } from '@playwright/test';

test('example plans on the start page open as a planted area', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.example-card')).toHaveCount(11);
  await expect(page.locator('.example-card .static-plan').first()).toBeVisible();
  await page.locator('[data-example="english"]').click();
  // Fitted to my own size: the plan stretches, the count is recounted.
  const dlg = page.locator('dialog[open]');
  await expect(dlg).toContainText('1000 × 1400 cm');
  await dlg.getByLabel('Szélesség (cm)').fill('800');
  await dlg.getByLabel('Hosszúság (cm)').fill('1000');
  await expect(dlg.getByRole('status')).toContainText('A saját méretben kb.');
  await dlg.getByRole('button', { name: 'Hozzáadás a saját méretben' }).click();
  await expect(page.locator('.topbar').getByText('Angolkert')).toBeVisible();
  await expect(page.locator('.plants .plant').first()).toBeVisible();
  // New projects open in the concept view: pictograms instead of codes.
  await expect(page.locator('.plants .plant-picto').first()).toBeVisible();
  // Back home: the example became a project of its own; a second example on the start page makes another.
  await page.locator('button.topbar-brand').click();
  await expect(page.locator('.home-project')).toHaveCount(1);
  await expect(page.locator('.home-project').first()).toContainText('Angolkert');
  await page.locator('[data-example="pollinator"]').click();
  await page.locator('dialog[open]').getByRole('button', { name: 'Eredeti méretben' }).click();
  await expect(page.locator('ellipse.area-outline')).toHaveCount(1);
  await page.locator('button.topbar-brand').click();
  await expect(page.locator('.home-project')).toHaveCount(2);
  // On a project page an example is added as a new area of that project.
  await page.locator('.home-project', { hasText: 'Angolkert' }).click();
  await expect(page.locator('.project-page .home-area')).toHaveCount(1);
  await page.getByRole('button', { name: /Példatervek mutatása/ }).click();
  await page.locator('.project-page [data-example="japanese"]').click();
  await page.locator('dialog[open]').getByRole('button', { name: 'Eredeti méretben' }).click();
  await page.locator('button.topbar-brand').click();
  await page.locator('.home-project', { hasText: 'Angolkert' }).click();
  await expect(page.locator('.project-page .home-area')).toHaveCount(2);
  // English names.
  await page.getByRole('button', { name: '‹ Projektek' }).click();
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.locator('[data-example="chateau"]')).toContainText('Château garden');
  await expect(page.locator('.home-project').first()).toContainText('English garden');
});
