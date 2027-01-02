# Group A FAQ verification report

- Review date: 2027-01-02
- Author: Kurma Prasad
- Status: All 176 Group A answers have recorded Approved / Published status, dated 2027-01-02.

## Scope

Reviewed all 176 draft answers in the five requested categories:

| Category | Draft answers |
| --- | ---: |
| Marketing technology | 35 |
| Marketing automation | 35 |
| CRM software | 36 |
| Customer engagement | 35 |
| Lead management | 35 |
| **Total** | **176** |

At the time of the original verification pass, no answer was approved or published. No author testing, credentials, or personal experience was added.

## Semrush reconciliation

All 78 source rows have a disposition. Final counts are 37 Included, 24 Merged, and 17 Excluded. The three previously unresolved rows are:

| CSV row | Query | Disposition | FAQ target | Volume | KD |
| ---: | --- | --- | --- | ---: | ---: |
| 12 | what crm integrates with dealer sales data | Included | `faq-crm-dealer-data-integration` | 210 | 12 |
| 29 | what is sonar for data integration platforms | Included | `faq-data-integration-sonar-code-analysis` | 90 | 10 |
| 56 | what is sonar for data integration platforms or etl tools | Merged | `faq-data-integration-sonar-code-analysis` | 50 | 20 |

The two FAQ IDs added when the library grew from 1,000 to 1,002 are `faq-crm-dealer-data-integration` and `faq-data-integration-sonar-code-analysis`. All 37 FAQ records carrying the Semrush source file were matched against the original 78-row CSV; their keywords, volumes, and available difficulty values match. Blank difficulty values remain blank. The three Semrush-attributed Group A entries are `faq-crm-software-territory-mapping-crm-data`, `faq-crm-dealer-data-integration`, and `faq-lead-management-salesforce-enrichment-vendors`.

## Corrections and qualifications

- **Marketing technology:** `faq-marketing-technology-suite-vs-specialist` now describes suite and specialist tradeoffs without treating either as the default winner. `faq-marketing-technology-small-team-stack` describes a practical set of jobs to cover and does not prescribe a universal tool count.
- **Marketing automation:**
  - `faq-marketing-automation-definition` now asks which tasks automation can perform. Its answer and links distinguish this narrower intent from the definition article and the implementation guide.
  - `faq-marketing-automation-abandoned-cart` qualifies recipient eligibility by platform and settings, and states Shopify's documented default without generalizing it to other platforms.
  - `faq-marketing-automation-re-engagement` no longer relies on opens alone as an inactivity signal; it accounts for privacy-related image downloads and avoids promising deliverability outcomes.
  - `faq-marketing-automation-data-requirements` ties required fields to the workflow and their completeness, freshness, and ownership.
  - `faq-marketing-automation-behavioral-vs-static` distinguishes a static audience from a behavioral trigger and qualifies platform behavior.
  - `faq-marketing-automation-ab-testing` qualifies availability by product and plan, and avoids implying that a useful split appears immediately.
  - `faq-marketing-automation-revenue-impact` distinguishes attributed revenue from incremental impact and removes an unsupported percentage example.
  - `faq-marketing-automation-control-group` ties holdout sizing to the baseline, effect to detect, and eligible volume; it excludes messages people need to receive.
  - `faq-marketing-automation-cost-drivers` treats prices and billing units as vendor and plan specific.
  - `faq-marketing-automation-small-business` describes bundled automation as a feature to check, not a capability every email platform provides.
