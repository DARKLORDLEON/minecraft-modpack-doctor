import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const tokens = readFileSync(new URL('../css/tokens.css', import.meta.url), 'utf8');
const shell = readFileSync(new URL('../css/shell.css', import.meta.url), 'utf8');
const homeCss = readFileSync(new URL('../css/home.css', import.meta.url), 'utf8');
const markup = html.split('<script')[0];
// Check every literal markup occurrence, not the number of distinct IDs. IDs assigned later by JavaScript (for example buttonLabel()) are outside this static markup pass.
const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert.deepEqual([...new Set(duplicates)], [], 'HTML contains duplicate IDs');

for (const file of ['css/tokens.css', 'css/shell.css', 'css/home.css']) {
  assert.ok(html.includes(`href="${file}"`), `${file} is linked using a repository-relative URL`);
  assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `${file} exists`);
}
assert.match(markup, /<section class="tab-page is-active" id="page-home" data-page="home">[\s\S]*?<div class="hx-home">[\s\S]*?<section class="hx-hero"/,'Home uses the cinematic dashboard wrapper and hero');
for (const id of ['homeDailyClaimButton', 'homeOpenEmerald', 'homeEmeraldBalance', 'homeWalletHistory', 'homeWalletDetails', 'homePlayerLevel', 'homeXpBalance', 'homeXpLevelNumber', 'homeXpProgress', 'homeFeaturedProjects', 'homeHeroScenePicker', 'homeSceneFortress', 'homeScenePortal', 'homeSceneNight']) {
  assert.ok(ids.includes(id), `Home interaction target #${id} remains`);
}
for (const selector of ['.hx-home', '.hx-hero', '.hx-rewards', '.hx-daily', '.hx-wallet', '.hx-xp', '.hx-project-card']) {
  assert.ok(homeCss.includes(selector), `Home stylesheet includes ${selector}`);
}
assert.match(homeCss, /@media\(max-width:1180px\)/);
assert.match(homeCss, /@media\(max-width:760px\)/);
assert.match(homeCss, /@media\(max-width:640px\)/);
assert.match(html, /anchor\.className="hx-project-card"/);
assert.match(html, /placeholder\.className="hx-project-placeholder"/);
assert.match(html, /copy\.className="hx-project-copy"/);
for (const tab of ['home', 'creators', 'wiki', 'java', 'bedrock', 'skins', 'scanner', 'doctor']) {
  assert.match(html, new RegExp(`id="page-${tab}"`), `page ${tab} exists`);
  assert.ok(html.includes(`data-tab="${tab}"`), `navigation target ${tab} exists`);
}
for (const id of ['dashboardGlobalSearchForm', 'dashboardGlobalSearch', 'headerNotificationsOpen', 'sideProfileOpen', 'sideWalletOpen', 'sideNotificationsOpen', 'sideSettingsOpen', 'accountOpen', 'language', 'appMain', 'appSidebar', 'mobileNavToggle', 'mobileNavScrim']) {
  assert.ok(ids.includes(id), `existing interaction target #${id} remains`);
}
for (const theme of ['dark', 'light', 'emerald', 'ender']) {
  assert.ok(html.includes(`"${theme}"`), `theme ${theme} remains referenced`);
  assert.ok(tokens.includes(`html[data-theme="${theme}"]`), `theme ${theme} has shell tokens`);
}
for (const lang of ['en', 'tr', 'de', 'fr', 'es', 'ru']) {
  assert.ok(html.includes(`tabTranslations.${lang}`), `translation map ${lang} remains`);
  assert.match(html, new RegExp(`tabTranslations\\.${lang}\\,?\\s*\\{[^}]*mobileNavOpen:`), `${lang} has a translated mobile menu label`);
  assert.match(html, new RegExp(`tabTranslations\\.${lang}\\,?\\s*\\{[^}]*sidebarToolsLabel:`), `${lang} has a translated Tools group label`);
  assert.match(html, new RegExp(`Object\\.assign\\(tabTranslations\\.${lang},\\{brandTagline:`), `${lang} has a localized brand tagline`);
}
assert.match(html, /const MMD_LANGUAGE_STORAGE_KEY\s*=\s*"mmd_site_language"/, 'language preference has a stable storage key');
assert.match(html, /function restoreMmdLanguage\(\)/, 'language preference is restored at startup');
assert.match(html, /function changeMmdLanguage\(value\)/, 'all language inputs share one change function');
assert.match(html, /function parseSiteHash\(hash\)/, 'legacy and community hashes are parsed explicitly');
assert.match(html, /const targetHash=\(name==="creators"&&communityShortcutActive\)\?"#page-community":"#page-"\+name/, 'community selection receives a distinct history hash');
assert.match(html, /history\.pushState\(\{siteTab:name,communityShortcut:communityShortcutActive\}/, 'history entries distinguish the community shortcut');
assert.match(shell, /#creatorCommunityTitle\s*\{\s*scroll-margin-top:\s*calc\(var\(--mmd-topbar-height\) \+ 20px\)/, 'community heading clears the fixed toolbar');
assert.match(html, /id="sideLogout" hidden/, 'logout is initially hidden for the guest state');
assert.match(html, /logout\.hidden=!state\.user/, 'logout visibility follows authenticated user state');
assert.match(tokens, /--mmd-on-artwork:\s*#ffffff/);
assert.match(tokens, /--mmd-on-artwork-secondary:\s*#e2e8f0/);
assert.match(shell, /visibility:\s*hidden;\s*transform:\s*translateX\(-105%\);\s*transition:\s*transform 220ms cubic-bezier\(\.22,1,\.36,1\), visibility 0s linear 220ms/);
assert.doesNotMatch(shell, /\.app-sidebar\[aria-hidden="true"\]\s*\{\s*visibility:\s*hidden/, 'closing animation is not interrupted by an immediate visibility rule');
for (const flag of ['PRIVATE_AVATAR_STORAGE_READY', 'ACCOUNT_DELETION_REQUESTS_READY']) {
  assert.match(html, new RegExp(`const ${flag}=false;`), `${flag} remains disabled`);
}
for (const icon of ['home', 'create', 'community', 'skin', 'mods', 'mobile', 'wiki', 'scanner', 'doctor', 'profile', 'wallet', 'settings', 'logout']) {
  assert.ok(html.includes(`id="mmd-icon-${icon}"`), `icon symbol ${icon} exists`);
}
assert.match(shell, /\.app-sidebar \[hidden\]\{display:none!important\}/, 'hidden sidebar controls remain hidden');
assert.match(shell, /\.topbar\s*\{[^}]*top:\s*0/s, 'desktop toolbar is sticky at viewport top');
assert.match(shell, /\.side-menu-link::after\s*\{\s*content:\s*none/s, 'legacy active underline is suppressed in the new selected-state system');
assert.match(shell, /\.side-menu-link:hover span\s*\{[^}]*transform:\s*none/s, 'navigation text and icons do not rotate on hover');
assert.match(shell, /\.app-sidebar\s*\{[^}]*inset:\s*var\(--mmd-topbar-height\)\s+auto\s+0\s+0/s, 'desktop sidebar starts below the aligned brand row');
assert.match(shell, /body\.mmd-drawer-open \.app-sidebar\s*\{[^}]*visibility:\s*visible;[^}]*transform:\s*translateX\(0\)/, 'mobile drawer is made visible as it opens');
assert.match(html, /mobileNavMain\.inert=true/, 'background main area is made inert while the drawer is open');
assert.match(html, /event\.key!=="Tab"/, 'drawer has keyboard focus containment');
assert.match(shell, /\.app-main\s*\{[^}]*padding-top:\s*0/s, 'desktop main has no redundant top offset');
assert.match(shell, /@media\s*\(max-width:\s*900px\)[\s\S]*?\.site-header\s*\{\s*display:\s*none/s, 'mobile brand header does not overlap the compact toolbar');
console.log('UI foundation structural checks passed.');
