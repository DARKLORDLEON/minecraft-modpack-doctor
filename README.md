# Minecraft Modpack Doctor

An evolving Minecraft troubleshooting and creator-community project.

**Live preview:** https://darklordleon.github.io/minecraft-modpack-doctor/

## What is available in the preview

- Minecraft troubleshooting interface and AI assistant entry point.
- Informational sections for Minecraft modding and mobile/Bedrock topics.
- Local tools, including the modpack scanner and Skin Studio.
- Supabase email/password account flow, profile editing, built-in voxel avatars, and custom profile-photo upload.
- A Creator Hub interface for drafting project ideas locally in the browser.

The current preview is an evolving build. Some sections are informational or local-only; their presence in the UI does not mean that cloud publishing or community workflows are active.

## Current release stage

**Public preview / evaluation build — not a full public community launch.**

The account and profile milestone is connected to Supabase. The project owner has confirmed a successful email verification and the latest profile-photo selection fix. The latest GitHub Pages deployment also completed successfully.

Still not available as complete end-to-end services:

- Public project publishing and project-file uploads.
- Public comments, reactions, favorites, and community moderation tools.
- Creator XP, Dark Coins rewards, and storefront purchases.
- Public profile pages, account deletion, and complete privacy/community-policy pages.

Creator Hub drafts are currently stored in the browser; they are not uploaded to a shared server or visible to other users.

See [the release-readiness checklist](docs/RELEASE_READINESS.md) for the audit, confirmed items, known limitations, and launch gates.

## Backend setup and architecture

The account/profile backend uses Supabase Auth, Postgres, and Storage.

- [Supabase setup guide](docs/SUPABASE_SETUP.md)
- [Community platform plan](docs/COMMUNITY_PLATFORM_PLAN.md)
- [Initial database migration](supabase/migrations/202612200001_community_foundation.sql)
- [Profile-avatar storage migration](supabase/migrations/202612200002_profile_avatars.sql)

The AI troubleshooting endpoint is deployed separately as a Cloudflare Worker. Its server-side implementation and operational controls are not part of this repository and must be reviewed separately.

## Security

- The browser may use only the Supabase project URL and publishable key, with Row Level Security enabled.
- Never commit Supabase secret/service-role keys, Google OAuth client secrets, database passwords, or other private credentials.
- Wallet credits, creator XP, review status, and purchases must remain server/database controlled.
- The current profile-photo bucket is public. A profile photo URL can be viewed by anyone who has the link, even when the profile is marked private. This must be changed or made explicit in the product's privacy model before a full public launch.

## Contributing

This is an evolving project. Before contributing, describe the issue or feature and keep changes compatible with the existing single-page frontend and Supabase security model.
