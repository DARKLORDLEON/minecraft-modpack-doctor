import { test, expect, openApp, saveScreenshot } from './support.mjs';

const viewports = [
  { width: 1920, height: 1080, name: '1920x1080' },
  { width: 1440, height: 900, name: '1440x900' },
  { width: 1366, height: 768, name: '1366x768' },
  { width: 1024, height: 768, name: '1024x768' },
  { width: 768, height: 1024, name: '768x1024' },
  { width: 390, height: 844, name: '390x844' },
  { width: 360, height: 800, name: '360x800' },
  { width: 899, height: 800, name: '899x800' },
  { width: 900, height: 800, name: '900x800' },
  { width: 901, height: 800, name: '901x800' },
];

for (const viewport of viewports) {
  test(`shell layout at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await openApp(page);
    const metrics = await page.evaluate(() => {
      const rect = selector => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const box = element.getBoundingClientRect();
        return { top: box.top, left: box.left, right: box.right, bottom: box.bottom, width: box.width, height: box.height };
      };
      const sidebar = rect('#appSidebar');
      const toolbar = rect('.topbar');
      const brand = rect('.site-header');
      const main = rect('main');
      const icon = rect('#appSidebar .side-menu-icon svg');
      const link = document.querySelector('#navHomeSide');
      return {
        viewport: { width: document.documentElement.clientWidth, height: innerHeight },
        document: { scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth },
        brand, sidebar, toolbar, main, icon,
        navigationFont: link ? getComputedStyle(link).fontSize : null,
        groupFont: getComputedStyle(document.querySelector('#sidebarToolsLabel')).fontSize,
      };
    });
    console.log(`LAYOUT_METRICS ${viewport.name} ${JSON.stringify(metrics)}`);
    expect(metrics.document.scrollWidth).toBeLessThanOrEqual(metrics.document.clientWidth);
    expect(metrics.toolbar.top).toBeCloseTo(0, 0);
    expect(metrics.toolbar.height).toBeGreaterThanOrEqual(64);
    expect(metrics.main.top).toBeGreaterThanOrEqual(metrics.toolbar.bottom - 1);
    expect(Number.parseFloat(metrics.navigationFont)).toBeGreaterThanOrEqual(14);
    expect(Number.parseFloat(metrics.groupFont)).toBeGreaterThanOrEqual(10);
    expect(metrics.icon.width).toBeGreaterThanOrEqual(20);

    if (viewport.width > 900) {
      expect(metrics.brand.top).toBeCloseTo(0, 0);
      expect(metrics.brand.height).toBeCloseTo(metrics.toolbar.height, 0);
      expect(metrics.sidebar.left).toBeCloseTo(0, 0);
      expect(metrics.sidebar.top).toBeCloseTo(metrics.toolbar.bottom, 0);
      expect(metrics.main.left).toBeCloseTo(metrics.sidebar.width, 0);
      await page.evaluate(() => window.scrollTo(0, 700));
      await expect.poll(() => page.locator('.topbar').evaluate(el => el.getBoundingClientRect().top)).toBeCloseTo(0, 0);
      if (viewport.width === 1920) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await saveScreenshot(page, '01-home-desktop-1920.png');
        await page.evaluate(() => window.scrollTo(0, 700));
        await saveScreenshot(page, '02-home-scrolled-desktop.png');
      }
      if (viewport.width === 1366) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await saveScreenshot(page, '03-home-laptop-1366.png');
      }
      await page.locator('#sideLogout').scrollIntoViewIfNeeded();
      const logout = await page.locator('#sideLogout').boundingBox();
      expect(logout).not.toBeNull();
      expect(logout.y).toBeGreaterThanOrEqual(0);
      expect(logout.y + logout.height).toBeLessThanOrEqual(viewport.height + 1);
    } else {
      expect(metrics.brand.width).toBe(0);
      expect(metrics.toolbar.left).toBeCloseTo(0, 0);
      expect(metrics.sidebar.top).toBeCloseTo(0, 0);
      await expect(page.locator('#mobileNavToggle')).toBeVisible();
      await expect(page.locator('#appSidebar')).toHaveAttribute('aria-hidden', 'true');
      const toolbarRight = await page.locator('.topbar').evaluate(el => el.getBoundingClientRect().right);
      expect(toolbarRight).toBeLessThanOrEqual(viewport.width + 1);
      if (viewport.width === 390) await saveScreenshot(page, '04-home-mobile-390.png');
    }
  });
}
