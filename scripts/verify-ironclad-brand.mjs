import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const hash = (p) => createHash('sha256').update(readFileSync(new URL(p, root))).digest('hex');
assert.match(read('LICENSE.md'), /AGPL|Affero|GNU/i);
assert.equal(hash('frontend/static/ironclad-logo.png'), '1579e077fe3ae467f8461978ccf04d9b46b6d24b15682ebf27ba89ce17953309');
assert.equal(hash('frontend/static/favicon.ico'), 'c46560b0dd3902d6fdae01eeb5e8c37ce6e60e8d835099d129581af3af084c24');
assert.match(read('frontend/src/lib/brand.ts'), /Ironclad Compliance/);
assert.match(read('frontend/src/lib/components/Logo/Logo.svelte'), /BRAND.logoPath/);
assert.match(read('frontend/ciso-theme.css'), /Ironclad primary palette/);
assert.match(read('frontend/src/routes/(authentication)/login/+page.svelte'), /BRAND.name/);
assert.match(read('frontend/src/routes/(app)/+layout.svelte'), /BRAND.name/);
assert.match(read('frontend/src/routes/+layout.svelte'), /application-name/);
assert.match(read('frontend/src/routes/(app)/setup-mfa/+page.svelte'), /CISO Assistant/);
assert.equal(hash('backend/doc_management/static/doc_management/ironclad-logo.png'), hash('frontend/static/ironclad-logo.png'));
assert.match(read('backend/doc_management/templates/doc_management/policy_document_pdf.html'), /logo_base64/);
assert.match(read('backend/doc_management/templates/doc_management/policy_document_pdf.html'), /Iron City IT Advisors/);
for (const file of ['first_connexion_email.html', 'first_connexion_email_sso.html', 'password_reset_email.html']) {
  const html = read('backend/core/templates/registration/' + file);
  assert.doesNotMatch(html, /data:image\/vnd\.microsoft\.icon;base64/);
  assert.match(html, /ironclad-logo.png/);
}
assert.match(read('backend/core/templates/tprm/third_party_email.html'), /ironclad-logo.png/);
assert.doesNotMatch(read('backend/core/templates/tprm/third_party_email.html'), /data:image/);
for (const file of ['authorization_form.html', 'authorization_refused.html']) {
  assert.match(read('backend/iam/templates/idp/oidc/' + file), /Ironclad Compliance/);
}
// Regression gate: the workflow must run the full frontend, never selected files only.
const qualityWorkflow = read('.github/workflows/ironclad-brand-ci.yml');
for (const command of ['lint', 'build', 'check', 'test:ci']) {
  assert.match(qualityWorkflow, new RegExp('run: corepack pnpm run ' + command.replace(':', '\\:') + '(?:\\n|$)'));
}
assert.doesNotMatch(qualityWorkflow, /ESLint custom brand source and unaffected entrypoints/);
assert.match(read('frontend/package.json'), /node scripts\/lint-full\.mjs/);
assert.match(read('frontend/scripts/lint-full.mjs'), /ls-files/);
assert.match(read('frontend/scripts/lint-full.mjs'), /--no-warn-ignored/);

console.log('PASS: source, original logo/favicon, reports, email templates, MFA compatibility and license');
