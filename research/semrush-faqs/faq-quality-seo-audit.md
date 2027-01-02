# FAQ quality and SEO audit

**Audit date:** January 2, 2027  
**Site:** https://martech.blog/  
**Author:** Kurma Prasad  
**Status:** Partial audit; not publication approval

**Snapshot note:** The metrics below cover the original 1,000-answer library before two Semrush FAQs were resolved. The current library contains 1,002 answers. The two added drafts have blank readiness scores pending editorial review and are not included in the historical audit metrics.

## Executive summary

The FAQ implementation passes its strict structural validator, production build, and current test suite. The local preview serves the hub, all 31 category pages, and all 1,000 draft answers with their question anchors. The production build contains only `dist/faqs/index.html`; the 31 draft category routes are excluded, and the production sitemap excludes the FAQ hub and draft category routes.

All 1,000 answers remain `Needs Review` / `Draft`, with no approval metadata. Do not publish them yet. The data model marks 454 answers `Needs Verification`, and those entries have no source records. Another four Semrush-imported answers also have no source records. A source citation, where present, is not proof that every claim in an answer is supported.

The [readiness scorecard](./faq-readiness-scorecard.csv) assigns the original 1,000 answers preliminary 0–100 review scores and rationales. The two added drafts have no score yet. Scores are not approvals or a calibrated cross-category ranking: the category reviews used separate assessment batches. Claim-by-claim verification of every assertion is still incomplete, and the source gaps below must be resolved before approval.

## Verified implementation and preview checks

| Check | Result |
| --- | --- |
| FAQ library size and category coverage | 1,000 answers across all 31 configured categories; all configured targets met |
| Editorial and publication state | 1,000 `Needs Review` / `Draft`; zero approvals |
| Strict validator | 1,000 checked; no errors and no repeated-opener warnings after the limited style edits below |
| Local preview hub | HTTP 200; 31 category links; search index contains 1,000 questions |
| Local category pages | All 31 routes returned HTTP 200; every expected question anchor was present |
| Internal MarTech resource destinations | 189 distinct routes returned HTTP 200; no failures |
| Readiness scorecard coverage | 1,000 unique FAQ IDs matched to 1,000 scores; no missing or extra IDs |
| Scorecard status safety | All 1,000 remain `Needs Review` / `Draft`; zero approval records |
| Production build | 304 pages built successfully |
| Production FAQ output | `dist/faqs/index.html` only; no draft category HTML files |
| Production FAQ sitemap entries | None; the FAQ hub and draft category routes are excluded |
| Existing tests | 106 passed, 0 failed |

The production safety tests also pass: unapproved category pages and reciprocal FAQ links are excluded from production. Preview behavior was checked by HTTP/DOM output; this pass did not repeat interactive browser automation.

## Readiness and content-quality observations

- The January 1 audit counted 79,099 words across the 1,000 answers, with a mean of 79.1 and a range of 36–166. Those descriptive counts predate the January 2 evidence edits and do not establish usefulness or completeness.
- The data model currently records 515 answers as `Researched`, 451 as `Needs Verification`, and 34 as `Imported`. Three editorial FAQs moved from `Needs Verification` to `Researched` after source-backed corrections, and the Oracle Semrush FAQ moved from `Imported` to `Researched`. None was approved or published.
- Of the 1,000 answers, 510 have at least one external source record, 35 have only internal MarTech Blog source links, and 455 have no source record. The 455 without sources are the 451 `Needs Verification` answers plus four `Imported` answers.
- The model contains 656 source records and 98 unique external URLs. A prior reachability pass checked 80 URLs; it did not establish that each URL supports every attached claim. This follow-up content-fetched the current primary sources listed in [FAQ factual verification](./faq-factual-verification.md). Recorded check dates are metadata, not independent proof.
- A question-similarity scan previously surfaced 265 candidate pairs at Jaccard similarity of at least 0.45. This is a candidate list, not a duplicate finding. The highest listed pairs reviewed in that pass appeared to serve distinct intents; no answers were removed. The strict validator found no exact duplicate questions or high-similarity warning at its threshold.
- The validator identified repeated openings in first-party-data and ad-server answers. Nine answer openings were varied across [first-party-data.ts](../../src/data/faq-library/categories/first-party-data.ts) and [ad-servers.ts](../../src/data/faq-library/categories/ad-servers.ts). The definitions and claims were otherwise left unchanged; the strict validator now reports no opener warnings.
- Three Semrush items remain unresolved: row 12 (automotive dealer CRM/DMS integrations) and rows 29 and 56 (ambiguous “Sonar” intent). Row 9 is now merged into the existing Oracle FAQ after the answer was expanded with current Oracle product documentation.
- The scorecard covers 243 core, 202 content, 181 governance, 135 advertising technology, and 239 analytics FAQs. Two mistyped FAQ IDs in review output were normalized to the existing IDs in the scorecard; source FAQ IDs and answers were not changed. Scores range from 65 to 97 and should be used as review triage, not as approval or proof of factual accuracy.

