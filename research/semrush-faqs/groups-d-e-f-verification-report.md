# Groups D, E, and F FAQ verification report

- Review date: 2027-01-02
- Author: Kurma Prasad
- Status: All 416 Group D, E, and F answers have recorded Approved / Published status, dated 2027-01-02.
- Scope: 416 answers across 14 categories

## Scope and category counts

| Group | Category | Draft answers |
| --- | --- | ---: |
| D | Customer data platforms | 33 |
| D | First-party data | 33 |
| D | Identity resolution | 33 |
| D | Consent management | 33 |
| D | Data governance | 34 |
| D | Data integrity | 34 |
| **Group D total** | | **200** |
| E | Programmatic advertising | 28 |
| E | Ad servers | 27 |
| E | Account-based marketing | 28 |
| E | Connected TV advertising | 27 |
| **Group E total** | | **110** |
| F | AI marketing | 25 |
| F | Marketing data engineering | 25 |
| F | Data warehouses | 25 |
| F | Data integration | 31 |
| **Group F total** | | **106** |
| **Total** | | **416** |

All 14 category source files were reviewed. The answers retain their narrow FAQ intent and direct openings. No answer text contains an em dash or is empty, and no answer links to a draft FAQ category.

## Corrections and qualifications

- `faq-data-integrity-hash`: removed the claim that every one-character change must produce a different digest. The answer now explains that collisions are possible, collision resistance is computational, and a matching digest is evidence only when the reference is trusted. Added the NIST collision-resistance source.
- `faq-data-integrity-physical-vs-logical` and `faq-data-integrity-cloud-responsibility`: narrowed the distinction between provider and customer duties. The AWS model is now described as AWS-specific, and the SaaS answer tells readers to check each provider's contract and recovery controls.
- `faq-data-quality-rules`: removed the unsupported illustrative 99 percent threshold and next-business-day service level. The example now directs teams to set a threshold and review expectation that they have actually agreed.
- `faq-data-retention-policy`: added the ICO's primary storage-limitation guidance and qualified anonymization so the answer does not imply that removing direct identifiers is always enough.
- `faq-column-level-lineage`: changed the source reference to AWS Glue Data Catalog's lineage documentation, which specifically describes column-level lineage.
- `faq-data-integration-customer`: replaced the blanket consent-sync statement with narrower guidance about carrying relevant preferences and suppression choices to systems that act on them.
- `faq-data-integration-real-time`: removed the implied universal seconds-or-minutes definition. The answer now says that the term has no universal threshold and that teams should set latency by workflow.
- `faq-data-integration-online-offline`: qualified matching and permission claims, replaced the blanket direction to collect consent with a direction to document the applicable basis and notices and honor relevant choices, and added Google's current enhanced-conversions documentation.
- `faq-data-engineering-incremental-models`: clarified that updating matched rows depends on adapter support and the selected dbt incremental strategy. Replaced the generic multi-day lookback recommendation with an appropriate, workload-specific window.
- `faq-data-engineering-ad-platform-restatements`: scoped Google's 24-to-48-hour reporting delay to some conversion data and directs readers to check the report and conversion type. The date attribution and delay are supported by current Google Ads documentation.
- `faq-data-integration-cloud`: corrected the Semrush search-intent field to blank, matching the blank value in CSV row 5. Search volume and keyword difficulty were not changed.

No author experience, software testing, endorsements, statistics, prices, or product results were invented during the original verification pass. That pass did not change FAQ editorial or publication status; the later user-directed approval is documented here and in `implementation-progress.md`.

## Semrush reconciliation

All 32 Semrush-sourced answers in these groups match their included CSV row for keyword, search intent, search volume, and keyword difficulty, including blank source values. The reconciliation helper reports no row or mapping errors. No Semrush volume or difficulty was edited.

The Semrush-sourced FAQ IDs checked were:

- **AI marketing:** `faq-ai-marketing-rag-data-sources`.
- **Data integrity:** `faq-data-integrity-meaning`, `faq-data-integrity-why`, `faq-data-integrity-security`, `faq-data-integrity-hash`, `faq-data-integrity-protect`, `faq-data-integrity-maintain`, `faq-data-integrity-ai-tools`.
- **Data integration:** `faq-data-integration-meaning`, `faq-data-integration-important`, `faq-data-integration-work`, `faq-data-integration-customer`, `faq-data-integration-data-mining`, `faq-data-integration-techniques`, `faq-data-integration-real-time`, `faq-data-integration-data-federation`, `faq-data-integration-database-integration`, `faq-data-integration-big-data`, `faq-data-integration-tools`, `faq-data-integration-best-platforms`, `faq-data-integration-cloud`, `faq-data-integration-oracle-data-integrator`, `faq-data-integration-azure-integration-services`, `faq-data-integration-informatica-idmc`, `faq-data-integration-sources`, `faq-data-integration-multiple-sources-safely`, `faq-data-integration-consistent-data-models`, `faq-data-integration-online-offline`, `faq-data-integration-downstream`, `faq-data-integration-project-problems`, `faq-data-integration-hidden-costs`, `faq-data-integration-sonar-code-analysis`.

Semrush attribution remains attached only to entries sourced from Semrush. The listed Semrush records retain their CSV keyword and metrics and have the same user-directed approval metadata as other answers; this is not a claim of testing or a guarantee.

## Internal links

Checked 1,041 inline and further-reading route references across 92 unique destinations using the production resource inventory. All references resolve. No route targets an unpublished FAQ category. No internal link was added, changed, or removed in this review.

