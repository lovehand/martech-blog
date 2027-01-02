# martech.blog SEO Content Plan (with Semrush CRM keyword data and quality standards)

**For:** GitHub Copilot (Agent mode) or Kilo Code in VS Code
**Repo:** `lovehand/martech-blog` (Astro)
**How to work:** Do one phase at a time and open one PR per phase. After each phase, stop and summarise what changed plus the list of TODO-VERIFY items.

**Keyword source files** (commit these to the repo before you start):
- `docs/keywords/crm-keyword-page-map.csv`: one row per page, with the primary keyword, volume, difficulty (KD), intent, up to 8 secondary keywords and the top competing domains. **This file is the source of truth for keyword targets in Phases 1, 3, 4 and 5.**
- `docs/keywords/customer-relationship-management_pages_2026-12-06.xlsx`: the raw Semrush Keyword Strategy Builder export (1,357 US keywords in 10 topics). Use it only when a page needs more keyword ideas.

## What the keyword data tells us

1. **martech.blog doesn't rank top 10 for any of the 1,357 CRM keywords yet.** The sites that do are Salesforce, Reddit, Zendesk, HubSpot and Zapier. Reddit shows up 674 times, which means Google rewards first-hand, practical experience. Write from real use and say what you tested.
2. **79% of these keywords trigger an AI Overview.** Every page must open with a direct 2 to 3 sentence answer that an AI summary can quote.
3. **The best opportunities are the low-difficulty CRM niches**, for example customer retention software (KD 21), sales management software (KD 29), mobile CRM (KD 28), sales mapping (KD 25), CRM migration (KD 24), CRM process (KD 15) and ICP scoring (KD 15). Head terms like "crm software" (KD 70) and "what is crm" (KD 74) are long-term goals. Win them by building the cluster around them.
4. **Skip these Semrush topics.** They don't fit a martech buying site: help desk and ITSM, social work case management, productivity apps, generic business process automation, and the non-English keywords (sistemas de crm, adalah, logiciel). The "help desk solutions" volume of 1.5 million also looks like a data error.

## 0. Rules for every task

1. **Copy existing patterns.** Before creating a page, open the closest page of the same type and copy its layout, props, components, schema and section order:
   - Review: `src/pages/reviews/hubspot.astro`
   - Comparison: `src/pages/comparisons/hubspot-vs-salesforce.astro`
   - Alternatives: `src/pages/comparisons/salesforce-marketing-cloud-alternatives.astro`
   - Best-tools guide: `src/pages/best-tools/crm-software.astro`
   - Blog or explainer: `src/pages/blog/what-is-martech.astro`
   - Tool or calculator: `src/pages/tools/crm-cost-calculator.astro`
2. **Keywords:** use the CSV row for the page. Put the primary keyword in the title (60 characters or fewer), the meta description (155 characters or fewer), the H1, the first 100 words and the slug. Use secondary keywords in H2s and body copy **only where they read naturally**. Skip any secondary keyword that is off topic, such as "crm abbreviation" on the contact management page. Never stuff keywords.
3. **One primary keyword per page.** If two pages would share a primary keyword, stop and flag it. Don't create the second page.
4. **Never invent prices, plan limits, features or statistics.** The site promises "pricing checked at source". Mark every number `TODO-VERIFY: <vendor URL>` and show a "Last verified: YYYY-MM-DD" placeholder for a human to fill in.
5. **Writing style:** plain, human copywriting in the style of charliepage.com. Short sentences and direct answers. **No em dashes, no horizontal rules and no other AI-style formatting** in page content.
6. **E-E-A-T:** follow `src/pages/editorial-policy.astro`. Say whether an assessment is hands-on or based on vendor documentation. Show the author and dates. Never sell rankings.
7. **Structured data:** blog posts get Article JSON-LD (headline, description, mainEntityOfPage as the canonical URL, datePublished and dateModified matching the visible byline, with author and publisher set to the Organization "MarTech Blog"). Reviews and comparisons keep whatever schema their template page uses. **Don't add FAQPage markup.** A visible FAQ section is fine.
8. **Dates:** only change the visible "Updated" date and dateModified when the change to the content is substantial. Formatting-only edits don't count.
9. **Repo skills in `.github/skills/`:** use `answer-first-content` for every intro, run `ai-search-audit` on every new or changed page, and run `affiliate-program-verification` before adding any affiliate link.
10. **Internal links:** every new page needs at least 2 links pointing to it and at least 3 links out to related pages, with descriptive anchor text that uses the target page's keyword.
11. **Never delete or rename a URL without a 301 redirect.**
12. **After each phase:** `npm run build` must pass, every new URL must appear in the sitemap, and there must be no broken internal links.

