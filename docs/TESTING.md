# Testing guide

## Local, non-destructive checks
- Run `node tests/check-ui-foundation.mjs` for structural IDs, routes, theme/language identifiers, stylesheet paths and protected feature-flag checks.
- Run `git diff --check` before review.
- Serve the repository root over HTTP (not a `file://` URL) so relative CSS/assets and hash routes behave like GitHub Pages. Do not submit forms to production services.
- Run the isolated browser suite from `tests/browser/`: `npm ci`, `npx playwright install chromium`, then `npm test`. It starts a loopback-only HTTP server under `/minecraft-modpack-doctor/`; Playwright creates a fresh browser context per test.
- Network routes are intercepted: Supabase Auth/DB/storage are stubbed, Modrinth uses a deterministic empty-result response, AI requests are mocked, and other external requests are fulfilled locally. This is not live integration verification. Decorative external imagery is replaced by a transparent placeholder in screenshots.
- Generated test reports, traces, screenshots and Playwright dependencies are ignored by Git. Do not commit browser profiles, authentication state or test output.
- The language reload test is marked as an expected failure documenting existing behavior: language selection is not persisted by the current application. Theme persistence is tested separately.

## Browser regression matrix
Viewports: 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844, 360×800.

For each applicable viewport verify:
1. Brand/toolbar alignment; toolbar at the viewport top after scroll; no empty header band, content occlusion or horizontal overflow.
2. Sidebar width/start position, internal short-height scrolling and visible account controls.
3. Home, Creator Hub, Community shortcut, Skin Studio, Java Mods, Bedrock Mobile, Wiki, Scanner and Doctor navigation; browser back/forward and direct hash entry.
4. Community and Creator Hub selected states are mutually exclusive, including the Community shortcut destination.
5. Search submits to the existing Java Mods flow; do not send a live request in a production context.
6. Notifications and Settings dialogs open/close; account login/register UI toggles without authenticating a real user.
7. All four themes (`dark`, `light`, `emerald`, `ender`) and six languages (`en`, `tr`, `de`, `fr`, `es`, `ru`); inspect long German/French/Russian labels and persisted preferences in isolated storage.
8. Keyboard-only focus visibility, Escape/backdrop drawer close, focus return, touch targets, reduced-motion behavior and no background scroll lock after drawer close/resize.
9. Skin Studio local template/edit/preview/export behavior; Scanner empty state with no file selected; Doctor fictional local demo analysis. Avoid AI requests and account writes.
10. Console errors, failed local assets and computed positions/sizes for header, toolbar, sidebar, main content and document scroll width.

## Tests requiring authorized environment
- Email/OAuth, password recovery, real Supabase writes, daily rewards, cloud drafts, wallet and account operations require an approved isolated backend/test account and explicit authorization. Never use production user data for UI testing.
- Migration/policy/storage verification belongs to a separate authorized backend review.
- Cloudflare Worker/AI end-to-end tests require an approved non-production endpoint and provider/privacy review.

Record exact browser, viewport, theme, language, network stubs, console findings and observed measurements. Distinguish browser evidence from static checks; do not report unrun tests as passed.

## GitHub Actions
The proposed workflow is preserved inactive at `docs/workflow-templates/ui-regression.yml.example`; no executable workflow is installed under `.github/workflows/`. After explicit owner approval and verification of free runner/artifact usage and permissions, review the template and copy it to `.github/workflows/ui-regression.yml`. Its push trigger is restricted to this development branch and relevant application, asset or browser-test paths; documentation-only changes do not start it. It uses a standard Ubuntu runner, `contents: read`, pinned official Actions, one Chromium job, a 10-minute timeout and two-day artifact retention. Never dispatch it until those conditions are verified.
