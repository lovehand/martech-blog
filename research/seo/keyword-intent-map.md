# Keyword and intent map review

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Inputs:** [Semrush keyword page map](../../docs/keywords/crm-keyword-page-map.csv), [route and content inventory](./route-content-inventory.csv), and the local production build.

## Findings

The Semrush map contains 44 page-target rows. The primary-keyword field has no exact duplicates. Search volume and keyword difficulty are Semrush estimates, not measurements of MarTech.blog traffic, current positions, or conversions. No Google Search Console export was present in the workspace, so the map cannot establish actual performance or query ownership.

One clear mismatch in the local keyword map was corrected:

| Query / intent | Current map target | Existing page that directly targets it | Finding |
| --- | --- | --- | --- |
| “what is marketing automation” / definition | `src/content/blog/what-is-marketing-automation.md` | `src/content/blog/what-is-marketing-automation.md`, canonical `/blog/what-is-marketing-automation/` | The definition query now maps to the dedicated definition article. The Semrush volume (2,400) and difficulty (59) were preserved. |
| Marketing automation implementation | `src/pages/blog/marketing-automation-guide.astro` | `/blog/marketing-automation-guide/` | The guide keeps its route, title, and H1; its opening and first section now focus on workflow requirements and implementation rather than repeating the definition. |
| Supporting marketing automation questions | `/faqs/marketing-automation/` in local preview only | `src/data/faq-library/categories/marketing-automation.ts` | The category remains a draft preview with no approved answers and is excluded from the production build and sitemap. |

The guide links to the definition article with descriptive anchor text. No URL, redirect, canonical, or published content route changed. The FAQ category remains supplementary and is not indexable in production.

This was a content-mapping conflict, not proof that Google split impressions between the pages. The opening and heading changes clarify each page's purpose but do not establish a ranking effect. Compare query/page pairs and impressions in Search Console over the same date range when access is available; without that evidence, do not merge or redirect either route.

## Recommended next review

1. When Search Console access is available, export query/page data for the past 3–6 months and a comparable prior period.
2. Check whether both article URLs receive impressions for definition queries and which page Google selects.
3. Keep the two routes and contextual link unless Search Console and live results justify a larger change.

Google says there is no preferred word count. Treat the repository’s 2,500–3,500-word content target as an editorial planning guideline, not a ranking threshold; expand only where useful. Source: [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), updated 2026-10-05 and accessed 2027-01-02.

## Limitations

- `SEARCH_CONSOLE_TOKEN` is unset and no Search Console query/page export was found.
- Semrush volume and difficulty values were not independently validated against live search data.
- This review identifies one clear mapping mismatch, not an exhaustive proof of ranking cannibalization.
