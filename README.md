# Minecraft Modpack Doctor

An evolving Minecraft troubleshooting and creator-community project.

**Live site:** https://darklordleon.github.io/minecraft-modpack-doctor/

## Backend setup

The community backend is being built with Supabase Auth and Postgres.

- [Supabase setup guide](docs/SUPABASE_SETUP.md)
- [Community platform plan](docs/COMMUNITY_PLATFORM_PLAN.md)
- [Initial database migration](supabase/migrations/202612200001_community_foundation.sql)

The migration must be applied to a Supabase project before connecting the frontend. Accounts, public publishing, comments, purchases and uploads are not live until connected and tested end-to-end.

## Security

Never commit Supabase secret/service-role keys, Google OAuth client secrets, or database passwords. The browser may use only the project URL and publishable key, with Row Level Security enabled. Wallet credits, creator XP, review status and purchases must remain server/database controlled.
