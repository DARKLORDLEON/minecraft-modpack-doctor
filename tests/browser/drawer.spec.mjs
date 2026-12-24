import { test, expect, openApp, saveScreenshot } from './support.mjs';

test('mobile drawer traps focus, makes background inert and restores focus on Escape and backdrop', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  const toggle = page.locator('#mobileNavToggle');
  const drawer = page.locator('#appSidebar');
  const main = page.locator('#appMain');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(drawer).toHaveAttribute('aria-hidden', 'false');
  await expect(main).toHaveJSProperty('inert', true);
  await expect(drawer).toContainText('Minecraft Modpack Doctor');
  await expect.poll(() => drawer.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await saveScreenshot(page, '05-mobile-drawer-open.png');

  await page.keyboard.press('Shift+Tab');
  await expect.poll(() => drawer.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Tab');
  await expect.poll(() => drawer.locator('.sidebar-brand-mobile').evaluate(el => el === document.activeElement)).toBe(true);
  await page.locator('#dashboardGlobalSearch').evaluate(el => el.focus());
  await expect.poll(() => drawer.evaluate(el => el.contains(document.activeElement))).toBe(true);

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(drawer).toHaveAttribute('aria-hidden', 'true');
  await expect(drawer).toHaveJSProperty('inert', true);
  await expect(main).toHaveJSProperty('inert', false);
  await expect(toggle).toBeFocused();
  await expect(page.locator('body')).not.toHaveClass(/mmd-drawer-open/);

  await toggle.click();
  await page.mouse.click(375, 420);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('drawer navigation closes and existing account/settings/notification/wallet dialogs remain reachable', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await openApp(page);
  const toggle = page.locator('#mobileNavToggle');
  const drawer = page.locator('#appSidebar');

  await toggle.click();
  await page.locator('#navWiki').click();
  await expect(page.locator('#page-wiki')).toHaveAttribute('aria-hidden', 'false');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await toggle.click();
  await page.locator('#sideSettingsOpen').click();
  await expect(page.locator('#settingsDialog')).toBeVisible();
  await expect(page.locator('#appMain')).toHaveJSProperty('inert', false);
  await page.locator('[data-close-dialog="settingsDialog"]').click();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await page.locator('#sideNotificationsOpen').click();
  await expect(page.locator('#notificationsDialog')).toBeVisible();
  await page.locator('[data-close-dialog="notificationsDialog"]').click();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await page.locator('#sideWalletOpen').click();
  await expect(page.locator('#emeraldWalletDialog')).toBeVisible();
  await page.locator('[data-close-dialog="emeraldWalletDialog"]').click();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await page.locator('#sideProfileOpen').click();
  await expect(page.locator('#accountDialog')).toBeVisible();
  await page.locator('#authModeSignUp').click();
  await expect(page.locator('#authModeSignUp')).toHaveClass(/active/);
  await page.locator('#accountClose').click();
  await expect(toggle).toBeFocused();
  await expect(drawer).toHaveJSProperty('inert', true);
});

test('resizing from drawer breakpoint to desktop restores the sidebar and page interaction', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await openApp(page);
  await page.locator('#mobileNavToggle').click();
  await expect(page.locator('#appMain')).toHaveJSProperty('inert', true);
  await page.setViewportSize({ width: 901, height: 800 });
  await expect(page.locator('#appSidebar')).toHaveJSProperty('inert', false);
  await expect(page.locator('#appSidebar')).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('body')).not.toHaveClass(/mmd-drawer-open/);
  await page.locator('#navHomeSide').click();
  await expect(page.locator('#page-home')).toHaveAttribute('aria-hidden', 'false');
});
