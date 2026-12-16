# BookForge SEO audit — 15 December 2026

## Scope and baseline

Reviewed the Next App Router source running on Vinext and a local Worker preview. The production host could not be reached from this environment with HTTP, so live redirects, live indexing settings, Search Console coverage, field Core Web Vitals and real traffic remain unverified. A web search returned a four-month-old cached result for an unrelated AI book generator at `bookforge.ink`; that is a stale search snapshot, not proof of the current server response.

| Priority | Initial finding | Action or status |
| --- | --- | --- |
| Critical to launch | Live HTTP and Search Console state unavailable; an old search result describes a different product | Verify the live homepage, ownership, canonical, sitemap, indexing and removal of obsolete URLs after deployment |
| High | No automated check for metadata coverage across public routes | Added `tests/unit/seo.test.ts` for distinct titles/descriptions, canonical and social URLs, sitemap quality and exclusions |
| High | Empty `/insights` page could be indexable with no articles | It now sends `noindex,follow` until approved articles exist; the sitemap already excludes it when empty |
| Medium | Legal and accessibility routes used fallback metadata | Added route-specific, accurate search copy |
| Medium | Dynamic sitemap records had no modification dates or content quality filter | Added validated CMS inclusion and `lastModified` for valid timestamps |
| Medium | No reproducible response-level SEO smoke check | Added `scripts/check-seo-response.mjs` for rendered titles, descriptions, H1, canonical origin, private proposal and real 404 |
| Pending | Field performance, geographic demand, rankings and lead attribution unavailable | Do not infer values. Connect Search Console and Bing Webmaster Tools after ownership verification |

The site already had canonical metadata, social cards, a sitemap, robots rules, visible service content, a contact path and factual Organization/WebSite/Person data. The CMS prevents publishing projects without permission, a cover, alt text and deliverables. These controls remain in place.

## Local validation

- Before this change: typecheck passed; 99 unit/integration tests passed.
- After this change: typecheck passed; 102 unit/integration tests passed; ESLint passed; Worker production build passed.
- Local built Worker: eight representative pages returned 200 with title, description, H1 and production canonical origin. `/request-a-proposal` returned 200 with `noindex`. An unknown route returned 404. `/robots.txt` and `/sitemap.xml` returned 200.
- The local build used `SITE_INDEXABLE=false`; its robots rules disallow crawling and its sitemap is empty by design. This does not establish the deployed environment's indexing setting.
- No comparable field performance or search analytics measurements were available. No SEO score or ranking change is claimed.

## Changed files

`app/[page]/page.tsx`, `app/sitemap.ts`, `lib/bookforge/metadata-copy.ts`, `tests/unit/seo.test.ts`, `scripts/check-seo-response.mjs`, and the SEO documents in this folder.

## Remaining live checks

Check `https://bookforge.ink/`, `/robots.txt`, `/sitemap.xml`, `/services/manuscript-editing` and a nonexistent URL from an outside network. Confirm HTTPS and preferred-host redirects, title and canonical response HTML, the production `SITE_INDEXABLE` value, and whether the old AI generator URL is still served or only cached. Use Search Console URL Inspection for the homepage and service pages. Inspect mobile layout and collect a real PageSpeed or CrUX baseline. Keep any customer evidence subject to approval.

## Phase status

| Brief phase | Status | Evidence or reason |
| --- | --- | --- |
| 1–2 Repository and baseline audit | Completed locally | Routes, metadata, sitemap, content, schema and Worker preview inspected; live host blocked |
| 3–4 Keywords and competitors | Completed provisionally | 14 qualitative clusters; no volume or ranking metrics |
| 5 Technical SEO | Improved | Unique metadata, sitemap gates and noindex behavior; live redirects pending |
| 6 On-page content | Existing implementation reviewed | Service and resource copy already specific; no unverified claims added |
| 7 Programmatic SEO | Existing implementation reviewed | Eight service routes, three resource routes and approval-gated CMS templates; no thin mass pages added |
| 8–10 Performance, images, mobile | Partially reviewed | Build and responsive assets inspected; no field or device measurements |
| 11 AI discovery | Existing implementation reviewed | Crawlable factual content and schema; no speculative crawler changes |
| 12 Search integrations | Pending account access | Search Console and Bing ownership/submissions unverified |
| 13 Conversion | Existing implementation reviewed | Services link to quote/contact and samples; live inquiry delivery unverified |
| 14 Analytics | Pending account access | No tracking added without privacy review |
| 15 Authority | Documented | See keyword research; no outreach or listings submitted |
| 16–17 QA and final audit | Completed locally | Typecheck, lint, tests, build and local rendered response checks passed; live audit pending |
| 18–20 Documentation, deployment, report | Prepared | SEO documents complete; deployment withheld per the brief |

Google's [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) informed the checks. Neither guarantees indexing or rich results.