### Factual verification required before approval

The 451 `Needs Verification` answers need claim-level review against current, appropriate evidence. Prioritize product capabilities, pricing, platform behavior, privacy and consent requirements, legal or regulatory statements, measurement definitions, and time-sensitive policies. The four imported answers without source records also need sourcing. The unresolved Semrush items above need clarification or primary-source evidence before inclusion.

Specific claims flagged in the marketing automation and CRM category reading, but not yet fully verified or changed:

- The abandoned-cart answer now describes Shopify's documented default recipient group and makes no general legal-permission claim. Other platform behavior and jurisdiction-specific requirements remain outside that verification.
- The A/B testing answer now cites HubSpot's specific subscriptions and gradual variant distribution; it makes no claim that most platforms support the feature.
- The CRM cost answer no longer describes per-user monthly pricing as usual. Current vendor-specific prices have not been audited, so it remains `Needs Verification`.

The category reviews also raised the following claim-level checks. These are evidence gaps or time-sensitive claims, not findings that each answer is false:

| FAQ area and examples | What needs verification before approval |
| --- | --- |
| Consent, email, SMS, children, third-party data, and cross-brand sharing | Requirements depend on jurisdiction, channel, audience, and the actual data flow. Check current primary law and regulator guidance, including applicable TCPA/CTIA, CAN-SPAM, COPPA, GDPR, and local rules; have counsel review legal conclusions. |
| CRM pricing and free plans, email benchmarks, and marketing-data pipeline costs | Verify named prices, limits, product tiers, and benchmarks against current vendor pricing or a dated methodology. No universal price or performance benchmark should be implied. |
| `faq-seo-local-seo` and `faq-seo-ai-search-seo` | Google AI-feature guidance is now sourced and scoped to Google Search; local-search specifics and claims about other assistants still need current primary evidence. |
| GA4 auto-tagging, Consent Mode, retention, and modeled attribution | Verify current Google product behavior and eligibility requirements. The reviewed analytics batch specifically left auto-tagging precedence and some Consent Mode details unresolved. |
| `faq-marketing-attribution-lookback-window`, `faq-marketing-attribution-offline-conversions`, `faq-marketing-attribution-sourced-vs-influenced`, and Adobe/HubSpot attribution FAQs | Check current vendor documentation for defaults, model availability, import identifiers, and platform-specific terminology. Several Adobe and Salesforce claims were not content-verified. |
| Marketing mix modeling: adstock, priors, response curves, privacy, calibration, and optimizers | Meridian’s landing page is not enough to support every technical claim. Link and verify the relevant technical documentation; do not turn model outputs into causal certainty. |
| CDP pricing, merge recovery, compliance, and the CDP/CRM boundary | Product behavior and terms vary. Verify the cited CDP definition and any recovery or pricing claims against current product documentation and contracts. |
| First-party-data email use, retention, deletion, and offline matching | Email permissions, downstream deletion duties, match confidence, and reuse rights need jurisdiction- and platform-specific primary evidence. |
| Identity-resolution hashing, cross-device matching, opt-outs, and deletion | The hashing FAQ now cites the GDPR pseudonymisation definition and identifiability caveat. Other identity-matching, opt-out, and deletion claims still need primary privacy and vendor documentation. |
| Programmatic advertising and ad-server definitions, fees, viewability, IVT, brand controls, and reporting | OpenRTB and VAST support protocol or format details, not every market definition or vendor capability. Use IAB/MRC or relevant platform documentation for measurement definitions, fee claims, and controls. |
| CTV definitions, buying options, inventory sources, and campaign planning | OpenRTB/VAST do not define CTV or establish current inventory availability. Check current publisher/platform material and distinguish deal-specific inventory from general market descriptions. |
| Google Ads conversion revisions and cross-platform ad-spend reporting | Verify the “24–48 hour” restatement claim, conversion windows, currency conversion, and conversion counting against current platform documentation. Avoid presenting platform-specific behavior as universal. |
| Social-platform targeting, accessibility, and source records | Recheck current platform policies for sensitive targeting. Meta Blueprint and Content Marketing Institute links could not be content-verified in the category review, so they should not be treated as support for the associated claims. |

