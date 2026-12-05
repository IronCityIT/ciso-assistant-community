# Ironclad Compliance — Source White-Label Delivery Gates

Owner: Iron City IT Advisors (ICIT). Source: fork of `intuitem/ciso-assistant-community`, Community Edition (AGPLv3).
Current work: draft [PR #1](https://github.com/IronCityIT/ciso-assistant-community/pull/1).
**Production change freeze remains in place. Nothing in this branch automatically deploys to the client-facing service.**

## Completed in source
- [x] Forked official Community Edition into `IronCityIT/ciso-assistant-community`.
- [x] Created isolated development branch and PR.
- [x] Source-level product name and public brand config; login/app/document titles.
- [x] Original ICIT logo and favicon (SHA-256 checks), gold/charcoal theme and default dark UI.
- [x] 28 frontend translation catalogs and 218 registration/notification templates adjusted.
- [x] Original logo embedded in PDF policy cover/footer, email/registration and TPRM invitation templates.
- [x] Branded OIDC authorization consent screens, preserving protocol behavior.
- [x] Original license and notices retained; MFA TOTP issuer intentionally unchanged to avoid disrupting existing enrollment.
- [x] CI source integrity tests, Python syntax checks for modified backend modules.

## Required before release
- [ ] Build against pinned v4.4.0 source, use locked dependencies; distinguish upstream type errors from introduced failures.
- [ ] Fix regression or build failures; require CI success for source changes and smoke tests.
- [ ] Audit rest of user-facing Community Edition: tenant portal, notification text, access errors, mobile responsiveness, document exports, support links, localization and application metadata.
- [ ] Validate PDF generation with real authorized test document; no remote logo fetch required, no leaked client data.
- [ ] Validate email rendering including SVG/PNG support and root URLs; configure real SMTP separately using secure secret management.
- [ ] Preserve upstream mandatory AGPL source offer/license/trademark notices; avoid relabeling upstream authored compliance libraries.
- [ ] Create isolated staging environment with sanitized sample data only; prohibit production DB/mounts.
- [ ] Automated login/logout, SSO, existing MFA, password reset, reports, uploads, exports, client-domain RBAC and tenant isolation tests.
- [ ] Capture frontend/worker/backend version matching, pinned immutable images, vulnerability audit and SBOM.
- [ ] Complete encrypted backups and restore drill, explicit data migration verification and rollback rehearsal.
- [ ] Production launch requires explicit user approval, announced window, canary/smoke checks and post-cutover monitoring.

## Blocking observations
- The first source-CI `pnpm run check` generated thousands of errors including missing aliases, apparently upstream. CI now builds before performing the type check; exact source-vs-upstream comparison is pending.
- Existing upstream fork GitHub Issues are disabled, so this roadmap is the source backlog until an appropriate project board is enabled.
- An extra hourly automation could not be added because the account already has five active tasks. No additional scheduled work was claimed.
