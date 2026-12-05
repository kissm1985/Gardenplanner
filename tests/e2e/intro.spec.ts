import { openArea } from './helpers';
import { expect, test } from '@playwright/test';

// A fresh device, only with Hungarian chosen (the default is English).
test.use({ storageState: { cookies: [], origins: [{ origin: 'http://localhost:4173', localStorage: [{ name: 'kerttervezo.lang', value: 'hu' }] }] } });

test('first start shows the 3-step intro once', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  const coach = page.getByRole('dialog', { name: 'Bevezető' });
  await expect(coach).toContainText('1 / 3');
  await expect(coach).toContainText('1. Terület');
  await expect(page.locator('.area-switch')).toHaveClass(/coach-target/);
  await coach.getByRole('button', { name: 'Tovább' }).click();
  await expect(coach).toContainText('2. Növények');
  await expect(page.locator('.tool[title="Növény"]')).toHaveClass(/coach-target/);
  await coach.getByRole('button', { name: 'Tovább' }).click();
  await expect(coach).toContainText('3. Lista');
  await expect(page.locator('.tool[data-tool="list"]')).toHaveClass(/coach-target/);
  await coach.getByRole('button', { name: 'Kezdjük' }).click();
  await expect(coach).toHaveCount(0);
  await page.reload();
  await openArea(page);
  await expect(page.locator('.area-switch')).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Bevezető' })).toHaveCount(0);
});
