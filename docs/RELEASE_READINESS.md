# Release readiness — Minecraft Modpack Doctor

**Audit date:** 20 December 2026  
**Current recommendation:** Functional community preview with manual review; not yet ready for an unrestricted public marketplace launch.

## Confirmed

- [x] GitHub Pages deployments for the Creator Hub and wallet interface changes were created; the latest deployment must finish successfully before the live site reflects the newest commit.
- [x] Supabase migrations 001 and 002 were reported successful by the project owner.
- [x] Creator Hub supports local drafts, cloud drafts, and submission to the database review queue.
- [x] Public catalogue queries only return projects with `review_status = 'approved'`; project owners can see their own drafts and pending submissions.
- [x] Community comments are inserted as pending; likes/reactions and private favorites are connected to Supabase.
- [x] Project reporting is connected to the private reports table; operator review is still manual.
- [x] Emeralds balance and daily +10 Emeralds reward are connected to database functions; the database enforces one claim per UTC day. Creator XP is read from a separate ledger.
- [x] Inline JavaScript passed syntax checks after the latest Creator Hub changes.
- [x] Creator attribution, canonical URL, privacy notice, community guidelines, and preview terms are included in the repository.

## Still required before a full public launch

### Community moderation and user protection
- [ ] Add an in-site moderator dashboard or a documented, reliable operator workflow for project/comment review, report handling, removal, and appeals.
- [x] A signed-in user can report a public project; reports are stored for manual review.
- [ ] Test report handling and content takedown end-to-end; add comment reporting and a clear appeal route.
- [ ] Test project and comment review end-to-end with separate creator and viewer accounts. Confirm pending content is never visible publicly.
- [ ] Add abuse limits for project submissions, comments, reactions, and account creation.
- [ ] Keep executable project-file uploads disabled until file validation, malware scanning, storage permissions, and removal workflows are implemented and tested.

### Accounts, privacy, and operations
- [ ] Apply and verify migration 003: private profile-photo bucket, owner-only read/delete policies, and account-deletion request workflow.
- [ ] Until migration 003 is confirmed, custom profile photo uploads and the account-deletion request control remain disabled.
- [ ] Test signed avatar URLs, expiry, replacement, preset selection, and deletion of the old avatar object.
- [ ] Test email sign-up/sign-in, sign-out, session restore after refresh, profile edits, and Google OAuth callback in a clean browser session.
- [ ] Test the account-deletion process end-to-end. Requests are manually reviewed; the operator must remove stored avatar files and delete the Auth user through the authorised dashboard.
- [ ] Confirm a private project contact route and review the privacy notice, terms, and community guidelines before broad promotion.
- [ ] Review the separate AI Worker implementation. It is not in this repository, so its secrets, provider forwarding, rate limits, abuse controls, logging, and retention behaviour have not been verified.

### Emeralds and creator progression
- [ ] Test wallet balance, daily reward, duplicate-claim handling, and ledger consistency with real signed-in test accounts.
- [ ] Keep Emeralds as non-cash platform points. No cash-out, real-money payments, or coin purchases are enabled.
- [ ] Do not enable paid project downloads until the project-asset delivery and purchase-entitlement workflow is implemented and tested.
- [ ] Define and test server-controlled creator XP awards, anti-farming rules, levels, and badges before presenting them as active rewards.

### Product and accessibility
- [ ] Test all Creator Hub flows on desktop and mobile, including empty/loading/error states, keyboard navigation, and screen-reader labels.
- [ ] Confirm that official project links open the intended creator-owned page and that creator attribution is accurate.
- [ ] Clearly distinguish browser-local drafts from cloud drafts and public approved listings.
- [ ] Keep the site text clear that project files are not hosted here and submissions require manual approval.

## Current preview scope

The site supports project metadata submissions, manual review status, an approved-project catalogue, comments held for review, likes, private favorites, a Emeralds balance, and the daily +10 Emeralds reward. Project downloads currently link to the creator's official page. It does not host user JAR/ZIP files, operate a paid marketplace, or accept real-money payments.

## Test record

This is a repository/configuration review plus syntax checks. The live browser flows, separate-account permissions, moderation operations, mobile layout, payment/asset delivery, penetration security, and privacy/legal compliance have **not** been independently tested. Do not describe this as a full security or launch audit.