## 0B. Content quality standards (every content page)

"Content page" means blog posts, best-tools guides, reviews, comparisons, alternatives and pricing pages. Hub and index pages, and the interactive part of tool and calculator pages, are not content pages.

### Length: 2,500 to 3,500 words
- Every content page must have 2,500 to 3,500 words of body copy. Navigation, footer, the table of contents, the FAQ schema and the related-links block don't count.
- **Reach the length with substance, never padding.** Good ways to add depth: worked examples, step-by-step setup, real use cases by team size, mistakes to avoid, decision checklists, comparison tables, "who this is not for", and a visible FAQ that answers real questions from the CSV's secondary keywords and Reddit threads.
- If a topic can't reach 2,500 useful words (for example a narrow keyword under 200 searches a month), **stop and flag it.** Propose merging it into a broader page instead of padding.
- Tool and calculator pages need 1,200 to 2,000 words of supporting copy under the tool: how to use it, how the maths works, and how to read the results.
- Add a word count for every page you change to the phase summary.

### Human, readable, conversational (no AI slop)
- Write like an experienced marketer explaining something to a colleague, in the style of charliepage.com. Use "you" and "we", short paragraphs (1 to 3 sentences), and plain words.
- Aim for a Flesch Reading Ease of 60 or higher and an average sentence length under 20 words. Vary sentence length.
- Lead with the answer. Each H2 opens with the takeaway, then the detail.
- **Banned words and patterns.** Rewrite any sentence that uses: delve, dive into, deep dive, unlock, unleash, elevate, leverage (as a verb), seamless, robust, game-changer, cutting-edge, in today's fast-paced, in the ever-evolving landscape, navigate the complexities, it's important to note, in conclusion, look no further, whether you're a... or a..., not just X but Y. Also ban em dashes, horizontal rules, emoji, three-item lists used out of habit, and closing paragraphs that only restate the page.
- No vague claims. Replace "many companies" or "studies show" with a named, linked source or remove the sentence.
- Every page needs at least 3 concrete specifics a generic AI article wouldn't have: a real setup step, a real limitation, a real pricing trap, a named example or a screenshot description.

### E-E-A-T
- **Experience:** say what was tested hands-on and what is based on vendor documentation, as the editorial policy requires. Include at least one first-hand observation per page, marked `TODO-EXPERIENCE` for the editor to fill in if it can't be verified.
- **Expertise:** show the author byline with a link to the author or about page.
- **Authority:** cite primary sources (vendor pricing pages, documentation, official reports, recognised research). Link out to at least 3 authoritative sources per page.
- **Trust:** show "Published" and "Updated" dates, the affiliate disclosure where relevant, and "Last verified" dates on pricing.

### Fresh and reliable data
- Every statistic, price, plan limit or feature claim needs a source link and the year. Prefer sources from 2025 or 2026.
- If you can't verify a fact from its source, mark it `TODO-VERIFY: <url>`. Never guess or keep an old number without checking.
- Remove or update any year references that are out of date (for example "in 2024" used as if it were current).

### No duplication or cannibalisation
- Every page has a unique title, meta description, H1 and primary keyword. Check against all of `src/pages/` before you create a page.
- No copied paragraphs between pages. Shared definitions (for example "what is a CRM") get one short sentence and a link to the pillar page, not a repeated section.
- Every page has a self-referencing canonical URL using `https://www.martech.blog` and the site's trailing-slash convention.

### SEO and AI SEO
- Title 60 characters or fewer, meta description 155 characters or fewer, one H1, and a logical H2/H3 order.
- Answer-first intro of 2 to 3 sentences that answers the primary keyword directly, so AI Overviews and assistants can quote it.
- Use question-style H2s where they match real searches, and give each one a direct first sentence.
- Use comparison tables and numbered steps where they help. AI systems quote structured content more often.
- Descriptive image alt text, and descriptive internal link anchors (never "click here").
- Run the `ai-search-audit` skill on every changed page.