The category review did verify or content-check selected Google, HubSpot, Salesforce, NIST, W3C, IAB/MRC, and Microsoft/Oracle references. A reachable URL is not evidence that it supports the attached claim. The review reports identify which cited pages were fetched and which remain unverified; recheck time-sensitive sources immediately before approval.

The current verification backlog is concentrated in these categories:

| Category | Answers marked `Needs Verification` |
| --- | ---: |
| Marketing automation | 29 |
| CRM software | 31 |
| Lead management | 31 |
| Marketing analytics | 31 |
| Marketing reporting | 31 |
| Content marketing | 30 |
| Conversion-rate optimization | 29 |
| Customer data platforms | 29 |
| Email marketing | 27 |
| Incrementality testing | 27 |
| Social media marketing | 26 |
| SEO | 22 |
| Data governance | 23 |
| PPC advertising | 22 |
| Google Analytics 4 | 21 |
| Marketing attribution | 17 |
| Data integrity | 12 |
| Marketing data engineering | 7 |
| Data integration | 5 |
| Marketing mix modeling | 1 |
| **Total** | **451** |

The 78 source rows were reviewed against their recorded decision, mapping, and rationale. Row 9 now merges into the existing Oracle FAQ, which distinguishes Oracle Data Integrator 14.1.2 from OCI Data Integration using Oracle's [ODI documentation](https://docs.oracle.com/en/middleware/fusion-middleware/data-integrator/14.1.2/index.html) and [OCI Data Integration page](https://www.oracle.com/integration/data-integration/). The current classification is 35 included, 23 merged, 17 excluded, and 3 needing review. Rows 12, 29, and 56 remain unresolved and out of the FAQ library. The generated [csv-reconciliation.csv](./csv-reconciliation.csv) is regenerated from the hand-reviewed [reconciliation-decisions.json](./reconciliation-decisions.json); original Semrush wording and metrics remain sourced from the unchanged CSV. `research-audit.json` is an earlier heuristic intake report, not the final editorial decision list. Matching CSV data and mappings does not establish that every FAQ answer is factually supported. See [the claim-level verification record](./faq-factual-verification.md).

### Contextual internal links and overlap candidates

The route check found no broken internal destinations: all 189 distinct MarTech resource paths resolve in the build. Earlier source-file-only checks incorrectly marked some Astro-generated routes as missing; those false positives were retracted. Route existence does not establish that a link is contextually useful.

Six low-context links to `/blog/retail-media-networks-strategy/` were removed from these draft FAQ records while preserving their other article links:

- `faq-programmatic-advertising-programmatic-guaranteed`
- `faq-programmatic-advertising-floor-price`
- `faq-programmatic-advertising-programmatic-fees`
- `faq-ctv-advertising`
- `faq-connected-tv-advertising-ctv-inventory-sources`
- `faq-ad-server-vs-dsp`

