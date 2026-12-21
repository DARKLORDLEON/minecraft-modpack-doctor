import { test as base, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

export const BASE_URL = 'http://127.0.0.1:4173/minecraft-modpack-doctor/';
const TRANSPARENT_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lWQAAAAASUVORK5CYII=', 'base64');
const SUPABASE_STUB = `(() => {
  const noSession = { data: { session: null }, error: null };
  const chain = () => ({ select() { return this; }, eq() { return this; }, neq() { return this; }, in() { return this; }, order() { return this; }, limit() { return this; }, maybeSingle: async () => ({ data: null, error: null }), single: async () => ({ data: null, error: null }), then(resolve, reject) { return Promise.resolve({ data: [], error: null }).then(resolve, reject); } });
  window.supabase = { createClient() { return {
    auth: { onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; }, getSession: async () => noSession, signOut: async () => ({ error: null }), signInWithPassword: async () => ({ data: null, error: { message: 'Mock authentication only; no account access.' } }), signUp: async () => ({ data: null, error: { message: 'Mock authentication only; no account access.' } }), signInWithOAuth: async () => ({ data: null, error: { message: 'Mock OAuth only.' } }) },
    from() { return chain(); }, rpc: async () => ({ data: null, error: null }), storage: { from() { return { createSignedUrl: async () => ({ data: null, error: null }), upload: async () => ({ data: null, error: null }), remove: async () => ({ data: null, error: null }) }; } }
  }; } };
})();`;

export const test = base.extend({
  diagnostics: async ({}, use) => {
    await use({ consoleErrors: [], pageErrors: [], blockedExternal: [] });
  },
  page: async ({ page, diagnostics }, use, testInfo) => {
    page.on('console', message => {
      if (message.type() === 'error') diagnostics.consoleErrors.push(message.text());
    });
    page.on('pageerror', error => diagnostics.pageErrors.push(error.stack || error.message));
    await page.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.hostname === '127.0.0.1' && url.port === '4173') {
        await route.continue();
        return;
      }
      diagnostics.blockedExternal.push({ url: `${url.origin}${url.pathname}`, resourceType: request.resourceType(), method: request.method() });
      if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('/@supabase/supabase-js@2')) {
        await route.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: SUPABASE_STUB });
        return;
      }
      if (url.hostname === 'api.modrinth.com' && url.pathname.startsWith('/v2/search')) {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ hits: [], offset: 0, limit: 12, total_hits: 0 }) });
        return;
      }
      if (url.hostname.endsWith('.supabase.co') || url.hostname === 'supabase.co') {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data: [], error: null }) });
        return;
      }
      if (url.hostname.endsWith('.workers.dev')) {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ reply: 'Mock response; no AI request was sent.' }) });
        return;
      }
      if (request.resourceType() === 'image') {
        await route.fulfill({ status: 200, contentType: 'image/png', body: TRANSPARENT_PNG });
        return;
      }
      await route.fulfill({ status: 200, contentType: 'text/plain; charset=utf-8', body: '' });
    });
    await use(page);
    await mkdir(testInfo.outputPath('diagnostics'), { recursive: true });
    await testInfo.attach('browser-diagnostics.json', {
      body: Buffer.from(JSON.stringify(diagnostics, null, 2)),
      contentType: 'application/json',
    });
  },
});

export { expect };

export async function openApp(page, hash = '') {
  await page.goto(`${BASE_URL}${hash}`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#appMain')).toBeVisible();
  await expect(page.locator('.tab-page.is-active')).toHaveCount(1);
}

export function screenshotPath(name) {
  const dir = path.resolve('test-results', 'screenshots');
  return { dir, file: path.join(dir, name) };
}

export async function saveScreenshot(page, name) {
  const target = screenshotPath(name);
  await mkdir(target.dir, { recursive: true });
  await page.screenshot({ path: target.file, fullPage: true, animations: 'disabled' });
  return target.file;
}
