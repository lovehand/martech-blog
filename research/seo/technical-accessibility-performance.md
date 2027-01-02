# Technical, accessibility, and performance review

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Evidence:** Astro production build, site crawl, browser inspection, existing tests, and PageSpeed Insights request.

## Technical SEO

- Astro is configured for static output at `dist/`, with `https://martech.blog` as the site origin. The production build completed and generated 304 pages.
- Cloudflare Pages compatibility is supported by the static build and the repository’s `public/_headers` and `public/_redirects` files. No Wrangler configuration is present. The Cloudflare dashboard’s build command, output directory, deployment settings, and firewall rules were not accessible; those account settings are therefore not independently verified.
- The live crawler received HTTP 200 for 299 HTML pages. Its sitemap inventory contained 298 addresses across two discovery files.
- `robots.txt` and the main sitemap are reachable. The live crawl found one blocked search URL, `/search/?focus=1`, and one explicitly noindex page, `/blog/martech-trends-2027/`. The search endpoint is not an editorial landing page; the noindex article contains an editorial placeholder. Both were left unchanged.
- The production FAQ hub is noindex and excluded from the sitemap while it has no published answers. The shared header suppresses its link in production until published FAQs exist. Development preview behavior is preserved.
- No change was made to established public URLs, redirects, Cloudflare files, or the RSS feed.

## Accessibility observations

The local production HTML inspection found 0 images without an `alt` attribute across 303 route pages and no JSON-LD parse errors. A browser check of the homepage found `lang="en"`, one H1, and the skip-to-content link as the first keyboard focus. The available viewport reported no horizontal overflow at 300 CSS pixels. The browser tool did not honor the requested 375-pixel width, so this is not a full responsive audit.

The tested foreground/background pairs in shared styles met the 4.5:1 contrast threshold for normal text: white on the standard orange button (4.70:1), ink on the orange token (4.58:1), and orange on navy (4.77:1). The orange token on white measured 3.58:1; no small text use on white was found in the reviewed styles. Recheck contrast if that pairing is introduced.

This was a targeted inspection, not a full WCAG conformance audit. Automated axe checks and assistive-technology testing were not available.

## Performance and Core Web Vitals

No valid field or lab performance values are available for this review. The PageSpeed Insights request returned HTTP 429 because the shared quota was exhausted. No user-provided API key, local Lighthouse report, or CrUX API key was available. Accordingly, no LCP, INP, CLS, or Lighthouse score is reported, and no speculative speed changes were made.

Core Web Vitals are field measures at the 75th percentile: LCP good at 2.5 seconds or less, INP good at 200 milliseconds or less, and CLS good at 0.1 or less. Field data is the appropriate pass/fail evidence; a Lighthouse run is diagnostic lab data. Google says its ranking systems use multiple page-experience signals and that good Core Web Vitals do not guarantee top rankings. Sources: [web.dev, Web Vitals](https://web.dev/articles/vitals), updated 2024-10-31; [Google, Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience), updated 2026-09-22. Accessed 2027-01-02.

To measure, provide a PageSpeed Insights API key through `PAGESPEED_API_KEY` in the local environment or share a Lighthouse JSON report. Do not paste keys into chat. For site-wide trends, run the CrUX history script with a key configured in `CRUX_API_KEY`.

## Next checks outside the repository

- Confirm Cloudflare Pages uses the Astro build command `npm run build` and output directory `dist`.
- Review Cloudflare WAF/bot settings and deployment configuration.
- Obtain PageSpeed/CrUX data before making performance changes.
- Run a full browser/device and assistive-technology accessibility review.
