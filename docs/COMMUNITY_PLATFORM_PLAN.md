# Community Platform — Product & Security Plan

This document defines the next major phase of Minecraft Modpack Doctor. It separates features that can be built in the static website from features that require trusted server-side services.

## Product direction

Turn the site into a Minecraft creator community: discover projects, publish work, build a profile, interact with other creators, and use a platform-only virtual currency.

## 1. Accounts and identity

- Google sign-in through a server-verified OAuth/OIEmeralds flow.
- Email sign-in through a verified email flow.
- Unique public username; editable display name and biography.
- Avatar selected from safe built-in artwork or an uploaded image after moderation checks.
- Public profile with projects, favorites (private by default), earned badges, level and XP.
- Account settings: change username/avatar, privacy controls, export data, and delete account.
- Never store OAuth passwords or provider access tokens in browser local storage.
- Never trust a user ID, role, balance, level, or purchase amount supplied by the browser.

## 2. Community interactions

- Projects can receive likes, dislikes, comments, replies and reports.
- One reaction per user per project; changing a reaction updates the existing record.
- Favorites are private by default; users can choose to make collections public.
- Rate limits, spam detection, block/mute controls and moderator review.
- Comments and uploaded assets are untrusted content; render text safely and validate file type/size server-side.

## 3. Emeralds (Emeralds)

Emeralds are platform-only virtual credits. They are not cash, cannot be withdrawn, transferred for cash, or represented as cryptocurrency.

Potential earn sources:
- Daily participation reward with a server-enforced cooldown.
- Creator rewards for approved, original contributions.
- Community contribution rewards after moderation.

Potential spend sources:
- Unlocking creator-listed digital projects.
- Cosmetic profile items and badges.
- Optional creator storefront features.

Economy requirements:
- Immutable server-side ledger; never store an editable client-side balance as the source of truth.
- Every credit/debit has a unique transaction ID, reason, timestamp and related project/order.
- Purchases are atomic and idempotent; prevent double-spending and duplicate reward claims.
- Clear pricing, refund/reversal policy, and moderation/admin audit trail.
- No cash-out or user-to-user transfers in the initial release.

Rewarded advertising is deliberately excluded from the first release. It requires an age-appropriate ad provider, consent/privacy review, platform-policy review, and safeguards against incentivizing minors to watch ads. Daily participation and approved creator contributions are safer initial reward paths.

## 4. Creator progression

- XP for approved publishing, meaningful updates and helpful community contributions.
- Levels and badges are separate from Dark Coin balances.
- Anti-farming rules: no XP for self-likes, repetitive comments, duplicate uploads or unapproved/spam submissions.
- Public creator stats should avoid exposing private account data.

## 5. Suggested architecture

### Frontend
- GitHub Pages remains the static public frontend.
- Account and community UI calls the API; it does not decide permissions or balances.
- Add accessible loading, empty, error and signed-out states.

### Backend
- Existing Cloudflare Worker becomes the API boundary.
- Supabase Auth handles Google and verified email sign-in.
- Supabase Postgres stores profiles, projects, reactions, comments, favorites, XP, wallet ledger and purchases.
- Supabase Storage will hold approved project assets and avatars only after upload validation and moderation rules are implemented.
- Row Level Security (RLS), explicit SQL grants and server-enforced database functions protect every exposed table.
- The existing Cloudflare Worker remains the AI troubleshooting API. It can later handle trusted moderation/admin tasks using server-only secrets; no service-role key belongs in the browser.
- The initial schema and setup steps live in `supabase/migrations/202612200001_community_foundation.sql` and `docs/SUPABASE_SETUP.md`.
- Cloudflare Turnstile, per-IP and per-account limits, moderation queues and audit logs protect public endpoints.

### Core tables (initial proposal)
- users: id, auth_subject, created_at, status
- profiles: user_id, username, display_name, bio, avatar_key, visibility
- projects: id, owner_id, slug, title, summary, type, visibility, price_dc, review_status, created_at
- project_versions: id, project_id, version, asset_key, changelog, review_status
- reactions: user_id, project_id, reaction, created_at
- comments: id, project_id, user_id, parent_id, body, status, created_at
- favorites: user_id, project_id, created_at
- wallet_ledger: id, user_id, amount_delta, reason, reference_id, idempotency_key, created_at
- purchases: id, buyer_id, project_id, amount_dc, status, created_at
- creator_xp: id, user_id, amount, reason, reference_id, created_at
- reports: id, reporter_id, target_type, target_id, reason, status, created_at
- moderation_actions: id, moderator_id, target_type, target_id, action, notes, created_at

## 6. Delivery phases

1. Database schema, API contract, auth provider and account/profile UI.
2. Connect the frontend to Supabase Auth; implement sign-in, sign-out, session restore and profile editing.
3. Add profile pages, project draft UI and trusted moderation/publishing tools.
4. **Partially implemented:** likes, comments (pending by default), and private favorites are connected. Dislikes, replies, comment reporting, and a moderator dashboard remain. Project reports are now connected to the reports table for manual review.
5. **Partially implemented:** creator XP balance reads from the protected ledger; server-controlled award rules, levels, and badges remain.
6. **Partially implemented:** Emeralds balance and a database-enforced daily +10 Emeralds reward are connected. Purchase UI, paid project delivery, and refunds remain disabled.
7. Configure safe media storage only after file validation, malware controls, human moderation, and removal workflows are tested. JAR/ZIP hosting remains disabled in the current preview.

## 7. Launch gates

Do not imply that a submission is immediately published: project submissions require manual approval. Do not advertise JAR/ZIP uploads, paid downloads, coin purchases, or real-money payments as live. The connected community and wallet flows still require real-account browser testing before broad promotion.

Before public launch:
- Review the current age, intended-use, acceptable-use, and privacy terms for every external provider. Do not bypass age or account requirements or misrepresent the project's purpose.
- Confirm that the selected backend and worker providers permit this project's actual operating model. The current Supabase Terms describe a primarily business/professional service, and Cloudflare's current privacy materials state its services are not intended for people under 16. If the current arrangement is not permitted, select a compliant alternative before public account or AI launch.
- Publish an adult-reviewed privacy notice, terms, and community rules; provide a private contact route, moderation/reporting, account deletion, and content takedown process.
- Keep user-generated file uploads disabled until file validation, malware controls, human moderation, and removal workflows have been tested.
- Provide transparent virtual-currency terms only if a real economy is built; no purchases or cash-out should be advertised in the preview.
- Collect only the minimum personal data needed and disclose each external provider that receives it.
