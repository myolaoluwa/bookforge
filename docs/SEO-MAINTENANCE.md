# SEO maintenance

## After each content release

Check the page's HTTP status, title, description, H1, canonical, mobile layout, image alt text, internal links and quote/contact route. Re-run `node scripts/check-seo-response.mjs` against a local build. Confirm published CMS projects appear in the sitemap only with permission and adequate content. Do not invent a `lastModified` date for static pages.

## Monthly

In Google Search Console and Bing Webmaster Tools, review crawl/indexing errors, submitted sitemap status, queries leading to service pages, click-through rates, and the pages that generate actual inquiries. Compare qualified leads, not just visits. Inspect broken links and an external mobile performance sample. Record dates and observed values; do not infer rankings or field Core Web Vitals from a lab score.

## Quarterly

Review service scope against current platform requirements, refresh outdated resources, inspect portfolio permissions and image rights, assess search queries before adding a page, and audit canonical/redirect behavior. Reassess the cached old BookForge AI-generator result until it is gone or correctly redirected. If a URL is removed without a relevant replacement, return a real 404/410. If a relevant replacement exists, use a permanent redirect.

Search Console and Bing Webmaster Tools require owner-controlled verification. Use their sitemap reports and URL inspection to diagnose indexing. [Google's SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [Bing's webmaster guidance](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) are the current reference points.
