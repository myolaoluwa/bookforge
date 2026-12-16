# SEO deployment checklist

The pasted brief requires explicit approval before any push or production deployment. This pass changes the workspace only.

## Before approval

- [x] Preserve existing working-tree edits and build locally.
- [x] Pass lint, typecheck, unit/integration tests and response-level checks.
- [ ] Review the complete combined working-tree diff, including earlier uncommitted site changes.
- [ ] Confirm the live contact address receives mail and the proposal path works as intended.
- [ ] Confirm client-work permissions and the accuracy of public review claims.
- [ ] Record a mobile lab performance baseline and inspect representative pages on a real device.

## Production configuration and ownership

- [ ] Confirm `SITE_ORIGIN=https://bookforge.ink` and `SITE_INDEXABLE=true` only for the public production Worker. Keep staging `noindex`.
- [ ] Verify `bookforge.ink` in Google Search Console and Bing Webmaster Tools using owner-controlled DNS or supported methods. No verification token was generated here.
- [ ] Confirm HTTPS, apex/www preference, redirects and actual 404 behavior externally.
- [ ] Submit `https://bookforge.ink/sitemap.xml` in both webmaster tools after deployment. Do not use Google's restricted Indexing API for ordinary pages.
- [ ] Inspect the old AI-generator search result. Determine whether it is merely cached or still served. Use relevant redirects or Search Console removal tools only after verifying ownership and current routing.
- [ ] Decide whether privacy-reviewed analytics are needed. None were added in this pass.

## After an approved deployment

Run `node scripts/check-seo-response.mjs https://bookforge.ink https://bookforge.ink`. Check the live robots and sitemap bodies, not only status codes. Inspect homepage, major service pages, portfolio, contact and a nonexistent URL in Search Console URL Inspection. Confirm social previews. Compare actual impressions, clicks, inquiries and field Core Web Vitals over time without promising a particular outcome.

IndexNow is optional. The current site has no verified key or publication-event integration, so no submissions were made. If added later, follow [Bing's IndexNow guidance](https://www.bing.com/webmasters/help/indexnow-0z209wby?tid=3671e39d-fb71-4efe-b37b-bf15de135100) and submit only actual additions, significant changes or removals. Roll back to the prior Worker version if the approved release changes core routing or contact behavior; then inspect the sitemap and canonicals again.
