import { test, expect, openApp, saveScreenshot } from './support.mjs';

test('global search uses only the deterministic Modrinth mock', async ({ page, diagnostics }) => {
  await openApp(page);
  await page.locator('#dashboardGlobalSearch').fill('Sodium');
  await page.locator('#dashboardGlobalSearch').press('Enter');
  await expect(page).toHaveURL(/#page-java$/);
  await expect(page.locator('#modQuery')).toHaveValue('Sodium');
  await expect(page.locator('#modResultsStatus')).toBeVisible();
  expect(diagnostics.blockedExternal.some(entry => entry.url.startsWith('https://api.modrinth.com/v2/search'))).toBe(true);
});

test('settings, notifications, wallet guest state and sign-in/registration dialogs are locally reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  await page.locator('#sideSettingsOpen').click();
  await expect(page.locator('#settingsDialog')).toBeVisible();
  await saveScreenshot(page, '06-settings-dialog.png');
  await page.locator('[data-close-dialog="settingsDialog"]').click();

  await page.locator('#sideNotificationsOpen').click();
  await expect(page.locator('#notificationsDialog')).toBeVisible();
  await page.locator('[data-close-dialog="notificationsDialog"]').click();

  await page.locator('#emeraldWalletOpen').click();
  await expect(page.locator('#emeraldWalletDialog')).toBeVisible();
  await expect(page.locator('#emeraldWalletDialog')).toContainText(/Emerald|Emeralds/i);
  await page.locator('[data-close-dialog="emeraldWalletDialog"]').click();

  await page.locator('#accountOpen').click();
  await expect(page.locator('#accountDialog')).toBeVisible();
  await expect(page.locator('#accountOpenLabel')).toHaveCount(1);
  await page.locator('#authModeSignUp').click();
  await expect(page.locator('#authModeSignUp')).toHaveClass(/active/);
  await expect(page.locator('#authUsernameWrap')).toBeVisible();
  await page.locator('#authModeSignIn').click();
  await expect(page.locator('#authModeSignIn')).toHaveClass(/active/);
  await page.locator('#accountClose').click();
});

test('Wiki search/filter, Scanner empty state and local Doctor demo work without external writes', async ({ page }) => {
  await openApp(page);
  await page.locator('#navWiki').click();
  await expect(page.locator('#wikiGrid .wiki-card')).toHaveCount(6);
  await page.locator('#wikiSearch').fill('mpd-no-matching-guide-2841');
  await expect(page.locator('#wikiNoResults')).toBeVisible();
  await page.locator('#wikiSearch').fill('');
  await page.locator('#wikiFilterTech').click();
  await expect(page.locator('#wikiFilterTech')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#wikiFilterAll').click();

  await page.locator('#navScanner').click();
  await expect(page.locator('#scannerStatus')).toContainText(/Choose|folder|JAR/i);
  await expect(page.locator('#runScanner')).toBeDisabled();
  await expect(page.locator('#scannerResultsPanel')).toBeHidden();
  await page.locator('#clearScanner').click();

  await page.locator('#navDoctor').click();
  await page.locator('#demoLog').click();
  await expect(page.locator('#result')).not.toBeEmpty();
  await expect(page.locator('#result')).toContainText(/DEMO ONLY|normal|crash/i);
  await saveScreenshot(page, '12-doctor-desktop.png');
});

test('Skin Studio initializes starter texture and visible canvas previews', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  await page.locator('#navSkins').click();
  await expect(page.locator('.skin-editor-shell')).toBeVisible();
  await expect(page.locator('#skin3DCanvas')).toBeVisible();
  const pixels = await page.locator('#skinPaintView').evaluate(canvas => {
    const context = canvas.getContext('2d');
    const image = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const colors = new Set();
    for (let i = 0; i < image.length; i += 4) colors.add(`${image[i]},${image[i + 1]},${image[i + 2]},${image[i + 3]}`);
    return { width: canvas.width, height: canvas.height, uniqueColors: colors.size };
  });
  expect(pixels.width).toBeGreaterThan(0);
  expect(pixels.height).toBeGreaterThan(0);
  expect(pixels.uniqueColors).toBeGreaterThan(1);
  const preview = await page.locator('#skin3DCanvas').evaluate(canvas => {
    const context = canvas.getContext('2d');
    const image = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let painted = 0;
    for (let i = 3; i < image.length; i += 4) if (image[i] > 0) painted++;
    return { width: canvas.width, height: canvas.height, paintedPixels: painted };
  });
  expect(preview.width).toBeGreaterThan(0);
  expect(preview.height).toBeGreaterThan(0);
  expect(preview.paintedPixels).toBeGreaterThan(10);
  await saveScreenshot(page, '11-skin-studio-desktop.png');
});

test('default light, emerald and Ender shell screenshots', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openApp(page);
  for (const [theme, screenshot] of [['light', '07-home-light-theme.png'], ['emerald', '08-home-emerald-theme.png'], ['ender', '09-home-ender-theme.png']]) {
    await page.locator('#sideSettingsOpen').click();
    await page.locator('#settingsTheme').selectOption(theme);
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await page.locator('[data-close-dialog="settingsDialog"]').click();
    await saveScreenshot(page, screenshot);
  }
});

test('smoke path records page exceptions and never sends a live integration request', async ({ page, diagnostics }) => {
  await openApp(page);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(diagnostics.pageErrors).toEqual([]);
  expect(diagnostics.blockedExternal.every(entry => entry.url.startsWith('https://'))).toBe(true);
});
