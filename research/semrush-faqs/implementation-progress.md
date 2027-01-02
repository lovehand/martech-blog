# FAQ implementation and publication status

**Updated:** January 2, 2027
**Author/editor:** Kurma Prasad
**Approval recorded:** Kurma Prasad, 2027-01-02
**Current status:** 1,002 FAQs across 31 categories are Approved / Published in the local production build. No deployment or push was performed.

## FAQ coverage and approval

Every FAQ record has `editorialStatus: Approved`, `publicationStatus: Published`, approval metadata naming Kurma Prasad with the requested date, and a matching `lastReviewed` date. Each of the 31 category records is marked Published. The publication predicate and tests require this metadata; category pages are generated from the shared Astro FAQ data and layout.

| Category | FAQs |
| --- | ---: |
| Marketing technology | 35 |
| Marketing automation | 35 |
| CRM software | 36 |
| Customer engagement | 35 |
| Lead management | 35 |
| SEO | 34 |
| Email marketing | 34 |
| PPC advertising | 33 |
| Social media marketing | 33 |
| Content marketing | 33 |
| Conversion-rate optimization | 33 |
| Marketing analytics | 35 |
| Google Analytics 4 | 35 |
| Marketing attribution | 35 |
| Marketing mix modeling | 35 |
| Incrementality testing | 35 |
| Marketing reporting | 35 |
| Customer data platforms | 33 |
| First-party data | 33 |
| Identity resolution | 33 |
| Consent management | 33 |
| Data governance | 34 |
| Data integrity | 34 |
| Programmatic advertising | 28 |
| Ad servers | 27 |
| Account-based marketing | 28 |
| Connected TV advertising | 27 |
| AI marketing | 25 |
| Marketing data engineering | 25 |
| Data warehouses | 25 |
| Data integration | 31 |
| **Total** | **1,002** |

The prior Group A, Groups B and C, and Groups D, E and F verification reports document scope, source checks, corrections, and contextual links. Their pre-publication status notes are historical; the approval and production checks in this report supersede those notes. Approval metadata does not claim legal review, personal software testing, or independent firsthand research.

Final follow-up changes qualified GA4 Consent Mode and retention wording, added copyright and FTC references to the answer about reusing customer social posts, and scoped the platform conversion-lift example to Google Ads. CTV household, cross-device, and privacy answers now cite the IAB CTV measurement guide. The D-F report's nine consent FAQ IDs now include their exact `consent-management` category prefix.

## Semrush reconciliation

The 78-row reconciliation is complete: 37 Included, 24 Merged, 17 Excluded, and zero Needs Review. The reconciliation script compared all included Semrush FAQ keywords, volumes, and difficulty values against the original CSV, preserving blank metrics.

| CSV row | Query | Disposition | FAQ target | Volume | KD |
| ---: | --- | --- | --- | ---: | ---: |
| 12 | what crm integrates with dealer sales data | Included | `faq-crm-dealer-data-integration` | 210 | 12 |
| 29 | what is sonar for data integration platforms | Included | `faq-data-integration-sonar-code-analysis` | 90 | 10 |
| 56 | what is sonar for data integration platforms or etl tools | Merged | `faq-data-integration-sonar-code-analysis` | 50 | 20 |

These two included FAQs are the records added when the library grew from 1,000 to 1,002. Semrush source attribution remains on the 37 Semrush-sourced records only.

## Production publication and discovery

- The production build generated **334 HTML routes**, including the FAQ hub at `dist/faqs/index.html` and 31 category pages at `dist/faqs/<category>/index.html`.
- The FAQ hub and all category pages are indexable. The sitemap contains `/faqs/` and all 31 category URLs.
- Each category page emits one `FAQPage` JSON-LD node. The publication test checks every schema question and answer against the source data and visible rendered content.
- Existing related-resource pages include links to their published FAQ answers. The strict validator checks internal route targets and category links.
- The evergreen `/blog/martech-trends/` route is in the sitemap and RSS. The former `/blog/martech-trends-2027/` route is absent from the build, sitemap, and RSS; both slash variants redirect to the evergreen URL.
- `rss.xml` matches `dist/rss.xml` byte-for-byte after the build's existing postbuild synchronization.

## MarTech trends merge

The strongest planning material from the 2027 draft is consolidated on `/blog/martech-trends/`: the quarterly workflow/pilot/handoff/renewal calendar, decision register, AI search reporting, and operational assessment framework. The article cites dated sources for Gartner's CMO survey, Chiefmartec/MartechTribe's 2027 landscape, Deloitte, EMARKETER, IAB, WARC, and Google Search Console. Forecasts and survey responses are labeled as such; no Google Trends figures or organization-specific outcomes were added.

## 28-day Search Console workstream

No usable 28-day Google Search Console page/query export was found in the searched repository data locations, and `SEARCH_CONSOLE_TOKEN` is not configured. No GSC impressions, CTR, positions, query overlap, or page opportunities are claimed, and no page was changed on the basis of missing GSC data. The data limitation and next steps are documented in [the GSC optimization report](../seo/gsc-28d-optimization-report.md).

## Validation

- `node scripts/validate-faq-library.mjs --strict`: passed for all 1,002 FAQs and 31 categories.
- `npm.cmd run build`: passed; Astro generated 334 HTML routes.
- `npm.cmd test`: passed, 106 tests.
- The production build/test assertions verified 31 category pages, 32 FAQ sitemap URLs including the hub, indexability, author attribution, one matching `FAQPage` block per category, and reciprocal article links.
- The sitemap contains the evergreen trends route and excludes the retired route; the RSS feed matches the built feed and excludes the retired route.
- `git diff --check` reported no whitespace errors. No commit, push, or deployment was performed.
