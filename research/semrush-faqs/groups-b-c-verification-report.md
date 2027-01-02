# Groups B and C FAQ verification report

- Review date: 2027-01-02
- Author: Kurma Prasad
- Status: All 410 Group B and C answers have recorded Approved / Published status, dated 2027-01-02.

## Scope

Reviewed all 410 draft answers in the 12 requested categories.

| Group | Category | Draft answers |
| --- | --- | ---: |
| B | SEO | 34 |
| B | Email marketing | 34 |
| B | PPC advertising | 33 |
| B | Social media marketing | 33 |
| B | Content marketing | 33 |
| B | Conversion rate optimization | 33 |
| **Group B total** | | **200** |
| C | Marketing analytics | 35 |
| C | Google Analytics 4 | 35 |
| C | Marketing attribution | 35 |
| C | Marketing mix modeling | 35 |
| C | Incrementality testing | 35 |
| C | Marketing reporting | 35 |
| **Group C total** | | **210** |
| **Total** | | **410** |

At the time of the original verification pass, no FAQ was approved or published, removed, or given a new claim of firsthand testing.

## Findings and corrections

- Reviewed answers for factual and technical claims, direct openings, intent overlap with the site's longer guides, absolute language, unsupported figures, legal or privacy implications, and em dashes. No em dashes were present in these 410 answers.
- The current Google Analytics documentation supports the GA4 lookback values in `faq-google-analytics-4-lookback-window`: acquisition events default to 30 days, other key events to 90 days, and engaged-view key events use a 3-day setting. The selected lookback window also applies to session attribution.
- The Google Ads data-driven attribution page confirms that all conversion actions can use the model, while recommending at least 200 conversions and 2,000 ad interactions in 30 days to improve model performance. `faq-marketing-attribution-data-driven` correctly presents these as a recommendation, not an eligibility threshold.
- Google Ads documentation supports the view-through description in `faq-marketing-attribution-view-through`, including the separate reporting treatment for most campaign types and the usual increase in recorded view-through conversions with a longer window.
- Current HubSpot documentation confirms that its Empirical model replaced the U-shaped, W-shaped, J-shaped, and Inverse J-shaped models. Adobe's current documentation supports the cited attribution-weight examples and default time-decay half-life.
- Current official documentation supports the checked Google Search, GA4 data-retention and consent-modeling, Google Ads modeled-conversion and assisted-conversion, Meridian, and Salesforce Campaign Influence descriptions. Exact product settings and eligibility can change and are flagged for author recheck below.
- The marketing analytics and measurement answers distinguish attribution credit from causal lift. The incrementality and MMM answers describe estimates and assumptions rather than guarantees.

### Internal links

Checked 389 inline answer links and 589 further-reading references against the generated live-resource inventory. All 978 route references resolve. No answer contains a link to an FAQ category route, and no further-reading route was unresolved.

One misleading link label was corrected:

- `faq-ppc-advertising-conversion-actions`: changed “Google's conversion setup guidance” to “UTM campaign tracking guide.” The existing link pointed to MarTech Blog's UTM guide, not to Google's documentation. The relevant Google Ads documentation remains recorded as the FAQ's source.

No other internal links were added, removed, or changed. The checked links point to relevant supporting guides, comparisons, tools, or buying guides; no production FAQ category URLs were introduced.

## Semrush-sourced entries

These two Group B/C records are attributed to Semrush. Their Semrush metrics were not changed or independently inferred. Their exact Semrush metrics and search intent were rechecked against the reconciliation CSV. Both retain their recorded approval metadata; this does not represent software testing or a guarantee of performance.

- `faq-marketing-analytics-predictive-trend-data`
- `faq-marketing-reporting-automate-data-integration`

## Prior review flags and final checks

The prior review identified the following answers for closer source checks because they involve jurisdiction-specific guidance, changing platform settings, or vendor functionality. The current answers were rechecked and qualified as indicated; these are routine maintenance topics, not remaining publication blockers.

