import { test, expect, openApp } from './support.mjs';

const routes = [
  ['Home', 'home', '#page-home'],
  ['Creator Hub', 'creators', '#page-creators'],
  ['Skin Studio', 'skins', '#page-skins'],
  ['Java Mods', 'java', '#page-java'],
  ['Bedrock Mobile', 'bedrock', '#page-bedrock'],
  ['Wiki', 'wiki', '#page-wiki'],
  ['Scanner', 'scanner', '#page-scanner'],
  ['Doctor', 'doctor', '#page-doctor'],
];

test('all existing destinations and the Community shortcut select the correct page', async ({ page, diagnostics }) => {
  await openApp(page);
  for (const [label, tab, hash] of routes.slice(1)) {
    await page.locator(`#appSidebar a[data-tab="${tab}"]:not([data-community-shortcut])`).click();
    await expect(page).toHaveURL(new RegExp(`${hash}$`));
    await expect(page.locator(`[data-page="${tab}"]`)).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('.tab-page.is-active')).toHaveCount(1);
    await expect(page.locator(`#appSidebar a[data-tab="${tab}"]:not([data-community-shortcut])`)).toHaveAttribute('aria-current', 'page');
  }

  await page.locator('#navCommunitySide').click();
  await expect(page).toHaveURL(/#page-community$/);
  await expect(page.locator('#page-creators')).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('#navCommunitySide').locator('xpath=..')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#navCreatorsSide').locator('xpath=..')).not.toHaveAttribute('aria-current', 'page');

  await page.locator('#navCreatorsSide').click();
  await expect(page.locator('#navCreatorsSide').locator('xpath=..')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#navCommunitySide').locator('xpath=..')).not.toHaveAttribute('aria-current', 'page');
  await page.locator('#navHomeSide').click();
  await expect(page.locator('#page-home')).toHaveAttribute('aria-hidden', 'false');
  expect(diagnostics.pageErrors).toEqual([]);
});

test('hash navigation supports browser back and forward', async ({ page }) => {
  await openApp(page);
  await page.locator('#navWiki').click();
  await expect(page).toHaveURL(/#page-wiki$/);
  await page.locator('#navMods').click();
  await expect(page).toHaveURL(/#page-java$/);
  await page.goBack();
  await expect(page.locator('#page-wiki')).toHaveAttribute('aria-hidden', 'false');
  await page.goBack();
  await expect(page.locator('#page-home')).toHaveAttribute('aria-hidden', 'false');
  await page.goForward();
  await expect(page.locator('#page-wiki')).toHaveAttribute('aria-hidden', 'false');
  await page.goForward();
  await expect(page.locator('#page-java')).toHaveAttribute('aria-hidden', 'false');
  await page.locator('#navCommunitySide').click();
  await expect(page.locator('#navCommunitySide').locator('xpath=..')).toHaveAttribute('aria-current', 'page');
  await page.locator('#navCreatorsSide').click();
  await expect(page.locator('#navCreatorsSide').locator('xpath=..')).toHaveAttribute('aria-current', 'page');
  await page.goBack();
  await expect(page.locator('#navCommunitySide').locator('xpath=..')).toHaveAttribute('aria-current', 'page');
  await page.goForward();
  await expect(page.locator('#navCreatorsSide').locator('xpath=..')).toHaveAttribute('aria-current', 'page');
});