## Primary sources checked

These sources were used for the claims that required regulatory, standards, platform, or vendor verification. They are not legal advice and do not represent product testing.

- **Privacy and consent:** [EDPB consent guidelines](https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en), [European Commission guidance on valid consent](https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/legal-grounds-processing-data/grounds-processing/when-consent-valid_en), [GDPR text at EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02016R0679-20160504), [CCPA statute from the California Privacy Protection Agency](https://cppa.ca.gov/regulations/pdf/ccpa_statute_eff_20260101.pdf), [Google Consent Mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode), and [IAB Tech Lab's Transparency and Consent Framework](https://iabtechlab.com/standards/gdpr-transparency-and-consent-framework/). The reviewed FAQ answers do not make specific Google Consent Mode or IAB TCF implementation claims.
- **NIST guidance:** [Collision resistance](https://csrc.nist.gov/glossary/term/Collision_resistance), [PII protection](https://csrc.nist.gov/pubs/sp/800/122/final), [Data Governance and Management Profile](https://www.nist.gov/privacy-framework/new-projects/data-governance-and-management-profile), and the [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf).
- **Data management and infrastructure:** [AWS shared responsibility model](https://aws.amazon.com/compliance/shared-responsibility-model/), [Amazon S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html), [AWS Glue DataBrew quality rules](https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html), [AWS Glue Data Catalog lineage](https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-what-is.html), [dbt incremental strategies](https://docs.getdbt.com/docs/build/incremental-strategy), [Apache Airflow backfill and task guidance](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html), [Microsoft Azure integration architecture](https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started), and the [UK ICO storage-limitation guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/storage-limitation/).
- **Advertising and product-specific claims:** [Google Ads conversion reporting](https://support.google.com/google-ads/answer/6270625?hl=en), [offline conversion imports](https://support.google.com/google-ads/answer/2998031), [enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840?hl=en), [SonarSource supported languages](https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/languages/overview), [Oracle Data Integrator documentation](https://docs.oracle.com/en/middleware/fusion-middleware/data-integrator/14.1.2/index.html), [Oracle data and application integration architecture](https://docs.oracle.com/en/solutions/data-application-integration-workloads/index.html), and [Salesforce's Informatica acquisition announcement](https://investor.salesforce.com/news/news-details/2025/Salesforce-Completes-Acquisition-of-Informatica/).
- **Advertising standards:** [IAB Tech Lab OpenRTB](https://iabtechlab.com/standards/openrtb/) and [VAST](https://iabtechlab.com/standards/vast/).

## Prior review flags and final checks

The following answers were flagged in the original verification pass for additional source checks because they concern jurisdiction-specific processing, identity matching, retention, advertising identity, or changing platform behavior. Their wording and cited sources were rechecked before the user-directed approval. Continue to recheck changing platform and regulatory information during routine maintenance; approval is not a claim of legal counsel review or software testing.

- **Consent and jurisdiction-specific processing:** `faq-consent-management-consent-vs-opt-out`, `faq-consent-management-consent-withdrawal`, `faq-consent-management-consent-website-cookies`, `faq-consent-management-consent-region-rules`, `faq-consent-management-consent-email`, `faq-consent-management-consent-sms`, `faq-consent-management-consent-analytics`, `faq-consent-management-consent-children`, and `faq-consent-management-consent-third-party-source`.
- **Identity, customer data, and privacy rights:** `faq-identity-resolution-hashed-identifiers`, `faq-identity-resolution-identity-purpose-limit`, `faq-identity-resolution-identity-opt-out`, `faq-customer-data-platforms-deletion-requests`, `faq-customer-data-platforms-cdp-compliance`, `faq-first-party-data-consent-vs-collection`, `faq-first-party-data-deletion-workflow`, `faq-data-engineering-personal-data-in-logs`, and `faq-data-warehouses-warehouse-pii`.
- **Retention, immutable storage, and opt-outs:** `faq-data-retention-policy`, `faq-data-integrity-immutable-storage`, `faq-data-integrity-cloud-responsibility`, and `faq-data-integrity-corrections-opt-outs`.
- **Advertising identity and data use:** `faq-programmatic-advertising-retargeting-data`, `faq-account-based-marketing-abm-data-privacy`, `faq-connected-tv-advertising-ctv-household-vs-person`, `faq-connected-tv-advertising-ctv-cross-device`, and `faq-connected-tv-advertising-ctv-privacy-review`.
- **Changing platform behavior:** `faq-data-engineering-ad-platform-restatements`, `faq-data-integration-online-offline`, `faq-data-integration-oracle-data-integrator`, `faq-data-integration-azure-integration-services`, `faq-data-integration-informatica-idmc`, `faq-data-integration-sonar-code-analysis`, `faq-data-engineering-incremental-models`, and `faq-data-quality-rules`.
- **Semrush provenance:** all 32 source-attributed records were rechecked against the CSV for query, category, volume, and difficulty; the reconciliation script performs exact comparisons, including blank metric values.

The final follow-up adds the IAB CTV measurement guide to the household, cross-device, and CTV privacy answers; the nine consent FAQ identifiers above are written in their exact category-prefixed form. The user-directed approval applies to all 1,002 FAQs and does not assert independent legal review, personal testing, or first-hand research.

These were maintenance flags for editorial judgment or future source rechecks. They do not negate the recorded approval, and approval does not mean the answers received legal review or personal software testing.