- **Legal, privacy, and permissions:** `faq-email-marketing-unsubscribe`, `faq-social-media-marketing-user-generated-content`, `faq-content-marketing-content-syndication`, `faq-google-analytics-4-consent-mode`, `faq-marketing-attribution-consent-privacy`, `faq-marketing-reporting-privacy-access`.
- **Search and platform behavior:** `faq-seo-ai-search-seo`, `faq-seo-schema-seo`, `faq-email-marketing-authentication`, `faq-google-analytics-4-lookback-window`, `faq-google-analytics-4-ga4-data-retention`, `faq-marketing-attribution-data-driven`, `faq-marketing-attribution-view-through`, `faq-marketing-attribution-modeled-conversions`, `faq-marketing-attribution-offline-conversions`, `faq-marketing-attribution-position-based`, `faq-marketing-attribution-b2b-long-cycles`, `faq-marketing-attribution-sourced-vs-influenced`, `faq-incrementality-testing-platform-lift`.
- **Semrush provenance:** `faq-marketing-analytics-predictive-trend-data`, `faq-marketing-reporting-automate-data-integration`.

The final follow-up corrected GA4 retention wording and Consent Mode scope, made the social-post reuse answer's copyright and advertising-disclosure sources explicit, and qualified the platform conversion-lift example to Google Ads eligibility and configuration. The 2027-01-02 approval metadata records the user's explicit authorization and is not a claim of legal review or firsthand testing.

## Primary sources checked

Official documentation was checked on 2027-01-02. The sources below were used to verify claims in the applicable answers; they do not constitute legal advice or product testing.

- [Google Search Essentials](https://developers.google.com/search/docs/essentials), [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), and [AI Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- [Gmail email sender guidelines](https://support.google.com/mail/answer/81126) and [Yahoo sender best practices](https://senders.yahooinc.com/best-practices/). Existing answers do not state Yahoo-specific numerical thresholds; Gmail requirements were not generalized to Yahoo.
- [GA4 attribution settings](https://support.google.com/analytics/answer/10597962), [key event lookback windows](https://support.google.com/analytics/answer/16291704), [engaged-view key events](https://support.google.com/analytics/answer/12846214), [data retention](https://support.google.com/analytics/answer/7667196), and [consent-mode behavioral modeling](https://support.google.com/analytics/answer/11161109).
- [Google Ads data-driven attribution](https://support.google.com/google-ads/answer/6394265), [attribution models](https://support.google.com/google-ads/answer/6259715), [attribution reports](https://support.google.com/google-ads/answer/1722023), [conversion windows](https://support.google.com/google-ads/answer/3123169), [view-through conversions](https://support.google.com/google-ads/answer/16542520), [modeled conversions](https://support.google.com/google-ads/answer/10081327), [offline conversion imports](https://support.google.com/google-ads/answer/2998031), and [Google Ads Experiments](https://support.google.com/google-ads/answer/16856494).
- [Meta Advertising Standards](https://transparency.meta.com/policies/ad-standards/), [Google Meridian](https://developers.google.com/meridian/mmm), [Adobe attribution components](https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/attribution/models), [HubSpot attribution reports](https://knowledge.hubspot.com/reports/create-attribution-reports), and [Salesforce CampaignInfluence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninfluence.html).
- [U.S. Copyright Office: What is Copyright?](https://www.copyright.gov/what-is-copyright/) and [FTC advertising and marketing guidance](https://www.ftc.gov/business-guidance/advertising-marketing), checked for the answer on reusing customer social posts.

## Original pre-publication validation

- `node scripts/validate-faq-library.mjs --strict`: passed for all 1,002 FAQ records, including the 410 reviewed drafts.
- `npm.cmd run build`: passed; Astro generated 304 HTML routes.
- Production FAQ output contains the hub only at `dist/faqs/index.html`; no FAQ category pages were generated.
- Production sitemap contains zero FAQ category URLs.
- `npm.cmd test`: passed, 106 tests.
- The historical pre-publication build checked all 1,002 records as Needs Review / Draft. This later approval and publication update is verified in `implementation-progress.md`.
- The build and test runs temporarily affected the root RSS feed through the existing postbuild/test setup. The original `rss.xml` and `public/sitemap.xml` were restored and their before/after SHA-256 hashes match.
- No commit, push, or deployment was performed. The later user-directed approval and publication state is documented in `implementation-progress.md`.
