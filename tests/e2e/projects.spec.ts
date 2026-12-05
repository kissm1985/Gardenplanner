import { expect, test } from '@playwright/test';

test('several projects: continue, new project, switch, rename, duplicate, delete', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await expect(page.locator('.area-outline').first()).toBeVisible();
  // Back home: "Continue" leads back to the open area.
  await page.locator('button.topbar-brand').click();
  await expect(page.locator('.home-continue')).toContainText('Folytatás');
  await expect(page.locator('.home-project')).toHaveCount(1);
  // A second project opens on its own page; the area is made inside it.
  await page.getByRole('button', { name: '+ Új projekt' }).click();
  await expect(page.locator('.project-page')).toBeVisible();
  await expect(page.locator('.project-page')).toContainText('Ebben a projektben még nincs terület');
  await page.locator('.project-page .tpl-own').click();
  const dlg = page.locator('dialog[open]');
  await dlg.getByLabel('Név').fill('Hátsó kert');
  await dlg.getByRole('button', { name: 'Terület létrehozása' }).click();
  await expect(page.locator('.area-name')).toHaveText('Hátsó kert');
  // The house icon leads to the projects.
  await page.locator('button.topbar-brand').click();
  await expect(page.locator('.home-project')).toHaveCount(2);
  await page.locator('.home-project', { hasText: 'Kertem 2' }).click();
  await expect(page.locator('.project-page .home-area')).toHaveText(/Hátsó kert/);
  // A second area in the same project.
  await page.locator('.project-page .tpl-own').click();
  await dlg.getByLabel('Név').fill('Előkert');
  await dlg.getByRole('button', { name: 'Terület létrehozása' }).click();
  await page.locator('button.topbar-brand').click();
  await page.locator('.home-project', { hasText: 'Kertem 2' }).click();
  await expect(page.locator('.project-page .home-area')).toHaveCount(2);
  // Switch back to the first project: its areas come back.
  await page.getByRole('button', { name: '‹ Projektek' }).click();
  await page.locator('.home-project', { hasText: /^Kertem\d/ }).click();
  await expect(page.locator('.project-page .home-area').first()).toContainText('Házoldali sáv');
  await page.getByRole('button', { name: '‹ Projektek' }).click();
  // Rename, duplicate, delete via the ⋯ menu.
  await page
    .getByRole('button', { name: /Műveletek: Kertem/ })
    .first()
    .click();
  await page.getByRole('button', { name: 'Átnevezés' }).click();
  await page.getByLabel('Projekt neve').fill('Előkert projekt');
  await page.getByRole('button', { name: 'Mentés', exact: true }).click();
  await expect(page.locator('.home-project', { hasText: 'Előkert projekt' })).toHaveCount(1);
  await page.getByRole('button', { name: /Műveletek: Előkert projekt/ }).click();
  await page.getByRole('button', { name: 'Másolás' }).click();
  await expect(page.locator('.home-project')).toHaveCount(3);
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /Műveletek: Előkert projekt \(másolat\)/ }).click();
  await page.getByRole('button', { name: 'Törlés' }).click();
  await expect(page.locator('.home-project')).toHaveCount(2);
  // Survives a reload.
  await page.reload();
  await expect(page.locator('.home-project')).toHaveCount(2);
});