### Page speed (Core Web Vitals)
- Targets on mobile: LCP under 2.5s, CLS under 0.1, INP under 200ms, Lighthouse Performance 90 or higher.
- Use Astro's `<Image />` from `astro:assets` for every image, with width and height set, WebP or AVIF output, and `loading="lazy"` for everything below the fold. The hero image (if any) uses `loading="eager"` and `fetchpriority="high"`.
- No new client-side JavaScript unless the page needs it (calculators). Use `client:visible` or `client:idle` rather than `client:load`.
- Fonts: self-hosted, `font-display: swap`, preload only the main weight.
- No new third-party scripts or embeds without approval. Lazy-load YouTube embeds with a click-to-play facade.
- Report the build size of any page whose HTML or JS grew noticeably.

## Phase 0. Sitemap, RSS and technical SEO (do this first)

### 0.1 Sitemap
- Confirm `@astrojs/sitemap` is installed and listed in `astro.config.mjs` integrations, and that `site: 'https://www.martech.blog'` is set.
- Add `lastmod` to every sitemap entry, taken from each page's `dateModified` (or `datePublished` if it was never modified). Don't use the build time for every page, because that makes every page look changed on every deploy.
- Exclude pages that shouldn't be indexed: `404`, `newsletter-success`, `search`, and any thank-you or draft pages.
- Make sure every new page from later phases appears automatically, without being listed by hand.

### 0.2 RSS
- Confirm `src/pages/rss.xml.js` (or `.ts`) uses `@astrojs/rss` and builds the feed automatically from all blog posts, not from a hand-written list.
- Each item needs a title, description, link (absolute canonical URL), `pubDate`, and the newest posts first.
- Add `<link rel="alternate" type="application/rss+xml">` to `BaseLayout.astro` if it's missing.
- If the repo root has a static `rss.xml` file, check whether it overrides the generated one. Report it, and don't delete it without approval.

### 0.3 Crawl and index checks
- `public/robots.txt` allows crawling, links to `https://www.martech.blog/sitemap-index.xml`, and doesn't block AI crawlers the site wants (use the `ai-crawler-access` skill).
- Every page has one canonical tag, and there are no `noindex` tags on pages that should rank.
- One version of every URL: www vs non-www, trailing slash vs none, and http vs https all resolve to a single version.
- Find out whether the host serves the plain HTML folders at the repo root or the Astro `dist/` build. If the root HTML is stale, report it.

### 0.4 Duplication audit (report only)
Write a script at `scripts/content-audit.mjs` that runs over the built `dist/` folder and outputs `docs/content-audit.md` with:
- duplicate or near-duplicate titles, meta descriptions and H1s
- pages with very similar body text (for example over 30% shared 8-word phrases)
- word count per page, flagging any content page under 2,500 or over 3,500 words
- banned-phrase hits and em dashes per page
- pages missing a canonical, a meta description or Article JSON-LD
- pages missing from the sitemap or the RSS feed

Add `"audit": "node scripts/content-audit.mjs"` to `package.json`. **Don't fix anything in this step.** Report and wait for approval.

**Done when:** the sitemap and RSS build correctly with real dates, the audit report exists, and you've summarised the issues it found.

## Phase 1. Optimise existing pages to the Semrush targets (quick wins)

These pages already exist, so improve them before writing new ones. For each row: update the title, meta and H1 to the primary keyword, add an answer-first intro, add H2 sections that cover the secondary keywords in the CSV, and add the internal links listed. Only update the visible date if the content change is substantial.

