import { expect, test } from '@playwright/test';
import { menuItem } from './helpers';

// 0.11.1: the View sheet says why a concept plan still shows coloured symbols.
test('concept plan: notes for the season view and for plants without a drawing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  const b = (await page.locator('.area-outline').boundingBox())!;
  const cm = b.width / 120;

  // An own plant has no pictogram.
  await page.getByRole('button', { name: 'Növény', exact: true }).click();
  await page.getByRole('button', { name: 'Adatbázis' }).click();
  await page.getByRole('button', { name: '+ Új növény' }).click();
  await page.getByLabel(/^Kód/).fill('ZZ');
  await page.getByLabel(/^Magyar név/).fill('Teszt évelő');
  await page.getByLabel(/^Max. magasság/).fill('15');
  await page.getByRole('button', { name: 'Hozzáadás' }).click();
  await page.locator('dialog[open] .sheet-head button[aria-label="Bezárás"]').click();
  for (const [q, y] of [
    ['levendula', 150],
    ['teszt', 300],
  ] as const) {
    await page.getByLabel('Növény keresése').fill(q);
    await page.locator('.palette-item').first().click();
    await page.mouse.click(b.x + 60 * cm, b.y + y * cm);
  }
  await expect(page.locator('.plants image.plant-picto')).toHaveCount(1);
  await expect(page.locator('.plants .plant-code')).toHaveText('ZZ');

  const dlg = page.locator('dialog[open]');
  await menuItem(page, 'Nézet és rétegek');
  await expect(dlg.getByLabel(/Koncepcióterv/)).toBeChecked();
  const notes = dlg.locator('.plan-style-note');
  await expect(notes).toHaveCount(1);
  await expect(notes).toContainText('1 növénynek nincs ábrája, ezek színes jellel látszanak: Teszt évelő.');
  await expect(notes).toContainText('Piktogram mezőben');
  // The standard style needs no explanation.
  await dlg.getByLabel(/Alap: színes jel/).check();
  await expect(notes).toHaveCount(0);
  await dlg.getByLabel(/Koncepcióterv/).check();
  await dlg.locator('.sheet-head button[aria-label="Bezárás"]').click();

  // Season tool: every plant is a coloured symbol, and the sheet says why.
  await page.getByRole('button', { name: 'Évszak', exact: true }).click();
  await expect(page.locator('.plants image.plant-picto')).toHaveCount(0);
  await menuItem(page, 'Nézet és rétegek');
  await expect(notes).toHaveCount(2);
  await expect(notes.first()).toContainText('Évszak nézetben a színes jelek látszanak');
});