Other contextual-fit opportunities remain recommendations, not broken-link findings. Examples include using a GA4 setup/retention or consent resource for `faq-google-analytics-4-account-property-stream`, `faq-google-analytics-4-ga4-data-retention`, and `faq-google-analytics-4-consent-mode`; a CRM/offline-conversion resource for `faq-ppc-advertising-offline-conversions`; a technical Meridian source rather than a tools guide for `faq-marketing-mix-modeling-priors`; and reviewing whether the linked pages answer the specific identity-resolution and CDP implementation questions.

Review these overlap clusters for distinct intent before consolidating or changing routes:

- Attribution models, individual model explanations, lookback windows, and model selection overlap across marketing-attribution, GA4, and PPC answers.
- Marketing mix modeling and incrementality FAQs overlap on causal claims, holdouts, geo tests, and measurement choice.
- First-, zero-, second-, and third-party data definitions overlap, as do identity-resolution definitions, graphs, deterministic/probabilistic matching, confidence, and error metrics.
- CDP definition, value, use cases, architecture, warehouse comparisons, and activation overlap; data-governance catalog, dictionary, glossary, and ownership questions also share ground.
- Marketing automation trigger, enrollment, workflow, suppression, and testing answers overlap; CRM and lead-management lifecycle/qualification answers overlap with one another.
- Experimentation FAQs on sample size, duration, peeking, inconclusive results, and prioritization overlap; social moderation, community management, crisis response, and customer service share operational scope.

These are cannibalization candidates only. The scorecard and category-review outputs do not justify automatically merging answers; assess search intent, article coverage, and actual query data first.

## Google Search Central guidance reviewed

Official documentation was retrieved on **January 1, 2027**. Dates below are the English page's displayed last-updated dates where available.

| Document | Official URL | Last updated | Guidance relevant to this FAQ project |
| --- | --- | --- | --- |
| Google Search Essentials | https://developers.google.com/search/docs/essentials | December 10, 2025 | Search eligibility, technical requirements, spam policies, and recommended practices. Keep intended pages crawlable and avoid manipulative publication patterns. Eligibility does not guarantee crawling or indexing. |
| Creating Helpful, Reliable, People-First Content | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | October 5, 2026 | Make answers useful, accurate, sufficiently complete, and clear about authorship and sourcing. Apply these tests to each answer rather than relying on the total page count. |
| Spam Policies for Google Web Search | https://developers.google.com/search/docs/essentials/spam-policies | November 23, 2026 | Scaled content abuse concerns many pages made primarily to manipulate search and providing little value, regardless of how they were produced. A library of 1,000 questions is not automatically a violation; value and editorial review remain unproven for the unreviewed answers. |
| SEO Starter Guide | https://developers.google.com/search/docs/fundamentals/seo-starter-guide | December 1, 2026 | Use descriptive titles, useful content, and links that help readers and crawlers navigate the site. |
| General Structured Data Guidelines | https://developers.google.com/search/docs/appearance/structured-data/sd-policies | July 10, 2026 | Markup must be accurate, representative, and consistent with visible content. Correct markup does not guarantee a search feature. |
| FAQ structured data documentation | https://developers.google.com/search/docs/appearance/structured-data/faqpage | Removed; deprecation notice added May 8, 2026 | Google stopped showing FAQ rich results on May 7, 2026. The old documentation URL now redirects to the update log. Do not promise or expect FAQ rich results from this markup. |
| Influencing Title Links in Google Search | https://developers.google.com/search/docs/appearance/title-link | December 10, 2025 | Each page should have a distinct, descriptive title that accurately reflects its content. |
| How to Write Meta Descriptions | https://developers.google.com/search/docs/appearance/snippet | April 20, 2026 | Write accurate, page-specific descriptions; Google may instead generate snippets from page content. |
| Specify a Canonical with `rel="canonical"` | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | July 10, 2026 | Give the preferred URL a clear canonical signal and keep it consistent with discovery signals. |
| SEO Link Best Practices | https://developers.google.com/search/docs/crawling-indexing/links-crawlable | December 10, 2025 | Use crawlable anchors with `href`, descriptive natural text, and contextual links to useful destinations. |
| Build and Submit a Sitemap | https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap | December 7, 2026 | Include canonical URLs intended for discovery; `<lastmod>` should reflect a significant page update. Sitemap inclusion is not an indexing guarantee. |
| JavaScript SEO Basics | https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics | March 4, 2026 | Google renders JavaScript, but rendering can be deferred. Keep important content, canonical and indexing signals consistent in the initial and rendered HTML. |
| Core Web Vitals | https://developers.google.com/search/docs/appearance/core-web-vitals | December 10, 2025 | The page describes LCP, INP, and CLS user-experience measures. This crawl did not measure field or lab performance. |
| Google AI Features and Your Website | https://developers.google.com/search/docs/appearance/ai-features | Retired December 2, 2026 | Google consolidated this page into its AI optimization guide, updated December 2, 2026: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide. Google says regular SEO remains relevant and emphasizes useful, non-commodity content; it does not require special AI markup or files. |

