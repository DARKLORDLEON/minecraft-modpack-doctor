import { test, expect, openApp, saveScreenshot } from './support.mjs';

const toolsByLanguage = {
  en: 'TOOLS', tr: 'ARAÇLAR', de: 'WERKZEUGE', fr: 'OUTILS', es: 'HERRAMIENTAS', ru: 'ИНСТРУМЕНТЫ',
};

test('all four themes render in the shell and the saved theme survives an isolated reload', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  for (const theme of ['dark', 'light', 'emerald', 'ender']) {
    await page.locator('#sideSettingsOpen').click();
    await page.locator('#settingsTheme').selectOption(theme);
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(page.locator('#settingsThemeStatus')).toBeVisible();
    await page.locator('[data-close-dialog="settingsDialog"]').click();
  }
  await expect.poll(() => page.evaluate(() => localStorage.getItem('mmd_site_theme'))).toBe('ender');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'ender');
});

test('all six language controls translate the new navigation labels at narrow width without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await openApp(page);
  for (const [language, label] of Object.entries(toolsByLanguage)) {
    await page.locator('#language').selectOption(language);
    await expect(page.locator('#sidebarToolsLabel')).toHaveText(label);
    await page.locator('#mobileNavToggle').click();
    await expect(page.locator('#appSidebar')).toBeVisible();
    await expect(page.locator('#mobileNavToggle')).toHaveAttribute('aria-label', /.+/);
    const widths = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
    expect(widths.document).toBeLessThanOrEqual(widths.viewport);
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobileNavToggle')).toBeFocused();
    if (language === 'tr') await saveScreenshot(page, '10-home-turkish.png');
  }
});

test('language preference persists across reload and synchronizes the settings control', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await page.locator('#language').selectOption('tr');
  await expect(page.locator('#language')).toHaveValue('tr');
  await expect(page.locator('#settingsLanguage')).toHaveValue('tr');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('mmd_site_language'))).toBe('tr');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('#language')).toHaveValue('tr');
  await expect(page.locator('#settingsLanguage')).toHaveValue('tr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});
