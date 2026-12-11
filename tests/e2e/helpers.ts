import type { Page } from '@playwright/test';

/** Items that live in the top bar's ⋯ menu (Project, Visualisation, Dark/Light mode, language…). */
export async function menuItem(page: Page, name: string | RegExp) {
  await page.getByRole('button', { name: /^(Menü|Menu)$/ }).click();
  await page.getByRole('menuitem', { name }).click();
}

/** View and layers: a button of the top bar since 0.12.0. */
export async function openView(page: Page) {
  await page
    .locator('.top-actions')
    .getByRole('button', { name: /^(Nézet és rétegek|View and layers)$/ })
    .click();
}

/** New projects open in the concept view (0.9.0); tests that read plant codes switch to the standard symbols. */
export async function symbolView(page: Page) {
  await openView(page);
  await page
    .locator('dialog[open]')
    .getByText(/Alap: színes jel|Standard: coloured symbol/)
    .click();
  await page.locator('dialog[open] .sheet-head button[aria-label="Bezárás"], dialog[open] .sheet-head button[aria-label="Close"]').first().click();
}

/** From the start page (projects): open the current project's page, then one of its areas. */
export async function openArea(page: Page, name?: string) {
  await page.locator('.home-project.is-current').first().click();
  const card = name ? page.locator('.home-area', { hasText: name }) : page.locator('.home-area').first();
  await card.click();
}

/** From the start page: a new, empty project, then the new-area form inside it. */
export async function newProjectArea(page: Page) {
  await page.getByRole('button', { name: '+ Új projekt' }).click();
  await page.getByRole('button', { name: 'Projekt létrehozása' }).click();
  await page.locator('.project-page .tpl-own').click();
}
