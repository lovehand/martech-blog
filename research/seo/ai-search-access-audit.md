# AI search and crawler access audit

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Scope:** Whether crawlers can reach and read the site’s pages and whether the HTML exposes core page content. This does not measure whether an AI assistant mentions or cites the brand.

## Findings

- The live crawl read 299 HTML pages with HTTP 200.
- The homepage’s `robots.txt` check showed no AI crawlers closed. The audit matrix checked 24 crawler entries.
- `robots.txt`, the main sitemap, and `llms.txt` were reachable. `llms.txt` is an additional navigation aid; it does not guarantee crawling or citation.
- The sitemap contains 298 addresses across two discovery files. Local production output has 298 indexable pages and 298 sitemap URLs, with no missing indexable routes.
- Key editorial content is server-rendered in Astro’s static HTML. The local production inspection found article text and metadata in the built HTML, rather than relying on client-side JavaScript to insert the primary copy.
- The production FAQ hub remains noindex and absent from discovery until there are approved, published answers. Local draft preview is not evidence that draft pages are publicly indexable.
- The live crawl could not check `/search/?focus=1`, which is intentionally disallowed by robots.txt. The explicitly noindex `/blog/martech-trends-2027/` also remains out of search discovery.

The raw crawl reads HTML without running browser JavaScript. Browser-only interactions and content added after load can differ. The site’s key editorial content is statically rendered, so that limitation does not prevent reading the article bodies checked here.

## Fixes

No AI-crawler access blocker was found in the checked robots rules. No crawler-specific change was justified. Keep the primary sitemap, canonical URLs, visible page text, and indexability settings aligned.

Google’s current AI-features guidance says an eligible page must be indexed and able to appear with a snippet; it lists no additional technical requirements and no special schema for AI features. Its AI optimization guide also cautions against over-focusing on structured data. These statements do not mean that a site will be cited. Sources: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), updated 2025-12-10; [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), updated 2026-12-02. Accessed 2027-01-02.

## Not checked

- What ChatGPT, Gemini, Claude, Perplexity, Copilot, or Google AI features say about MarTech Blog.
- Search Console’s AI-related reports or settings.
- Cloudflare firewall, CDN, or account-level bot controls.
- Whether external sites cite or link to MarTech Blog.
- Whether crawlers request pages after this crawl snapshot.

No score or citation prediction is reported.