| Existing file | Primary keyword | Vol / KD | Add links to |
|---|---|---|---|
| `blog/customer-retention-software.astro` | customer retention software | 1,000 / 21 | `/blog/lifecycle-marketing-automation`, `/blog/customer-lifetime-value-prediction` |
| `blog/crm-marketing-automation-integration.astro` | crm vs marketing automation | 390 / 25 | `/best-tools/crm-software`, `/best-tools/marketing-automation` |
| `blog/crm-implementation-checklist.astro` | customer relationship management implementation | 480 / 33 | `/blog/crm-migration` (Phase 4), `/tools/crm-cost-calculator` |
| `blog/crm-database-guide.astro` | crm database management | 480 / 44 | `/blog/customer-data-management`, `/blog/what-is-crm` |
| `blog/customer-data-management.astro` | customer data management | 1,900 / 39 | `/blog/what-is-a-customer-data-platform` (Phase 5), `/blog/crm-database-guide` |
| `blog/email-automation-workflows.astro` | email automation | 3,600 / 52 | `/best-tools/email-marketing`, `/best-tools/marketing-automation` |
| `blog/marketing-automation-guide.astro` | what is marketing automation | 2,400 / 59 | `/best-tools/marketing-automation`, `/blog/crm-marketing-automation-integration` |
| `best-tools/marketing-automation.astro` | marketing automation tools | 4,400 / 66 | the reviews and comparisons for every tool it lists |
| `best-tools/email-marketing.astro` | email marketing platforms | 9,900 / 72 | email reviews and comparisons (Phase 6) |
| `blog/lifecycle-marketing-automation.astro` | customer lifecycle marketing | 590 / 38 | `/blog/customer-lifecycle-management` (Phase 4) |
| `blog/crm-benefits.astro` | crm benefits | 880 / 53 | `/blog/what-is-crm`, `/best-tools/crm-software` |
| `blog/what-is-crm.astro` | what is crm (also "crm meaning", "what does crm stand for") | 27,100 / 74 | `/blog/types-of-crm`, `/blog/crm-examples`, `/blog/crm-benefits`, `/best-tools/crm-software` |
| `best-tools/crm-software.astro` | crm software (also "crm tools", "cloud crm") | 74,000 / 70 | every CRM review, comparison and best-tools page from Phase 3 |

**Make two CRM pillars.** `blog/what-is-crm` is the informational pillar and `best-tools/crm-software` is the commercial pillar. Both must link to every page in the CRM cluster, and every CRM page must link back to both.

**Done when:** all 13 pages have the new title, meta, H1 and intro, and the cluster links are in place.

## Phase 2. Pricing and alternatives pages

### 2A. No separate pricing section
Do not create a `/pricing/` folder, hub or header link. Five pages are too few for their own section, and each vendor already has a review whose title and `#pricing` section target "[vendor] pricing". A separate pricing page would compete with the review for the same query.

### 2B. Expand the pricing sections inside existing reviews
Improve the `<h2 id="pricing">` section of each review instead. Keep the review URL, and keep "Pricing" in the review title. Done 2026-12-10: the review pricing sections were already more complete than the Kilo pricing drafts, so the drafts were deleted after their one verified addition (HubSpot credit usage pausing) was moved into the HubSpot review.

Pricing section structure: answer-first summary, plan table with a "Last verified" date, what each tier includes, hidden costs (seats, contacts, add-ons, onboarding, usage credits), a 3-year cost example linking to `/tools/crm-cost-calculator` for CRM vendors, and pricing questions added to the existing visible FAQ.

| Review to expand | Primary keyword | Must link to |
|---|---|---|
| `reviews/hubspot.astro#pricing` | hubspot pricing | `/comparisons/hubspot-vs-salesforce`, `/tools/crm-cost-calculator` |
| `reviews/salesforce.astro#pricing` | salesforce pricing | `/comparisons/hubspot-vs-salesforce` |
| `reviews/activecampaign.astro#pricing` | activecampaign pricing | `/comparisons/activecampaign-vs-hubspot` |
| `reviews/pipedrive.astro#pricing` | pipedrive pricing | `/comparisons/pipedrive-vs-hubspot`, `/comparisons/close-vs-pipedrive` |
| `reviews/semrush.astro#pricing` | semrush pricing | `/comparisons/semrush-vs-ahrefs` |

### 2C. Alternatives pages
Copy `salesforce-marketing-cloud-alternatives.astro`. Create `comparisons/` pages for **hubspot-alternatives, pipedrive-alternatives, activecampaign-alternatives, mailchimp-alternatives and semrush-alternatives**. Link each from its review and from `/best-tools/crm-software` or the matching best-tools page.

**Done when:** the 5 review pricing sections are expanded, the 5 alternatives pages build, each alternatives page has at least 2 links pointing to it, and every unverified price is marked TODO-VERIFY.

## Phase 3. New CRM best-tools pages (commercial, ordered by opportunity)

Build them in this order, easiest wins first. Each one goes in `src/pages/best-tools/`, uses the `crm-software.astro` structure, and gets its keywords from the CSV. Every page links up to `/best-tools/crm-software` and `/blog/what-is-crm`, and to the existing reviews (HubSpot, Salesforce, Pipedrive, Close, ActiveCampaign) where relevant. Add every page to `src/pages/best-tools/index.astro`.

