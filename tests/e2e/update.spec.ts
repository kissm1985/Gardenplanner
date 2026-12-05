import { expect, test } from '@playwright/test';
import { openArea } from './helpers';

// Page routes do not see requests the service worker answers: keep it out of this test.
test.use({ serviceWorkers: 'block' });

test('a chunk gone after a new upload: one automatic reload, then the update screen (no "start over")', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await expect(page.locator('.area-outline')).toBeVisible();
  await page.waitForTimeout(600); // autosave

  // As if a new version had been uploaded: the old name of the elements toolbar chunk is gone.
  await page.route(/\/assets\/FixtureTools-[^/]+\.js$/, (r) => r.fulfill({ status: 404, body: 'not found' }));
  let loads = 0;
  page.on('load', () => loads++);
  await page.getByRole('button', { name: 'Felületek', exact: true }).click();
  // The app reloads by itself once, and the plan is still there.
  await expect.poll(() => loads).toBe(1);
  await openArea(page, 'Házoldali sáv');
  await expect(page.locator('.area-name')).toHaveText('Házoldali sáv');

  // Failing again within a minute: no reload loop, a clear screen instead of "the plan cannot be shown".
  await page.getByRole('button', { name: 'Felületek', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Új verzió érhető el' })).toBeVisible();
  await expect(page.getByText('A terved megvan')).toBeVisible();
  await expect(page.getByRole('button', { name: /Tiszta lap/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Terv letöltése (JSON)' })).toBeEnabled();
  expect(loads).toBe(1);

  // Once the new version is there, Reload brings the app back.
  await page.unroute(/\/assets\/FixtureTools-[^/]+\.js$/);
  await page.getByRole('button', { name: 'Újratöltés' }).click();
  await openArea(page, 'Házoldali sáv');
  await page.getByRole('button', { name: 'Felületek', exact: true }).click();
  await expect(page.getByRole('toolbar', { name: 'Felületek' })).toBeVisible();
});
