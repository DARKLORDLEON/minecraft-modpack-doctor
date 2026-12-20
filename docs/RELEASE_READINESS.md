# Release readiness — Minecraft Modpack Doctor

**Audit date:** 20 December 2026  
**Current recommendation:** Evaluation preview only. Not ready for a full public community launch.

## Confirmed

- [x] The GitHub Pages deployment for the account/avatar bug fix completed successfully.
- [x] Supabase migrations 001 and 002 were reported successful by the project owner.
- [x] The project owner confirmed email verification and successful photo selection before the privacy migration was introduced.
- [x] The frontend's inline JavaScript passed syntax checks after the latest code changes.
- [x] The checked frontend contains the Supabase publishable key only; no service-role key or Google client secret was found in the checked HTML.
- [x] Creator attribution, canonical URL, preview privacy notice, community guidelines, and draft terms are now included in the repository.

## Required before full public launch

### Provider terms and account ownership
- [ ] Review current provider age, intended-use, and privacy terms with a parent or guardian. Do not bypass age requirements or misrepresent the project's purpose.
- [ ] Supabase's current Terms describe the service as primarily for trade, business, craft, or professional use, not personal/family/household use. Confirm the project's actual use is permitted before operating the account backend.
- [ ] Cloudflare's current privacy/terms materials state its services are not intended for people under 16. Do not promote or operate the current Worker in a way that bypasses this requirement. Choose a permitted setup before public AI launch.
- [ ] Review the Worker implementation separately. It is not present in this repository, so its secrets, provider forwarding, rate limits, abuse controls, and retention behaviour have not been verified.

### Privacy and safety
- [ ] Apply and verify migration 003: private profile photo bucket, owner-only read policy, owner-only deletion policy, and deletion-request table/function.
- [ ] Until migration 003 is confirmed, custom profile photo uploads and the deletion request button remain deliberately disabled.
- [ ] Test signed avatar URLs, expiry, replacement, preset selection, and deletion of the old avatar object.
- [ ] Finalise the privacy notice, terms, and community guidelines with adult review and a private contact route.
- [ ] Test the account-deletion process end-to-end. Requests are manually reviewed; the operator must remove stored avatar files and delete the Auth user through the authorised dashboard.
- [ ] Add a working user-report route, human moderation workflow, and content takedown process before accepting any public user-generated content.

### Product functionality
- [ ] Test email sign-up/sign-in, sign-out, session restore after refresh, profile edits, and Google OAuth redirect/callback in a clean browser session.
- [ ] Test the main flows on desktop and mobile, including keyboard navigation, labels, focus visibility, loading states, and error states.
- [ ] Clearly label Creator Hub drafts as browser-local; they are not cloud uploads.
- [ ] Do not advertise public publishing, file uploads, comments, reactions, favorites, moderation, XP, Dark Coins, or purchases as live until their end-to-end workflows are implemented and tested.

## Current safe evaluation scope

The current static site can be shown as an independent Minecraft utility/creator-tools preview by DARKLORDLEON. Explain that some sections are informational, some tools are local, and community publishing/marketplace features are future phases.

## Test record

This is a repository/configuration review plus owner-reported manual checks. It is **not** a full independent browser, mobile-device, penetration, privacy, legal, or backend security audit.