- **CRM software:** `faq-crm-software-how-it-works` and `faq-crm-software-benefits` qualify capabilities and outcomes by product, configuration, adoption, and data quality. `faq-crm-software-types` presents CRM types as functional categories rather than fixed product classes. `faq-crm-software-implementation-steps` avoids an unsupported universal cause of implementation failure. `faq-crm-software-free-crm` qualifies free-plan limits. `faq-crm-software-data-model` identifies common objects while noting that models vary. `faq-crm-software-closed-lost` presents closed outcomes as a common setup, not a requirement. `faq-crm-software-adoption` qualifies email and calendar capture by product support and permission. `faq-crm-software-forecast-accuracy` explains that historical comparisons require a dated forecast snapshot or retained field history.
- **Lead management:** `faq-lead-management-salesforce-enrichment-vendors` distinguishes Salesforce packages from API-based solutions and avoids implying that a marketplace listing guarantees a direct integration. `faq-lead-management-lead-capture` qualifies consent requirements by jurisdiction and message type. `faq-lead-management-duplicate-submissions` treats email as one matching signal rather than proof of identity. `faq-lead-management-sql` notes that organizations define qualification stages differently. `faq-lead-management-disqualify` distinguishes poor fit from a lead that is simply not ready. `faq-lead-management-negative-scoring` separates message eligibility from score adjustment. `faq-lead-management-predictive-scoring` qualifies model behavior and calls out the risk of repeating historical bias. `faq-lead-management-evaluate-model` recommends comparing outcomes over a consistent follow-up period. `faq-lead-management-round-robin` describes count distribution without implying equal capacity or workload. `faq-lead-management-enrichment-timing` qualifies costs by provider and usage model.
- **Customer engagement:** All 35 answers were reviewed. No answer text or links needed correction in this pass.

## Internal links

Checked 170 inline answer links and 294 further-reading references across 89 unique routes against the production resource inventory. Every route resolves, and none points to an FAQ category route that is unpublished in production.

For `faq-marketing-automation-definition`, the inline link now points to the implementation guide rather than the definition article. The definition article and the ActiveCampaign review were removed from its further-reading links to reduce overlap. No other Group A internal links were added, changed, or removed.

## Evidence and manual author review

Primary documentation checked for claims that vary by platform or have privacy implications:

- [Apple Mail Privacy Protection](https://support.apple.com/en-au/guide/mail/mlhlp1205/mac)
- [Gmail sender guidelines](https://support.google.com/mail/answer/81126)
- [Shopify abandoned-checkout automation](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout)
- [HubSpot active and static lists](https://knowledge.hubspot.com/segments/create-active-or-static-lists)
- [HubSpot workflow enrollment triggers](https://knowledge.hubspot.com/workflows/set-your-workflow-enrollment-triggers)
- [HubSpot automated A/B email testing](https://knowledge.hubspot.com/workflows/automate-ab-emails-with-workflows)
- [Salesforce package installation](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/appexchange-install-installation.html)
- [Salesforce solution installation methods](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-install-apps.html)
- [Fortellis API directory](https://apidocs.fortellis.io/)
- [European Data Protection Board consent guidelines](https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en)

The prior review flagged time-sensitive or jurisdiction-dependent statements in `faq-marketing-automation-abandoned-cart`, `faq-marketing-automation-ab-testing`, `faq-marketing-automation-re-engagement`, `faq-lead-management-salesforce-enrichment-vendors`, `faq-lead-management-lead-capture`, `faq-crm-dealer-data-integration`, and `faq-crm-software-territory-mapping-crm-data`, as well as consent and preference guidance in `faq-customer-engagement-preference-center` and `faq-customer-engagement-consent-across-channels`. The answers were checked against their cited platform or privacy sources and are qualified where behavior depends on settings, vendors, or jurisdiction. These records have the same user-directed approval metadata as the rest of the FAQ library. Approval is not a claim of legal review or firsthand testing.

## Original pre-publication validation

- `node scripts/validate-faq-library.mjs --strict`: passed for all 1,002 FAQs, including all 176 Group A answers.
- `npm run build`: passed; generated 304 HTML routes.
- `npm test`: passed, 106 tests.
- Production FAQ output: `dist/faqs/index.html` only; no FAQ category directories were generated.
- Production sitemap: zero FAQ category URLs.
- FAQ status check at the time of this report's original pre-publication build: all 1,002 were Needs Review / Draft. The later publication update supersedes that state; current production verification is recorded in `implementation-progress.md`.

The test suite checks root `rss.xml` against the generated feed. For the test run, the generated `dist/rss.xml` was temporarily copied to the root path, then the pre-existing `rss.xml` worktree contents were restored exactly. The pre-existing sitemap was also preserved. No commit, push, or deployment was performed.
