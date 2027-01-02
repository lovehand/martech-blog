# Editorial trust and content review

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Scope:** Author and editorial policy, content inventory, and one article edited during this audit. This is not a page-by-page factual review of every claim on the site.

## Author and editorial evidence

The repository identifies Kurma Prasad as the site author in [author metadata](../../src/data/author.ts) and provides a linked [author profile](../../src/pages/author/kurma-prasad.astro), [About page](../../src/pages/about.astro), and [editorial policy](../../src/pages/editorial-policy.astro). Shared byline and schema helpers are present. The policy distinguishes vendor-documentation research from firsthand testing and describes editorial independence.

The profile’s experience statements are self-reported site content. No independent credential verification or standalone product-testing logs were in scope. The audit does not infer certifications, professional achievements, or hands-on testing from the presence of an author biography.

## Article corrected during this audit

The [marketing automation guide](../../src/pages/blog/marketing-automation-guide.astro) contained performance, price, implementation-time, and outcome assertions that were not supported by a cited primary source or documented testing evidence. Those specific assertions were qualified or removed rather than presented as measured results. The article now links to the focused CRM integration guide and identifies its updated date as `2027-01-02`.

This correction does not constitute a full vendor-fact check of every statement in the guide. Product-specific prices, feature availability, legal requirements, or numerical claims on other pages still need dated primary sources.

## Authorial claims removed during follow-up

The [marketing automation definition article](../../src/content/blog/what-is-marketing-automation.md) used first-person language for workflow design, testing, exception checks, and reviewing handoffs. No record in the repository documents those specific activities, so the sentences now give the reader practical checks without presenting them as Kurma Prasad's firsthand observations.

## Content length inventory

Of 273 blog, review, comparison, and best-tools article bodies in the local build, 68 are below the repository’s 2,500-word house target. Approximate counts come from text inside `<article>` elements; they include tables and visible FAQ text and exclude page chrome. See [route-content-inventory.csv](./route-content-inventory.csv).

The 2,500–3,500-word target in the [SEO content plan](../../docs/seo-content-plan.md) is an internal editorial convention, not a Google ranking rule. Google states there is no preferred word count. Do not expand these 68 pages merely to reach a number. Review whether each page answers its intended reader need, adds useful evidence, and is distinct from neighboring pages. Merge or strengthen only when editorial review supports that decision. Source: [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), updated 2026-10-05; accessed 2027-01-02.

## Editorial recommendations

1. Keep author bylines, visible dates, structured data, and source descriptions consistent.
2. For reviews, comparisons, and product guidance, distinguish documented direct use from analysis of vendor materials.
3. Verify important changing facts against primary sources and record when they were checked.
4. Treat draft FAQ material as unpublished until its recorded editorial approval is complete. No draft FAQ was promoted by this audit.
5. Use the documented editorial policy for factual corrections and disclosures; do not add unsupported first-person experience.

## Limits

This review did not fact-check all 273 content bodies, independently verify author credentials, or inspect a complete archive of testing records. Those claims remain subject to human editorial verification.
