# Minecraft Modpack Doctor

An independent Minecraft troubleshooting and creator-tools project by **DARKLORDLEON**.

**Live preview:** https://darklordleon.github.io/minecraft-modpack-doctor/

## Current preview features

- Responsive player dashboard with a single left navigation, searchable workspace, player profile, Emerald wallet, XP level, announcements, quick-access cards, and live Modrinth project listings.
- Four persistent appearance presets: Midnight Dark, Bright Light, Emerald Forest, and Ender Purple.
- Creator Hub and Community shortcuts; the Creator Hub “NEW” indicator disappears after the first visit.
- Secondary-page Minecraft artwork for Modrinth discovery, Wiki, Bedrock Mobile, Skin Studio, Creator Hub, Mod Scanner, and Modpack Doctor.
- Homepage and section backgrounds sourced from Pixabay; Minecraft block/item renders sourced from Block Render.
- Minecraft crash-log analysis and troubleshooting interface.
- AI troubleshooting interface (the external Worker/provider setup still needs a provider-terms and operational review before public promotion).
- Mod discovery through the Modrinth API.
- Minecraft information sections and Bedrock/mobile topics.
- Local Skin Studio.
- Creator Hub local drafts plus Supabase cloud drafts and project review submissions.
- Approved community project catalogue with creator links, likes, comments, and private favorites.
- Emeralds wallet with a database-enforced daily reward of 10 Emeralds, a direct claim button on the dashboard, balance/history, and a separate creator XP balance.
- Supabase account/profile with email sign-in, profile editing, and original voxel avatar presets.

The site is an evolving community preview, not a finished public marketplace. Community submissions require manual review before appearing in the public catalogue.

## What's not ready for public use yet

- Custom profile-photo uploads are paused in the frontend until the private-storage migration is applied and verified.
- The account-deletion request control is hidden until its database migration is applied and manually tested. Requests will be reviewed and processed by the authorised project operator; they do not delete accounts automatically.
- Project submissions enter a pending-review queue; they become public only after manual approval. Project reports are connected to a manual review queue; there is no in-site moderator dashboard or comment-reporting workflow yet.
- Project files (JAR/ZIP and other assets) are not uploaded or hosted by this preview. The catalogue opens the creator's official project page.
- Comments are held for review before they appear publicly. Likes and private favorites are connected to account records.
- Emeralds currently support a daily reward of 10 Emeralds, balance/history, and a dashboard claim action. Coin purchases, paid downloads, real-money payments, and cash-out are not enabled.
- Creator XP is displayed from the separate ledger; automated creator rewards and public levels/badges are not enabled.
- Creator drafts can remain local or be saved to the signed-in user's Supabase account.
- The external AI Worker implementation is not in this repository, so its secrets, rate limits, logging, and data-retention behaviour have not been independently reviewed.



## Interface design

The interface uses a single left-side navigation instead of duplicate top and side menus. The workspace header keeps search, language, notifications, Emerald balance, and the player account together. The homepage combines the first visual reference's cinematic Minecraft banner and Daily Reward / Emerald Wallet / XP cards with the second reference's readable quick-access cards and live Modrinth project catalogue.

Appearance preferences are saved locally in the current browser. Choosing a theme does not change account data or send a preference to Supabase.

## Visual asset credits

The homepage combines a clean creator dashboard with a Minecraft adventure-world atmosphere. External visuals are attributed here:

- **Fortress courtyard:** [AdultsOnlyMinecraft — Minecraft Castle Render](https://pixabay.com/illustrations/minecraft-castle-render-video-game-529461/), Pixabay Content License.
- **Nether portal scene:** [SkyeWeste — Minecraft Portal](https://pixabay.com/illustrations/minecraft-portal-gaming-play-1578068/), Pixabay Content License.
- **Moonlit castle scene:** [AdultsOnlyMinecraft — Minecraft Castle Night](https://pixabay.com/illustrations/minecraft-castle-night-illuminated-529455/), Pixabay Content License.
- **Grass-block logo, Emerald block, Emerald items and interface item icons:** [Block Render](https://blockrender.dev/). It creates transparent isometric block renders and crisp item sprites from Minecraft Java Edition assets. This is an unofficial fan tool and is not affiliated with Mojang or Microsoft.
- **Default player avatar:** [MCHeads](https://mc-heads.net/), using its documented MHF Steve avatar endpoint.

The Minecraft assets remain subject to Mojang/Microsoft's rules for fan-made projects. Minecraft Modpack Doctor is an independent project and is not an official Minecraft product.

## Shared interface foundation

The application shell uses the local design tokens in `css/tokens.css` and shared navigation/toolbar rules in `css/shell.css`. It remains a static Vanilla HTML/CSS/JavaScript site with no mandatory build step. Desktop uses one left sidebar; narrower screens use an accessible navigation drawer. Existing page-specific styling remains in `index.html` and is being separated gradually.

Development continuity and verification guidance:

- [Agent instructions](AGENTS.md)
- [Current project state](docs/PROJECT_STATE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Testing guide](docs/TESTING.md)
- [Roadmap](docs/ROADMAP.md)

Run the dependency-free structural check with `node tests/check-ui-foundation.mjs`.

## Site policies

- [Privacy notice](privacy.html) — current preview data flows and third-party services.
- [Community guidelines](community-guidelines.html) — standards planned for future public submissions.
- [Preview terms](terms.html) — draft terms that require review before full public launch.
- [Release-readiness checklist](docs/RELEASE_READINESS.md).

These policy pages are drafts for an evaluation build. They are not a substitute for review of applicable local requirements and provider terms.

## Backend setup and migrations

The account/profile backend uses Supabase Auth, Postgres, and Storage. Read [the Supabase setup guide](docs/SUPABASE_SETUP.md) before making backend changes.

- [Community foundation migration](supabase/migrations/202612200001_community_foundation.sql)
- [Profile-avatar storage migration](supabase/migrations/202612200002_profile_avatars.sql)
- [Private avatars and deletion requests migration](supabase/migrations/202612200003_private_avatars_and_deletion_requests.sql)

**Important:** migration 003 has been added to the repository but is not confirmed as applied to the connected Supabase project. The site deliberately keeps custom photo upload and account-deletion requests disabled until that migration and its access policies are verified.

The AI troubleshooting endpoint is deployed separately as a Cloudflare Worker. Its source and operational controls are not part of this repository and must be reviewed separately.

## Provider and safety review

Before opening public registrations or promoting account/AI services, the project operator and a parent or guardian should review the current terms, age requirements, privacy terms, and intended-use restrictions of each third-party provider. Do not create accounts or operate services in a way that bypasses provider rules. If a provider does not permit this project's intended use, choose an allowed alternative before launch.

## Security

- The browser may use only the Supabase project URL and publishable key, with Row Level Security enabled.
- Never commit Supabase secret/service-role keys, Google OAuth client secrets, database passwords, or other private credentials.
- Wallet credits, creator XP, review status, and purchases must remain server/database controlled.
- Never paste passwords, API keys, private crash logs, or personal data into the AI assistant.

## Credits

Created and maintained by **DARKLORDLEON**. Minecraft is a trademark of Mojang Studios / Microsoft; this independent project is not affiliated with or endorsed by them.
