# Minecraft Modpack Doctor

An independent Minecraft troubleshooting and creator-tools project by **DARKLORDLEON**.

**Live preview:** https://darklordleon.github.io/minecraft-modpack-doctor/

## Current preview features

- Minecraft crash-log analysis and troubleshooting interface.
- AI troubleshooting interface (the external Worker/provider setup still needs a provider-terms and operational review before public promotion).
- Mod discovery through the Modrinth API.
- Minecraft information sections and Bedrock/mobile topics.
- Local Skin Studio.
- Creator Hub drafts saved locally in the browser.
- Supabase account/profile milestone with email sign-in, profile editing, and original voxel avatar presets.

The site is an evolving preview, not a finished public community or marketplace.

## What's not ready for public use yet

- Custom profile-photo uploads are paused in the frontend until the private-storage migration is applied and verified.
- The account-deletion request control is hidden until its database migration is applied and manually tested. Requests will be reviewed and processed by the authorised project operator; they do not delete accounts automatically.
- Public project publishing, project-file uploads, community comments/reactions, public favorites, moderation dashboard, creator XP, Dark Coins, and purchases are not complete end-to-end features.
- Creator Hub drafts remain on the user's device and are not shared with other users.
- The external AI Worker implementation is not in this repository, so its secrets, rate limits, logging, and data-retention behaviour have not been independently reviewed.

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
