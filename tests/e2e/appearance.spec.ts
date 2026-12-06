import { menuItem, openArea } from './helpers';
import { expect, test } from '@playwright/test';

test('language and dark mode in the top-bar menu; author and rights notice', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.welcome-credit')).toContainText('Kiss-Mihály István');
  await page.getByRole('button', { name: /Kezdés/ }).click();

  await menuItem(page, 'Sötét mód');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await openArea(page);
  await menuItem(page, 'Világos mód');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await menuItem(page, 'Switch to English');
  await expect(page.getByRole('button', { name: 'Select', exact: true })).toBeVisible();
  await menuItem(page, 'Váltás magyarra');
  await expect(page.getByRole('button', { name: 'Kijelölés', exact: true })).toBeVisible();

  await menuItem(page, /Projekt: mentés/);
  const about = page.locator('dialog[open] .about');
  await expect(about).toContainText('Készítette: Kiss-Mihály István');
  await expect(about).toContainText('Minden jog fenntartva');
  await expect(about).toContainText(/Verzió \d+\.\d+\.\d+ · build/);
});