| # | File | Primary keyword | Vol / KD | Cluster vol | Notes |
|---|---|---|---|---|---|
| 1 | `sales-management-software.astro` | sales management software | 2,400 / 29 | 4,190 | Link `/blog/revops-tech-stack-guide` |
| 2 | `mobile-field-sales-crm.astro` | mobile crm | 720 / 28 | 5,480 | Also covers "field sales crm" (KD 6) and "field sales app" |
| 3 | `sales-territory-mapping-software.astro` | sales mapping software | 880 / 25 | 2,610 | Link to the mobile CRM page |
| 4 | `contact-management-software.astro` | contact manager software | 1,300 / 32 | 12,390 | Big cluster, low KD |
| 5 | `client-management-software.astro` | client management software | 2,400 / 48 | 8,610 | Angle: service businesses and freelancers |
| 6 | `sales-forecasting-software.astro` | sales forecasting software | 1,000 / 34 | 3,780 | Link `/blog/predictive-marketing-analytics` |
| 7 | `customer-engagement-platforms.astro` | customer engagement platform | 2,900 / 42 | 8,580 | Link `/blog/omnichannel-marketing-orchestration` |
| 8 | `ecommerce-crm.astro` | ecommerce crm | 1,000 / 26 | 2,210 | Link `/blog/ecommerce-content-marketing-strategy` |
| 9 | `crm-with-project-management.astro` | crm project management | 1,000 / 30 | 3,010 | Link `/blog/marketing-project-management-software` |
| 10 | `crm-for-marketing-agencies.astro` | marketing agency crm | 320 / 29 | 1,930 | Link `/blog/content-strategy-agency` |
| 11 | `enterprise-crm-software.astro` | enterprise crm software | 590 / 33 | 980 | Link `/comparisons/hubspot-vs-salesforce` |
| 12 | `crm-for-accountants.astro` | accounting crm | 590 / 27 | 880 | |
| 13 | `crm-for-manufacturing.astro` | best crm for manufacturing | 210 / 19 | 630 | |
| 14 | `crm-for-sales-teams.astro` | best crm for sales teams | 260 / 23 | 510 | |
| 15 | `crm-for-small-business.astro` | crm for small business | 4,400 / 68 | 17,290 | Higher KD, so build it after 1 to 14 |
| 16 | `free-crm.astro` | free crm | 6,600 / 56 | 13,610 | Free plans only. Don't overlap with page 15 |

**Cannibalisation guard:** before you create pages 15 and 16, read the current `best-tools/crm-software.astro`. If it already targets "small business" or "free", tell me first. Pages 15 and 16 must target different intents, because the CSV has already split their keywords.

## Phase 4. New CRM explainer and how-to pages (informational)

Each one goes in `src/pages/blog/` unless the table says otherwise. Each links to `/blog/what-is-crm`, `/best-tools/crm-software` and the most relevant Phase 3 page.

| # | File | Primary keyword | Vol / KD | Links to |
|---|---|---|---|---|
| 1 | `ideal-customer-profile-scoring.astro` | ideal customer profile scoring rubric examples | 2,400 / 15 | `/blog/b2b-lead-scoring-models`, `/blog/abm-software-and-intent-data`. Include a downloadable scoring rubric template |
| 2 | `crm-process.astro` | crm process | 590 / 15 | `/blog/crm-implementation-checklist` |
| 3 | `crm-migration.astro` | crm migration | 480 / 24 | `/blog/crm-implementation-checklist`, `/tools/redirect-mapper-generator` |
| 4 | `crm-manager-role.astro` | crm manager | 1,600 / 24 | `/blog/marketing-technologist-skills` |
| 5 | `crm-strategy.astro` | customer relationship management strategy | 720 / 37 | `/blog/customer-retention-software` |
| 6 | `customer-lifecycle-management.astro` | customer lifecycle management | 1,600 / 34 | `/blog/lifecycle-marketing-automation`, `/blog/customer-retention-software` |
| 7 | `crm-analytics.astro` | customer relationship management analytics | 390 / 27 | `/best-tools/analytics-attribution`, `/best-tools/sales-forecasting-software` |
| 8 | `types-of-crm.astro` | types of customer relationship management | 320 / 29 | Covers operational (720), analytical and collaborative CRM |
| 9 | `crm-examples.astro` | crm examples | 2,900 / 34 | Real, named examples only, with sources |
| 10 | `crm-workflow-automation.astro` | crm automation | 1,900 / 42 | `/blog/crm-marketing-automation-integration`, `/blog/lead-routing-and-enrichment` |
| 11 | `crm-integration.astro` | crm integration | 3,600 / 50 | `/blog/crm-marketing-automation-integration`, `/blog/reverse-etl-and-data-clean-rooms` |
| 12 | `crm-marketing.astro` | crm marketing | 4,400 / 48 | `/blog/crm-marketing-automation-integration`, `/best-tools/marketing-automation` |
| 13 | `comparisons/customer-engagement-platform-vs-crm.astro` | customer engagement platform vs crm | 90 / 17 | `/best-tools/customer-engagement-platforms` |
| 14 | `comparisons/crm-vs-help-desk.astro` | crm vs helpdesk software | 110 / 18 | `/blog/customer-feedback-voice-of-customer-tools` |

