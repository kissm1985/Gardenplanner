import { expect, test } from '@playwright/test';

test('start page lists only projects; a project page shows its areas as drawn cards', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-example]').first().click();
  await page.locator('dialog[open]').getByRole('button', { name: 'Eredeti méretben' }).click();
  await page.locator('button.topbar-brand').click();
  // Start page: projects, examples and templates are separate blocks; no area cards and no "new area" here.
  await expect(page.locator('.home-block')).toHaveCount(3);
  await expect(page.locator('.home-area')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Új terület/ })).toHaveCount(0);
  const blocks = await page.locator('.home-block').evaluateAll((els) => els.map((e) => e.className));
  expect(blocks).toEqual(['home-block home-block-projects', 'home-block home-block-examples', 'home-block home-block-templates']);
  await page.screenshot({ path: 'test-results/home-projects.png', fullPage: true });
  // Project page: its areas, and new areas are made here.
  await page.locator('.home-project').first().click();
  const cards = page.locator('.project-page .home-areas .home-area');
  await expect(cards).toHaveCount(1);
  await expect(cards.first().locator('svg')).toBeVisible();
  await expect(page.locator('.project-page .tpl-own')).toContainText('+ Új terület');
  await page.screenshot({ path: 'test-results/home-project-page.png', fullPage: true });
  await page.getByRole('button', { name: '‹ Projektek' }).click();
  await expect(page.locator('.home-project')).toHaveCount(1);
});
