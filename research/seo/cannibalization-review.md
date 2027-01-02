# Search-intent overlap review

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Evidence:** Semrush page map, repository content metadata, rendered local routes, and the 2027-01-02 live crawl.

## One review candidate

| URL | Existing purpose and evidence | Assessment |
| --- | --- | --- |
| `/blog/what-is-marketing-automation/` | A dedicated definition article whose content metadata identifies “what is marketing automation” as its primary query. | Best current fit for informational definition intent. |
| `/blog/marketing-automation-guide/` | An implementation guide. Its opening and first section focus on defining and testing workflows; it links to the definition article. | Retains implementation intent and its existing route. The definition query is no longer assigned to this page in the local Semrush map. |
| `/faqs/marketing-automation/` | A local-preview category with 35 draft answers; none are approved or published. | Supplementary questions only. Draft category routes are excluded from production output and the sitemap. |

The latest local build confirms both article pages are generated. The implementation guide remains indexable, canonical to its own URL, included in the sitemap, and returned as HTTP 200 in the earlier live crawl. Its latest local body contains 2,480 words; the 2,587-word count in the route-inventory snapshot predates this local edit and still describes the prior crawl. No URL, redirect, or canonical was changed. The Semrush volume (2,400) and difficulty (59) remain attached to the definition-page target.

## Decision

The local map and page introductions now distinguish the definition article from the implementation guide. This is a content and mapping correction, not a finding that Google split impressions or rankings. Keep both URLs and their contextual link. The FAQ category remains draft-only and is not a production search competitor.

Do not redirect or consolidate based only on shared terminology. Compare Search Console query/page data for both article URLs and review live results when Search Console access is available. `SEARCH_CONSOLE_TOKEN` is unset and no export was found, so actual query overlap and Google-selected URLs remain unverified.

## No other confirmed pair

The 44-row Semrush map has no exact duplicate primary-keyword strings. The map and crawl review did not provide sufficient evidence to label any other page pair as a cannibalization problem. Similar subject matter alone is not enough to justify merging pages.

## Evidence and limits

- Semrush volumes and difficulty are estimates, not measured visits or rankings.
- A repository map is not evidence of Google’s selected canonical or query-to-page behavior.
- The live crawl is a snapshot. It does not provide Search Console impressions, clicks, or position history.
- Any future content expansion should respect the existing editorial plan: do not pad pages to reach a word count. Google explicitly states that it has no preferred word count. [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), updated 2026-10-05; accessed 2027-01-02.
