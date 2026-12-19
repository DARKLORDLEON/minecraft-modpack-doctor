# Supabase setup — Minecraft Modpack Doctor

This guide connects the existing GitHub Pages site to Supabase. The first milestone is accounts and profiles. The frontend now contains Supabase email/password sign-up and sign-in, a Google sign-in button, and a profile editor. These still require dashboard redirect/provider configuration and end-to-end testing before we can call them live.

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

The migration creates profiles, project listings, comments, reactions, private favorites, reports, wallet and XP ledgers, and purchases. It also enables Row Level Security and limits client permissions. Daily reward and project purchase operations are enforced by database functions, not by browser-supplied balances or prices.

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

1. In Supabase, open **Authentication → Sign In / Providers → Google** and find the callback URL shown for your project. Keep that page open.
2. In Google Cloud Console, create an OAuth client with application type **Web application**.
3. Add this as an **Authorized JavaScript origin**:

   `https://darklordleon.github.io`

4. Add the exact Supabase callback URL from the Google provider page as an **Authorized redirect URI**.
5. Copy the Google Client ID and Client Secret into the Google provider settings in the Supabase dashboard, then enable the provider.
6. Save the settings.

Do not share the Google Client Secret. Do not add it to GitHub, `index.html`, or any `*.js` file.

## 5. Get the two frontend values

In your Supabase project, open the **Connect** dialog or go to **Settings → API Keys**. Supabase's current dashboard documentation uses the API Keys settings page for managing keys.

We will need only:

- **Project URL**, similar to `https://abcdefgh.supabase.co`
- **Publishable key**, which starts with `sb_publishable_` (older projects may show the legacy public `anon` key)

These are intended for the browser when Row Level Security is correctly configured. They are not the database password and not the secret/service-role key. Never share a key labelled **secret** or **service_role**.

The Project URL and Publishable key are now configured in the public frontend. The publishable key is intentionally public and is safe to use in a browser when RLS is correctly configured. Never put the Google Client Secret, database password, or Supabase secret/service-role key in chat, GitHub, or frontend code. We can wire the public values into the site config after the project exists.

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
- File uploads and public creator publishing will remain disabled until storage validation and moderation are implemented.

## 7. Current implementation status

- **Frontend wired:** email/password sign-up and sign-in, Google OAuth button, session persistence, account dialog, profile editing, username, display name, bio, avatar presets, and public/private profile visibility.
- **Needs dashboard configuration:** Site URL and Redirect URL must be added as described above. Google OAuth also needs a Google Web OAuth client and must be enabled in Supabase.
- **Not live yet:** public creator publishing, file uploads, public comments, reactions, favorites UI, moderation dashboard, notifications, creator XP rewards, Dark Coins rewards, and storefront purchases. These require additional frontend/server workflows and end-to-end tests.

Do not treat the account UI as production-ready until a real confirmation email, sign-in, sign-out, profile update, and Google OAuth flow have been tested.

Useful official documentation:
- [Supabase platform overview](https://supabase.com/docs/guides/platform)
- [Sign in with Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
- [Auth redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase pricing](https://supabase.com/pricing)
