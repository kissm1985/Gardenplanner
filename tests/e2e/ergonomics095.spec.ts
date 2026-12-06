// Usability fixes, third round (0.9.5).
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { menuItem } from './helpers';

const version = JSON.parse(readFileSync('package.json', 'utf8')).version as string;

test('readable toolbar, View sheet groups, shortcuts list, hidden page heading', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();

  // Toolbar labels: at least 11 px, none cut off.
  const labels = await page.$$eval('.toolbar .tool', (ts) =>
    ts.map((t) => {
      const l = [...t.querySelectorAll<HTMLElement>('.tool-label, .tool-label span')].filter((x) => x.offsetWidth > 0 && !x.querySelector('span')).pop()!;
      return { size: parseFloat(getComputedStyle(l).fontSize), fits: l.getBoundingClientRect().width <= t.getBoundingClientRect().width + 0.5 };
    }),
  );
  for (const l of labels) {
    expect(l.size).toBeGreaterThanOrEqual(11);
    expect(l.fits).toBe(true);
  }

  // One h1 for screen readers: project and area.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/ – Házoldali sáv$/);

  // View sheet: common switches first, the rest folded.
  await menuItem(page, 'Nézet és rétegek');
  const dlg = page.locator('dialog[open]');
  await expect(dlg.locator('legend').first()).toHaveText('Gyakori');
  await expect(dlg.getByLabel('Méretvonalak')).toBeVisible();
  await expect(dlg.getByLabel('Tőtáv-körök')).toBeHidden();
  await dlg.locator('.view-advanced summary').click();
  await expect(dlg.getByLabel('Tőtáv-körök')).toBeVisible();
  await dlg.locator('.sheet-head button[aria-label="Bezárás"]').click();

  // "?" lists the shortcuts; the menu has it too.
  await page.locator('.plan-svg').focus();
  await page.keyboard.press('Shift+?');
  await expect(page.locator('dialog[open] .sheet-head')).toContainText('Billentyűparancsok');
  await expect(page.locator('dialog[open] .shortcut-list')).toContainText('Nagyítás, kicsinyítés');
  await page.locator('dialog[open] .sheet-head button[aria-label="Bezárás"]').click();
  await menuItem(page, 'Billentyűparancsok');
  await expect(page.locator('dialog[open] kbd').first()).toHaveText(/(Ctrl|⌘)\+Z/);
  await page.locator('dialog[open] .sheet-head button[aria-label="Bezárás"]').click();
  await expect(page.locator('.topbar').getByRole('button', { name: 'Visszavonás' })).toHaveAttribute('title', /Visszavonás \((Ctrl|⌘)\+Z\)/);
});

test('quick actions: search first, whole step rows; palette fade and short sizes; spare hint', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();

  await menuItem(page, 'Gyors műveletek');
  const dlg = page.locator('dialog[open]');
  const first = dlg.locator('.quick-panel > *').first();
  await expect(first).toHaveAttribute('type', 'search');
  await dlg.getByRole('button', { name: /Növények elhelyezése/ }).click();
  await expect(page.getByRole('button', { name: 'Növény', exact: true })).toHaveAttribute('aria-pressed', 'true');

  // Palette: more cards follow → the edge fades; a tree's size is in metres.
  await expect(page.locator('.palette-strip')).not.toHaveClass(/is-end/);
  await page.getByLabel('Növény keresése').fill('ámbrafa');
  await expect(page.locator('.palette-meta').first()).toHaveText(/^↕\d+([,.]\d)? ↔\d+([,.]\d)? m$/);
  await page.getByLabel('Növény keresése').fill('levendula');
  await expect(page.locator('.palette-meta').first()).toHaveText(/^↕\d+ ↔\d+ cm$/);
  await expect(page.locator('.palette-strip')).toHaveClass(/is-end/);

  await page.getByRole('button', { name: 'Lista', exact: true }).click();
  await expect(page.locator('.reserve-hint')).toContainText('pótlásra');
  await expect(page.getByRole('heading', { level: 2, name: /Növénylista/i })).toBeVisible();
});

test("start page: Continue is the main action; after an update a what's-new note shows once", async ({ page }) => {
  // This device last saw an old version.
  await page.addInitScript(() => {
    if (!localStorage.getItem('kerttervezo:seen-version')) localStorage.setItem('kerttervezo:seen-version', '0.0.1');
  });
  await page.goto('/');
  await page.getByRole('button', { name: /Kezdés/ }).click();
  await page.getByRole('button', { name: /Kezdőoldal/ }).click();

  await expect(page.locator('.home-continue')).toHaveCSS('background-color', /rgb\(/);
  await expect(page.locator('.home-new-project')).not.toHaveClass(/btn-primary/);

  const note = page.locator('.whats-new');
  await expect(note).toContainText(`Frissült a Planterra: ${version}.`);
  await note.getByRole('button', { name: 'Mi változott?' }).click();
  await expect(note.locator('.release-notes h2')).toHaveCount(1);
  await expect(note.locator('.release-notes h2')).toContainText(version);
  await note.getByRole('button', { name: 'Rendben' }).click();
  await expect(note).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.whats-new')).toHaveCount(0);
});
