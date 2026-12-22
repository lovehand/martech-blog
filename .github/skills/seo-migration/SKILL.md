---
name: seo-migration
description: Plan, implement and verify SEO-sensitive site migrations, including domain, URL, CMS, hosting and platform moves. Use for redirect maps, pre-launch crawl and indexability checks, migration cutovers, rollback planning and post-migration search monitoring.
---

# SEO migration

Distinguish a URL or domain move from a hosting-only change. Identify the production and staging environments, the intended scope, owners, rollout and rollback before making changes.

## Before launch

1. Inventory current URLs and important assets from sitemaps, internal links and available Search Console, analytics or server data. Record the sources and coverage; do not assume one source is complete.
2. For URL changes, map each old URL to its equivalent destination. Identify genuinely retired content separately rather than redirecting unrelated pages to the homepage.
3. Baseline status codes, redirects, canonicals, indexability, internal links, structured data and discovery files. Preserve Search Console verification and analytics where applicable.
4. Test staging content and functionality. Check canonical targets, crawl rules, temporary noindex directives, links, sitemaps, assets and server behavior. Keep staging from being accidentally indexed.
5. Prepare a cutover and rollback plan. Get explicit confirmation before changing production redirects, indexation directives, DNS or other high-impact settings unless the user has already requested those changes.

## Launch and follow-up

1. Apply permanent server-side redirects for permanent URL moves where an equivalent exists. Check representative and high-value mappings, chains, loops and final status codes. For intentionally removed pages without a suitable replacement, use an appropriate 404 or 410 response.
2. Update internal links, canonical references, relevant hreflang, sitemaps and other discovery feeds. Remove staging-only blocks from the intended production pages.
3. Verify deployed responses independently of the local build. Compare against the baseline using `seo-monitoring` and inspect key URLs in Search Console when access is available.
4. Monitor errors, indexing, traffic and redirects over time. Report measured observations and missing access; do not promise a traffic outcome or fixed recovery time. For hosting-only moves, verify both hosts and DNS propagation before retiring the old infrastructure.

## References

- [Google: moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Google: hosting changes without URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes)
- Related project reviewed: [ultimate-seo-geo migration procedure](https://github.com/mykpono/ultimate-seo-geo/blob/main/references/procedures/20-site-migration.md)