The official update log also records November 24, 2026 guidance on generative-AI controls and attribution, and December 1, 2026 additions about generative-AI reporting in Search Console. These are the newer relevant updates found during this review. No ranking guarantee is inferred from them.

The category template emits `FAQPage` JSON-LD matching the visible Q&A in the local preview. A structured-data syntax check on the hub and a category found no syntax errors. The FAQ rich-result feature's retirement means this markup should be retained only as accurate descriptive structured data, not as a rich-result tactic.

## Public-site crawl

The SEO crawler checked **300 URLs**, of which **299 HTML pages returned HTTP 200**. It reported zero blockers and zero fixes, plus two suggestions:

1. `/search/?focus=1` is excluded by the site's `robots.txt` rule for `/search/`. The search page is a utility route; no change was made.
2. `/blog/martech-trends-2027/` emits `noindex,follow` by explicit source configuration and is not in the production sitemap. This is internally consistent; no change was made.

The crawler reported `robots.txt` and the sitemap as reachable, 298 sitemap addresses across two sitemap files, and `llms.txt` present. It did not assess Core Web Vitals, Search Console data, backlinks, firewall/CDN behavior, or what AI assistants say about the brand. This public crawl does not include the local-only FAQ category pages.

Full crawl output: [live-site-audit/report.md](./live-site-audit/report.md) and [live-site-audit/audit.json](./live-site-audit/audit.json).

## Corrections and scope limits

**Corrections made:** varied nine repetitive answer openings in the two category files linked above. During a direct review of the marketing automation category, corrected the answer to “What is the difference between a behavioral trigger and a static list?” because it conflated a workflow trigger with a dynamic segment. The revised distinction is supported by HubSpot's documentation on [static and active segments](https://knowledge.hubspot.com/segments/create-active-or-static-lists) and [workflow enrollment triggers](https://knowledge.hubspot.com/workflows/set-your-workflow-enrollment-triggers), retrieved January 1, 2027. Added these references to the FAQ record. The production build also synchronized the generated root `rss.xml` build timestamp; no feed items were changed by this audit.

No answer was approved or published. No FAQ category publication status, route, or existing article was changed. The corrected marketing-automation answer's research status is now `Researched` because it has relevant source records; its editorial status remains `Needs Review` and its publication status remains `Draft`. No deployment, push, or commit was made.

The per-answer scorecard is complete for all 1,000 FAQ IDs, but it is a triage instrument rather than a calibrated publication gate. Separate category batches used different scoring formulations, so compare scores cautiously and read each rationale. Claim-by-claim verification of every statement, a complete article/review/comparison comparison, and contextual review of every individual link remain unfinished. The category batches identified evidence gaps and overlap candidates, and six weak retail-media links were removed, but other suggested link improvements still need editorial review. Link checks establish destination availability, not that every destination is the best answer for its FAQ. The supplied audit specification ends at line 551 during its reciprocal-link category list, so requirements after that point were unavailable in the attachment.

Keep the FAQ library unpublished until Kurma Prasad has reviewed the answers and the outstanding evidence gaps have been resolved.
