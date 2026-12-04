import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const version = JSON.parse(readFileSync('package.json', 'utf8')).version as string;

test('start page: the current version below the terms, release notes in one click', async ({ page }) => {
  await page.goto('/');
  const block = page.locator('details.welcome-version');
  await expect(block.locator('summary')).toHaveText(`Verzió ${version} · verziótörténet`);
  await block.locator('summary').click();
  await expect(block.locator('.release-notes h2').first()).toContainText(version);
  await expect(block.locator('.release-notes')).toContainText('0.1.0');
  // English.
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.locator('details.welcome-version summary')).toHaveText(`Version ${version} · release notes`);
});
