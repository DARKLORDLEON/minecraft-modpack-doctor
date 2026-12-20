# Supabase setup — Minecraft Modpack Doctor

This guide connects the existing GitHub Pages site to Supabase. The first milestone is accounts and profiles. The frontend now contains Supabase email/password sign-up and sign-in, a Google sign-in button, a redesigned player account dialog, eight original voxel-style avatar presets, and a profile editor. Username rules are shown inline; usernames are normalized to lowercase English letters, numbers and underscores. These still require dashboard redirect/provider configuration and end-to-end testing before we can call them live.

## 1. Create the Supabase project

1. Ask a parent or guardian to review Supabase's current [Terms of Service](https://supabase.com/terms) and privacy terms. Supabase's terms describe a binding agreement and state that customers use the service for trade, business, craft or professional purposes. The adult should own and manage the project organization and billing. They must also decide whether this creator-community project genuinely fits Supabase's stated professional-use requirement; do not misrepresent a hobby project to accept the terms. If it does not fit, stop here and choose a provider whose terms allow this use.
2. The parent/guardian opens [Supabase](https://supabase.com/) and signs in or creates the account.
3. The parent/guardian creates a new project named `minecraft-modpack-doctor`.
4. Choose the no-cost option only after the adult reviews the current plan limits and terms. Do not add a paid plan or payment card during this initial setup.
5. Choose a region reasonably close to the expected audience, if available.
6. Generate a strong database password. The adult should keep it private and never put it in GitHub, the browser, or this chat.

## 2. Apply the database migration

1. Open the new project dashboard.
2. Go to **SQL Editor** and create a new query.
3. Open this repository file:
   `supabase/migrations/202612200001_community_foundation.sql`
4. Copy the entire file into the SQL Editor and run it once.
5. Check the result panel for errors. Do not run a partially copied migration.

### Exactly how to copy and run the SQL

- In Supabase, click **SQL Editor** in the left sidebar.
- Click **New query** (usually near the top of the SQL Editor).
- Open the migration file link above in another browser tab on GitHub.
- On GitHub, click **Raw** to show the plain SQL text. Press **Ctrl + A**, then **Ctrl + C**.
- Return to Supabase. Click the large empty SQL editor area and press **Ctrl + V**.
- Click the green **Run** button (or press **Ctrl + Enter**) once.
- A successful run should show a success message. Then open **Table Editor** and confirm that tables such as `profiles`, `projects`, and `comments` exist.

Do not paste the SQL into the AI Assistant, project settings, or a terminal. Run it only in the SQL Editor.

### Profile photo storage migration

After the community foundation migration succeeds, run this second migration once:

`supabase/migrations/202612200002_profile_avatars.sql`

Use the same SQL Editor → New query steps above. Copy the entire second file from GitHub Raw, paste it into a new query, and click **Run**. It adds the profile avatar storage path, creates the `profile-avatars` storage bucket, temporarily allows public display of profile photos and restricts uploads/replacements to the signed-in owner. Run migration 003 immediately afterward to make the bucket private; do not leave the bucket public for a public launch. Do not rerun the first migration and do not create a service-role key for the browser.

The website accepts JPG, PNG, or WebP images up to 6 MB, crops and resizes them to 256 × 256 WebP in the browser, and uploads only the optimized image. Choosing one of the built-in voxel avatars again removes the custom photo from the profile.

The migration creates profiles, project listings, comments, reactions, private favorites, reports, wallet and XP ledgers, and purchases. It also enables Row Level Security and limits client permissions. Daily reward and project purchase operations are enforced by database functions, not by browser-supplied balances or prices.


### Private profile photos and account-deletion requests

A third migration is now included:

`supabase/migrations/202612200003_private_avatars_and_deletion_requests.sql`

This migration must run only after the first two migrations. It changes the `profile-avatars` bucket to private, removes the permanent public-read policy, restricts signed-link creation to the signed-in owner, adds an owner-only delete policy, and creates a private account-deletion request queue.

**Migration 003 has not yet been confirmed as applied.** The frontend currently keeps custom photo uploads and the deletion-request button disabled. Do not enable either feature until the migration has succeeded and the storage policies have been checked. After verification, the frontend feature flags can be enabled in `index.html`.

An account-deletion request is not an instant deletion. The authorised project operator must review the request, remove the user's stored avatar object if one exists, and then delete the Auth user in Supabase. Associated profile and deletion-request rows are removed through their database foreign-key rules. Do not expose a service-role key in the browser.


## 3. Set the site redirect URL (required before testing)

In the Supabase dashboard:

1. Open **Authentication → URL Configuration**.
2. Set **Site URL** to:

   `https://darklordleon.github.io/minecraft-modpack-doctor/`

3. Under **Redirect URLs**, add this exact URL:

   `https://darklordleon.github.io/minecraft-modpack-doctor/`

The app uses this address as the return location after email confirmation and Google sign-in. Supabase only redirects to destinations allowed in this list.

## 4. Enable Google sign-in

Google sign-in needs a Google OAuth Web client. Do this only in the provider dashboards; never paste the Google Client Secret into the website or this repository.

1. In Supabase, open **Authentication → Sign In / Providers → Google**. Turn on the provider temporarily if needed to reveal its callback URL, then copy the exact URL shown on that page.
2. Open the [Google Auth Platform clients page](https://console.cloud.google.com/auth/clients) and select or create a Google Cloud project.
3. Configure the OAuth consent screen / branding. For a website intended for regular Google accounts, choose **External**. During development, keep the app in **Testing** and add your own Google account as a test user. Request only the basic identity scopes (`openid`, `email`, `profile`); do not request access to Gmail, Drive, contacts, or other Google data.
4. Under **Clients**, create an OAuth client with application type **Web application**.
5. Add this as an **Authorized JavaScript origin** (origin only; no path):

   `https://darklordleon.github.io`

6. Add the exact Supabase callback URL copied in step 1 as an **Authorized redirect URI**. It will normally resemble `https://<project-ref>.supabase.co/auth/v1/callback`; use the exact value from your Supabase dashboard.
7. Copy the generated Google Client ID and Client Secret into the Google provider settings in the Supabase dashboard. Enable the provider and save.
8. Test with an account listed as a test user. Keep the app in Testing until the website's privacy and terms pages and public launch requirements have been reviewed.

Do not share the Google Client Secret. Do not add it to GitHub, `index.html`, or any `*.js` file. The Client Secret belongs only in Supabase's Google provider settings.

## 5. Get the two frontend values

In your Supabase project, open the **Connect** dialog or go to **Settings → API Keys**. Supabase's current dashboard documentation uses the API Keys settings page for managing keys.

We will need only:

- **Project URL**, similar to `https://abcdefgh.supabase.co`
- **Publishable key**, which starts with `sb_publishable_` (older projects may show the legacy public `anon` key)

These are intended for the browser when Row Level Security is correctly configured. They are not the database password and not the secret/service-role key. Never share a key labelled **secret** or **service_role**.

The Project URL and Publishable key are configured in the public frontend. The publishable key is intentionally public and is safe to use in a browser when RLS is correctly configured. Never put the Google Client Secret, database password, or Supabase secret/service-role key in chat, GitHub, or frontend code.

## 6. Initial security model

- Supabase Auth owns account identity; the app never handles Google passwords.
- Public profile fields are separated from authentication records.
- Users can update only their own allowed profile columns.
- Projects are private drafts until a trusted review action approves them.
- New comments are pending until moderation.
- Likes/dislikes allow one reaction per user per project.
- Favorites and wallet history are private to their owner.
- Browser clients cannot insert wallet credits, edit XP, alter purchase prices, or mark projects approved.
- Daily reward claims are limited to one per UTC day in the database.
- Project purchases run in one database transaction and derive both buyer identity and price from trusted records.
- Project file uploads and public creator publishing remain disabled until their separate validation and moderation workflows are implemented. Profile photos use a dedicated, owner-write-only storage path.

## 7. Current implementation status

**Completed and reported by the project owner**
- Supabase Site URL and GitHub Pages redirect URL have been configured.
- Google OAuth client credentials have been entered into Supabase; the complete sign-in redirect/callback still needs an end-to-end test.
- Migrations 001 and 002 were reported successful.
- Email verification was tested.
- The photo-selection URL shadowing bug and account-dialog performance issues were fixed in the frontend.

**Current frontend features**
- Email/password sign-up and sign-in, Google OAuth button, session persistence, profile editing, username validation, display name, bio, and eight original voxel avatar presets.
- Custom photo upload code now uses temporary signed URLs, but the upload control remains disabled until migration 003 is applied and verified.
- The account-deletion request button remains hidden until migration 003 is applied and verified.

**Backend migration state**
- Migration 003 is committed in the repository but is not confirmed as applied to the connected Supabase project.
- Once applied, avatar storage is private and owner-restricted. Signed photo links expire after one hour.
- Deletion requests are stored for manual review; they do not automatically delete the account. The operator must remove the user's stored avatar object and delete the Auth user through the authorised dashboard.

**Provider review gate**
- The current Supabase Terms describe the service as primarily for trade, business, craft, or professional use, not personal/family/household use. Review the current terms and ensure the actual project use is permitted before continuing.
- Cloudflare's current privacy/terms materials state that its services are not intended for people under 16. Do not bypass age or account requirements. The project must not promote the Worker publicly unless the operator and provider determine that the arrangement is permitted, or the Worker is moved to an allowed alternative.
- The AI Worker source is not stored in this repository. Its secrets, rate limits, abuse controls, and downstream provider retention are not verified here.

**Not live yet**
- Public creator publishing, project-file uploads, public comments, reactions, favorites UI, moderation dashboard, notifications, creator XP rewards, Dark Coins rewards, and storefront purchases.
- Public profile pages, automated account deletion, and complete moderation/takedown tooling.

Do not describe the project as production-ready until the provider review, migration 003, account/OAuth tests, private deletion workflow, moderation/reporting, and adult-reviewed policy documents are complete.

Useful official documentation:
- [Supabase platform overview](https://supabase.com/docs/guides/platform)
- [Sign in with Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
- [Auth redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase pricing](https://supabase.com/pricing)
