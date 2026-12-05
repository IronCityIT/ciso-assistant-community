# Ironclad Compliance Source-Brand Edition

Publisher: Iron City IT Advisors.
Upstream: https://github.com/intuitem/ciso-assistant-community

This branch maintains the complete Community Edition with upstream AGPLv3 notices and source-offer obligations preserved. It is not a proprietary relicensing. All client data, keys, tenant secrets, backups, and private configurations must remain outside Git.

## Implemented
- Exact original ICIT logo and favicon, SHA-256 integrity checked.
- Central frontend brand configuration and login/navigation/report page titles.
- Source-level charcoal/gold visual theme and default dark appearance.
- Localized product strings, chat-widget titles, registration and notification email templates.
- No changes to authentication protocols, client data, tenant scoping, or database schema.

## Compatibility
Existing MFA/TOTP issuer strings intentionally remain CISO Assistant to avoid confusing previously enrolled authenticator entries. Coordinate a controlled enrollment migration separately. Upstream license notices and attributions remain.

## Deployment safeguards
Production at https://compliance.ironcityit.com remains on change freeze. No auto-deploy on source push. Stage with sanitized data. Before production: perform DB/media backup and RESTORE TEST; validate user login, logout, SSO/MFA, client isolation, permissions, uploads, evidence, reports, email, static assets, API compatibility and rollback. Explicit production approval required.

## Tests
Run:
  node scripts/verify-ironclad-brand.mjs
  cd frontend
  corepack pnpm install --frozen-lockfile
  corepack pnpm run check
  corepack pnpm run build
