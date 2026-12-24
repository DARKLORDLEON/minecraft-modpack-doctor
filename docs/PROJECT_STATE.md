# Project state

**Snapshot:** MPD-002 UI foundation work, 20 December 2026. This document records repository-visible implementation and available metadata, not a claim of production readiness.

## Platform
- Static GitHub Pages site; Vanilla HTML/CSS/JavaScript. No mandatory build system or framework.
- The main application remains in `index.html`; shared shell tokens and rules live in `css/tokens.css` and `css/shell.css`.
- Integrations include Supabase Auth/Postgres/Storage, Modrinth search, and an externally deployed Cloudflare AI Worker whose source is not in this repository.

## Implemented in source (not thereby browser-tested)
- Dashboard pages: Home, Creator Hub/Community, Skin Studio, Java Mods, Bedrock Mobile, Wiki, Scanner, Doctor/AI assistant.
- Hash-based page navigation, themes, translations, account UI, local and cloud draft paths, and local Scanner/Doctor/Skin Studio logic.
- Supabase-related source includes profiles, projects, comments, reactions, favorites, reports, wallet/XP ledgers and related UI/service logic.

## Feature gates and limits
- `PRIVATE_AVATAR_STORAGE_READY = false` and `ACCOUNT_DELETION_REQUESTS_READY = false` remain disabled in `index.html`.
- README documents project review, pending comments, manual moderation limits, and no public project-file hosting. Check those source documents before describing availability.
- The repository contains migrations 001–003. A successful application of migration 003 is **unverified**; the migration listing returned no applied entries during the available metadata check. The observed avatar bucket was public, so custom avatar upload/deletion-request UI must stay gated.
- The AI Worker implementation, its secrets, rate limits and data retention are outside the repository and remain unverified here.

## Known engineering risks
- Large `index.html` combines page markup, older CSS, translation maps and application behavior; make focused changes and map dependencies first.
- CSS cascade has overlapping historical/page-specific rules. Shared shell is separated, but page-specific styles are not fully tokenized.
- Remote services/assets can fail independently. Browser/network checks are needed to assess fallbacks.
- Language changes update interface text but are not written to browser storage in the current source; selection resets after reload unless a future, separately reviewed preference change is made.
- Auth, wallet and community flows require authorized end-to-end testing; source presence is not proof of successful behavior.

## Verification boundary
- `tests/check-ui-foundation.mjs` provides the dependency-free structural check; `tests/browser/` contains the isolated Playwright suite and path-aware loopback static server.
- Browser test cases are discoverable with `npm run test:list` from `tests/browser`; the real Chromium suite remains unexecuted in the current sandbox because the official browser download host is network-blocked.
- The proposed UI workflow is stored inactive in `docs/workflow-templates/ui-regression.yml.example`; there are no executable repository workflows. Runner/artifact no-charge allowance was not verified, and no run has been initiated.
- Visual layout, remote services, real Auth and database writes remain separate checks; never execute production writes for a UI check. See `docs/TESTING.md`.
