# Programmatic SEO at BookForge

BookForge already has two useful data-driven page families. The eight services in `lib/bookforge/content.ts` render through `app/services/[slug]/page.tsx`. The three authored checklists in `lib/bookforge/resources.ts` render through `app/resources/[slug]/page.tsx`. Approved CMS projects, articles and team entries have separate detail templates. This implementation deliberately does not generate city, country, keyword-variant or comparison pages.

## Publication rules

1. Confirm the offer or content is real and serves a distinct author question.
2. Write a useful title, summary, substantive body and specific deliverables. Add only truthful photos and samples with rights approval.
3. Use a stable lowercase slug. Add the relevant metadata copy and a contextual internal link from a hub or related page.
4. For CMS projects, the existing `canPublish` gate requires approval, body, summary, cover, alt text and deliverables. Public database policies also require permission for sensitive content types.
5. `app/sitemap.ts` includes only valid published records. It adds a `lastModified` value when the CMS timestamp is valid. Empty `/insights` stays out of the sitemap and receives `noindex,follow`.
6. Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, `npm.cmd run build` and the local response check. Review the rendered page manually before publication.

The keyword mapping is in `docs/seo-keywords.json`. A new service belongs in the existing service route only when its scope, preparatory requirements and limitations differ meaningfully from current pages. Merge overlapping pages and preserve redirects if an indexed slug changes. CMS updates require an internal link; a sitemap entry alone is insufficient for a strong user journey.

Current page templates: service, resource, project, article and team. No new template or extra landing page was introduced in this pass. The main expansion opportunity is a small number of original, permission-cleared case studies that show decisions and deliverables. Publishing unreviewed generated text is prohibited by this workflow.