## Phase 5. CDP cluster (extends identity resolution)

| File | Primary keyword | Vol / KD | Must link to |
|---|---|---|---|
| `blog/what-is-a-customer-data-platform.astro` | customer data platform | 5,400 / 60 | `/blog/cdp-vs-crm-vs-dmp`, `/blog/customer-data-management`, `/best-tools/cdp-software`, `/comparisons/cdp-vs-identity-resolution-platforms` |
| `best-tools/cdp-software.astro` | best cdp software | TODO-VERIFY volume | `/reviews/twilio-segment-unify`, `/reviews/amperity`, `/blog/composable-and-headless-martech` |
| `comparisons/segment-vs-rudderstack.astro` | segment vs rudderstack | TODO-VERIFY | `/reviews/twilio-segment-unify` |
| `comparisons/segment-vs-mparticle.astro` | segment vs mparticle | TODO-VERIFY | same as above |
| `comparisons/amperity-vs-segment.astro` | amperity vs segment | TODO-VERIFY | `/reviews/amperity` |
| `comparisons/segment-alternatives.astro` | segment alternatives | TODO-VERIFY | `/best-tools/cdp-software` |
| `comparisons/liveramp-alternatives.astro` | liveramp alternatives | TODO-VERIFY | `/reviews/liveramp`, `/best-tools/identity-resolution-tools` |

In the CDP explainer, include a section on composable vs packaged CDPs. Add links to these pages from `/blog/cdp-vs-crm-vs-dmp`, `/blog/customer-identity-resolution` and `/best-tools/identity-resolution-tools`.

## Phase 6. Email marketing commercial depth

- **Reviews:** `reviews/mailchimp`, `reviews/klaviyo`, `reviews/brevo`, `reviews/kit`
- **Comparisons:** `comparisons/mailchimp-vs-klaviyo`, `klaviyo-vs-omnisend`, `activecampaign-vs-mailchimp`, `mailchimp-vs-brevo`
- **Links:** every new page links to and from `/best-tools/email-marketing`. Add links from `/blog/email-deliverability-checklist`, `/blog/email-automation-workflows`, `/blog/b2b-email-marketing-guide` and `/tools/spf-dkim-dmarc-generator`.

## Phase 7. Timely 2027 pages and martech.org topic gaps

| File | Primary keyword | Notes |
|---|---|---|
| `blog/martech-trends.astro` | martech trends 2027 | Keep the evergreen trends URL, refresh it with dated 2027 evidence and redirect the retired year-specific URL |
| `blog/martech-budget-2027.astro` | martech budget 2027 | Link `/blog/martech-roi-calculation`, `/blog/martech-stack-audit-checklist` |
| `blog/what-is-marketing-operations.astro` | what is marketing operations | Link `/blog/revops-tech-stack-guide`, `/blog/martech-stack-guide` |
| `blog/marketing-ops-tech-stack.astro` | marketing operations tech stack | Link `/blog/martech-vendor-evaluation` |
| `blog/chatgpt-ads-vs-google-ads.astro` | chatgpt ads vs google ads | Link `/blog/generative-engine-optimization-geo` |
| `blog/ai-shopping-agents-marketing.astro` | ai shopping agents marketing | Link `/blog/agentic-ai-in-marketing` |

The volumes for these keywords aren't in the Semrush file, so check them in Semrush before writing.

## Phase 8. Other best-tools pages and comparisons

