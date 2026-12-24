# Development guidance

## Project
Minecraft Modpack Doctor is DARKLORDLEON's independent Minecraft player/creator platform. The public site is a static Vanilla HTML/CSS/JavaScript application hosted from the repository root on GitHub Pages at `/minecraft-modpack-doctor/`.

## Structure and dependencies
- `index.html`: application markup, existing page styles, translations and application scripts. It is intentionally a legacy single-file app; map selectors, handlers and state before changing it.
- `css/tokens.css`, `css/shell.css`: shared design tokens and application chrome.
- `assets/`: local visual assets. Prefer local, optimized assets and relative URLs.
- `docs/`: architecture, setup, testing, roadmap and release notes.
- `tests/browser/`: pinned, isolated Playwright regression tooling and loopback static server; generated outputs stay ignored.
- `.github/workflows/`: review workflow triggers and permissions before changing CI behavior.
- `supabase/migrations/`: reviewed database changes. Do not edit/apply migrations without explicit authorization.
- External integrations include Supabase Auth/DB/Storage, Modrinth, a separately hosted Cloudflare AI Worker, and selected remote artwork services.

## Safe workflow
1. Inspect `git status`, current branch, baseline and relevant surrounding code before editing. Never discard existing work.
2. Work only on the branch assigned by the environment; review the complete diff and run `git diff --check` and available tests.
3. Keep changes scoped and reversible. Do not rewrite `index.html` wholesale, add a framework/build requirement, or introduce a runtime icon CDN.
4. Keep static hosting compatible: use deployment-base-aware relative paths (for example `css/shell.css`), no root-domain assumptions, and no production deployment without explicit approval.
5. Do not modify production services, Supabase configuration/data, Cloudflare, GitHub Pages settings or user data without explicit approval. No destructive operation without explicit approval.
6. Do not put credentials, secrets, private user data or service-role keys in source, logs, docs or browser code. Treat browser-supplied balances, roles and review state as untrusted.

## Product invariants
- Preserve existing routes, IDs, event bindings, hash navigation and application features unless a compatibility plan and regression coverage exist.
- Preserve themes `dark`, `light`, `emerald`, `ender`, their preference key, and languages `en`, `tr`, `de`, `fr`, `es`, `ru`. Translate every new user-facing string in all six languages.
- Keep `PRIVATE_AVATAR_STORAGE_READY` and `ACCOUNT_DELETION_REQUESTS_READY` false until independently authorized backend/security verification.
- Do not change wallet accounting, rewards, Creator XP, publishing/moderation rules, Scanner/Doctor algorithms, AI provider behavior or Skin Studio drawing algorithms as part of UI work.
- Do not invent users, balances, Premium benefits or working capabilities.

## Review and tests
- Check all supported viewports, themes, languages, keyboard focus, reduced motion, and navigation back/forward behavior when browser testing is available.
- Clearly distinguish static checks from browser tests and backend integration tests. Never claim a test ran if it did not.
- Update `docs/PROJECT_STATE.md`, `docs/DESIGN_SYSTEM.md`, `docs/TESTING.md` or `docs/ROADMAP.md` when their described state changes.
