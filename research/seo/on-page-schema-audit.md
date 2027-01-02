# On-page and structured-data audit

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Evidence:** Production Astro build in `dist/`, live crawl, local sitemap, and source metadata.

## Build and indexability inventory

The production build reported 304 generated pages. The output contains 303 route `index.html` files plus the 404 document. Of the 303 route pages:

- 298 are indexable and appear in the local `public/sitemap.xml`.
- 5 are intentionally noindex and omitted from the sitemap.
- All indexable local routes are represented in the sitemap; no noindex local route is included.
- The FAQ category draft pages are not generated for production. The empty FAQ hub is present as a noindex route and omitted from the sitemap.

The complete row-by-row output is in [route-content-inventory.csv](./route-content-inventory.csv). It records canonical URLs, titles, descriptions, headings, generated paths, indexability, schema types, image-alt checks, and crawl/sitemap observations.

## Template and metadata checks

Across the 304 generated route pages in the latest production build, the local HTML inspection found:

- 0 JSON-LD parse errors.
- 0 images missing an `alt` attribute.
- No indexable routes missing from the local sitemap.
- No noindex routes in the local sitemap.

This checks syntax and visible metadata consistency. It does not establish Google rich-result eligibility or whether Google selected the same canonical.

The marketing automation implementation guide has one H1, a canonical to its own route, visible author/date metadata, and Article/BreadcrumbList structured data. Its `dateModified` and visible update date are `2027-01-02`, matching the sitemap `lastmod`. In the latest build, the Article headline and description match the visible title and meta description, and the normalized author points to Kurma Prasad's `Person` entity. The opening and first section now focus on implementation rather than repeating the definition. No route, canonical, or existing FAQPage markup was changed. See [the article source](../../src/pages/blog/marketing-automation-guide.astro).

The sitemap audit corrected 260 stale `lastmod` values to match page update dates, then updated the marketing automation guide’s `lastmod` after its content revision. The empty, unpublished FAQ hub was removed from the sitemap. The sitemap remains at [public/sitemap.xml](../../public/sitemap.xml).

## Existing FAQ structured data

At the time of this audit, the production HTML contained `FAQPage` JSON-LD on 88 routes. The markup was parseable in the build and corresponded to visible FAQ sections in the sampled output. However, the repository’s [SEO content plan](../../docs/seo-content-plan.md) says not to add `FAQPage` markup, and Google’s AI search guidance says no special schema is needed for AI features. No rich-result or AI-citation benefit should be promised. A later full rendered-output check is documented in the [FAQPage schema audit](./faqpage-schema-audit.md).

This audit did not remove existing markup from 88 pages. That would be a broad template/content change beyond the limited fixes justified by the crawl. Follow the repository rule for new or substantially revised pages; consider a separate, scoped decision about existing markup rather than mass-editing it during this audit.

Google guidance: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), updated 2025-12-10; and [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), updated 2026-12-02. Both accessed 2027-01-02.

## Explicit noindex page

`/blog/martech-trends-2027/` is explicitly noindex in source and absent from the sitemap. The page contains an editorial experience placeholder, so the noindex appears intentional. It was not changed. Recheck it before any future publication.
