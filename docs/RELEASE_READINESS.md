# Release readiness — Minecraft Modpack Doctor

**Audit date:** 20 December 2026  
**Current recommendation:** Public preview / evaluation build only. Not yet ready for a full public community launch.

## Confirmed

- [x] The GitHub Pages deployment for the current account/avatar fix completed successfully.
- [x] The Supabase community foundation migration was applied successfully by the project owner.
- [x] The profile-avatar storage migration was applied successfully by the project owner.
- [x] The project owner confirmed email verification and, after the latest fix, the profile-photo selection flow works.
- [x] Inline JavaScript passed a syntax check after the latest change.
- [x] The current frontend contains the Supabase publishable key only; no service-role key or Google client secret was found in the checked HTML. Publishable keys still rely on correctly configured RLS.

## Required before a full public launch

### Privacy and user safety
- [ ] **Make profile photo storage private or explicitly redesign the privacy model.** The `profile-avatars` bucket is currently public. A photo URL can be opened by anyone who has it, even when `profile_visibility = 'private'`. The UI must never imply that a private profile makes the uploaded photo private unless the storage policy is changed.
- [ ] Publish a privacy notice explaining what account/profile data is stored, what the AI endpoint receives, and how users can request deletion.
- [ ] Publish terms and community rules appropriate for the intended audience.
- [ ] Add a working account deletion/data removal process.
- [ ] Add a visible reporting/contact route and a moderation/takedown process before accepting public user content.
- [ ] Have an adult review the third-party service terms, privacy obligations, and any billing/account ownership before the project is operated publicly.

### Product functionality
- [ ] Test email sign-in, sign-out, session restoration after refresh, profile edits, and avatar replacement in a fresh browser session.
- [ ] Test Google sign-in end-to-end; dashboard configuration alone is not proof that the callback flow works.
- [ ] Test the AI assistant against the deployed Cloudflare Worker, including clear handling of provider/network errors. The Worker source is not in this repository, so this audit does not verify its server-side secrets, rate limits, or abuse controls.
- [ ] Clarify that Creator Hub drafts are browser-local. They are not a public upload or cloud publishing workflow.
- [ ] Do not advertise project publishing, project-file uploads, public comments/reactions, favorites, moderation tools, XP, Dark Coins, or purchases as active yet. Their complete end-to-end workflows are not implemented.
- [ ] Test the main flows on a phone and desktop, and check keyboard navigation, focus visibility, labels, and empty/error states.

## Scope that can be evaluated now

The current public site can be shown as an evolving Minecraft utility/creator-site preview: its interface, informational sections, local tools, Skin Studio, AI troubleshooting entry point, and the account/profile milestone. Explain that community publishing and marketplace features are future phases, not finished services.

## Test record

This is a repository/configuration review plus owner-reported manual checks. It is **not** a full independent browser, mobile-device, penetration, or backend security test. Do not describe it as one.
