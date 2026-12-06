import { menuItem } from './helpers';
import { expect, test } from '@playwright/test';

test('Basic tier: fewer plants, locked tools explain themselves, switching back keeps the plan', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await menuItem(page, 'Projekt: mentés, megosztás, nyomtatás');
  const dlg = page.locator('dialog[open]');
  await dlg.locator('.tier-summary').click();
  await dlg.getByRole('radio', { name: /Alap/ }).check();
  await dlg.locator('.sheet-head button[aria-label="Bezárás"]').click();
  // Basic starts in simple mode; the row tool is under More, locked, and says where it is available.
  await page.getByRole('button', { name: 'Több' }).click();
  await page.getByRole('button', { name: 'Sor', exact: true }).click();
  const lock = page.locator('dialog[open]');
  await expect(lock).toContainText('Haladó csomagban');
  await lock.getByRole('button', { name: 'Később' }).click();
  // Only the Basic plant list: lavender yes, Japanese sedge no.
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  await page.getByLabel('Növény keresése').fill('levendula');
  await expect(page.locator('.palette-item')).not.toHaveCount(0);
  await page.getByLabel('Növény keresése').fill('japán sás');
  await expect(page.locator('.palette-item')).toHaveCount(0);
  // Switching from the lock window unlocks it again.
  await page.getByRole('button', { name: 'Sor', exact: true }).click();
  await page
    .locator('dialog[open]')
    .getByRole('button', { name: /Váltás: Haladó/ })
    .click();
  await page.getByRole('button', { name: 'Sor', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Sor', exact: true })).toHaveAttribute('aria-pressed', 'true');
});