- **Best-tools:** `cro-ab-testing-tools`, `social-media-management-tools`, `abm-platforms`, `webinar-platforms`, `consent-management-platforms`, `marketing-mix-modeling-tools`. Link each to and from its matching existing blog post. If the blog post already targets the same "best X" keyword, change the post to an informational angle ("How to choose...").
- **Comparisons and reviews:** `ahrefs-vs-moz`, `semrush-vs-moz`, `reviews/ahrefs`, `ga4-vs-adobe-analytics`, `ga4-vs-matomo`, `zoho-crm-vs-hubspot`, `reviews/zoho-crm`, `reviews/marketo`.

## Phase 9. Statistics pages and calculators (to earn links)

- **Statistics:** `blog/martech-statistics`, `blog/email-marketing-statistics`, `blog/ai-marketing-statistics`. Every stat needs a source URL and year, and each page needs a "Last updated" date and a "Cite this page" block.
- **Calculators:** `tools/martech-stack-cost-calculator`, `tools/email-marketing-roi-calculator`, `tools/marketing-budget-planner`, and a new `tools/crm-roi-calculator` linked from `/blog/crm-benefits` and `/best-tools/crm-software`. Copy the JS pattern of `crm-cost-calculator.astro` and add every tool to `tools/index.astro`.

## Phase 10. Cannibalisation report (report only, don't edit)

Write `docs/cannibalisation-report.md`. For every page in `src/pages/`, list the title, H1, meta and slug, then group pages that target the same intent. Check these groups especially:

- **CRM:** `what-is-crm`, `crm-benefits`, `types-of-crm`, `crm-process`, `crm-database-guide`, and `best-tools/crm-software` vs `crm-for-small-business` vs `free-crm`
- **Content strategy:** `content-marketing-strategy`, `digital-content-strategy`, `content-marketing-framework`, `content-marketing-plan`, `blog-content-strategy`, `content-strategy-template`
- **Content examples:** `content-marketing-examples`, `b2b-content-marketing-examples`, `content-marketing-case-studies`
- **Content measurement:** `content-marketing-measurement`, `content-marketing-roi`, `content-marketing-goals-and-objectives`
- **AI search:** `seo-visibility`, `how-to-rank-in-ai-search-results`, `generative-engine-optimization-geo`

For each group, propose one main page and say whether each other page should be merged with a 301, re-angled to a new keyword, or kept. **Wait for approval before changing anything.**

**Also check:**
- Whether the host serves the plain HTML folders at the repo root or the Astro `dist/` build.
- That `@astrojs/sitemap` is set up, `site` is `https://www.martech.blog`, and `public/robots.txt` points to `/sitemap-index.xml`.

## Phase 11. Hub and homepage linking

- Every best-tools page links to every review and comparison in its category.
- Every review links to its alternatives page and at least 2 comparisons. Pricing lives in the review's own `#pricing` section.
- Add a cluster-tag-driven "Related articles" block (3 to 5 links) to `src/layouts/ArticleLayout.astro` if it doesn't have one. Use the tags `crm`, `cdp-identity`, `email`, `marketing-automation`, `seo`, `content`, `martech-stack` and `data-privacy`.
- Homepage: add the CRM hub, Pricing, CDP and Tools sections, keeping the existing design.
- Write `docs/orphan-pages.md`, listing every page with fewer than 2 links pointing to it, then fix them.

## PR checklist (paste into every PR)

- [ ] `npm run build` passes and the new URLs appear in the sitemap
- [ ] New and changed pages appear in the sitemap with a correct `lastmod`, and new blog posts appear in `rss.xml`
- [ ] `npm run audit` shows no new duplicate titles, metas, H1s or near-duplicate body text
- [ ] Each content page has 2,500 to 3,500 words of useful body copy, with no padding (word counts listed in the summary)
- [ ] No banned AI phrases, Flesch Reading Ease 60 or higher, short paragraphs, conversational tone
- [ ] At least 3 authoritative sources linked, every stat sourced with its year, and experience notes marked TODO-EXPERIENCE where needed
- [ ] Images use `astro:assets` with width, height and lazy loading, no new blocking JS, Lighthouse mobile Performance 90 or higher
- [ ] The primary keyword from the CSV is in the title, H1, slug, meta and first 100 words
- [ ] The page opens with an answer-first intro
- [ ] No em dashes or horizontal rules in page content
- [ ] Article JSON-LD on blog posts, no FAQPage markup, and dates match the byline
- [ ] All prices and stats are sourced or marked TODO-VERIFY
- [ ] At least 2 links in and at least 3 links out per new page
- [ ] No deleted URLs without a 301
- [ ] Summary of changes and the TODO-VERIFY list for a human
