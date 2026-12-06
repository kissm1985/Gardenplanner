// Usability fixes (0.9.3): 44 px tap targets, warning badge, Delete set apart with Undo, language in the menu,
// area card actions that wrap, template name form, no focus ring on the plan after a tap.
import { menuItem } from './helpers';
import { expect, test, type Locator } from '@playwright/test';

async function atLeast44(buttons: Locator) {
  for (const b of await buttons.all()) {
    if (!(await b.isVisible())) continue;
    const box = (await b.boundingBox())!;
    const name = (await b.getAttribute('aria-label')) ?? (await b.innerText());
    expect(box.height, `${name} height`).toBeGreaterThanOrEqual(43.5);
  }
}

test('top bar, selection bar and Undo after deleting', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();

  // Top bar: every control is at least 44 × 44 px; the language switch lives in the ⋯ menu.
  const top = page.locator('.topbar');
  for (const b of await top.locator('button.icon-btn, button.topbar-brand, button.warn-badge').all()) {
    const box = (await b.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(43.5);
    expect(box.height).toBeGreaterThanOrEqual(43.5);
  }
  await expect(top.getByRole('button', { name: 'Switch to English' })).toHaveCount(0);
  const badge = page.locator('.warn-badge');
  await expect(badge).toHaveClass(/is-ok/);
  await expect(badge).toHaveAttribute('aria-label', 'Figyelmeztetések: nincs');

  // Place a plant, then tap it with the Select tool.
  await page.getByRole('button', { name: 'Növény' }).click();
  await page.getByLabel('Növény keresése').fill('levendula');
  await page.locator('.palette-item').first().click();
  const b = (await page.locator('.area-outline').boundingBox())!;
  const at = { x: b.x + b.width / 2, y: b.y + b.height / 4 };
  await page.mouse.click(at.x, at.y);
  await page.getByRole('button', { name: 'Kijelölés', exact: true }).click();
  await page.mouse.click(at.x, at.y);
  const bar = page.locator('.selbar');
  await expect(page.locator('.selbar-count')).toHaveText('1 db');

  // No focus ring on the plan after a tap (only keyboard focus shows one).
  expect(await page.locator('.plan-svg').evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('none');

  // Close first, Delete last and at the far end; every action is at least 44 px high.
  const buttons = bar.locator('button');
  await expect(buttons.first()).toHaveAttribute('aria-label', 'Kijelölés megszüntetése');
  await expect(buttons.last()).toHaveText('Törlés');
  await atLeast44(buttons);

  await buttons.last().click();
  await expect(page.locator('.plant')).toHaveCount(0);
  const note = page.locator('.undo-note');
  await expect(note).toContainText('1 elem törölve');
  await note.getByRole('button', { name: 'Visszavonás' }).click();
  await expect(page.locator('.plant')).toHaveCount(1);
  await expect(note).toHaveCount(0);

  // Language from the menu.
  await menuItem(page, 'Switch to English');
  await expect(page.getByRole('button', { name: 'Select', exact: true })).toBeVisible();
  await menuItem(page, 'Váltás magyarra');
  await expect(page.getByRole('button', { name: 'Kijelölés', exact: true })).toBeVisible();
});

test('area cards: actions wrap inside the card; the template name is asked in the card', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.locator('.area-switch').click();
  const card = page.locator('.area-card.is-current');
  const box = (await card.boundingBox())!;
  for (const el of await card.locator('.card-actions button, .chips li').all()) {
    const r = (await el.boundingBox())!;
    expect(r.x + r.width).toBeLessThanOrEqual(box.x + box.width + 0.5);
  }
  await atLeast44(card.locator('.card-actions button'));

  await card.getByRole('button', { name: 'Mentés sablonként' }).click();
  await expect(card.getByLabel('A sablon neve')).toHaveValue('Házoldali sáv');
  await card.getByRole('button', { name: 'Mégse' }).click();
  await expect(card.getByLabel('A sablon neve')).toHaveCount(0);
});
