import { editorialFaq, source, sources, type FAQ } from "../model.ts";

const local = {
  nistDgm: source("Data Governance and Management (DGM) Profile", "https://www.nist.gov/privacy-framework/new-projects/data-governance-and-management-profile", "NIST"),
  dataMesh: source("Data Mesh Principles and Logical Architecture", "https://martinfowler.com/articles/data-mesh-principles.html", "Martin Fowler"),
  glueCatalog: source("Data discovery and cataloging in AWS Glue", "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html", "Amazon Web Services"),
  glueLineage: source("What is data lineage in the AWS Glue Data Catalog?", "https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-what-is.html", "Amazon Web Services", "2027-01-02"),
  googleLineage: source("About data lineage", "https://docs.cloud.google.com/knowledge-catalog/docs/about-data-lineage", "Google Cloud"),
  googleDataQuality: source("Use auto data quality", "https://docs.cloud.google.com/knowledge-catalog/docs/use-auto-data-quality", "Google Cloud"),
  databrewRules: source("Validating data quality in AWS Glue DataBrew", "https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html", "Amazon Web Services"),
  icoRetention: source("Principle (e): Storage limitation", "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/storage-limitation/", "Information Commissioner's Office", "2027-01-02"),
  leastPrivilege: source("Least privilege", "https://csrc.nist.gov/glossary/term/least_privilege", "NIST CSRC")
};

const faqs: FAQ[] = [
  editorialFaq({
    id: "faq-data-governance", category: "data-governance", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is data governance?",
    answer: "Data governance is the set of decision rights, responsibilities, policies and controls that guide how data is defined, accessed, protected and used. It names who can approve a definition, grant access or accept a risk, and it gives people a route to escalate a conflict.\n\nA practical test is whether a specific question has an owner. If nobody can say who approves a new lead source value in the CRM, that decision is ungoverned. Governance does not require a large committee or a new tool; a small team can begin with one data use, a named owner and a written rule. The [data governance guide](/blog/what-is-data-governance/) explains the operating model, and the [customer data management guide](/blog/customer-data-management/) shows how it applies to customer records.",
    articles: ["/blog/what-is-data-governance/", "/blog/customer-data-management/", "/blog/crm-database-guide/", "/blog/martech-stack-audit-checklist/"],
    related: ["data-integrity", "data-integration", "consent-management"],
    sources: [sources.nistPrivacy]
  }),
  editorialFaq({
    id: "faq-data-governance-vs-data-management", category: "data-governance", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What is the difference between data governance and data management?",
    answer: "Data governance sets the rules and decides who is accountable for them; data management does the work that applies those rules. Governance might state that only the lifecycle team can export customer email addresses and that inactive leads are reviewed after a defined period. Data management then configures the access role, builds the review job and fixes records that fail.\n\nThe two overlap in daily work, and one person can do both. The distinction helps when something breaks: a failed export is a management problem, while a dispute about whether the export should exist is a governance decision. The [data governance guide](/blog/what-is-data-governance/) and the [customer data management guide](/blog/customer-data-management/) cover each side.",
    articles: ["/blog/what-is-data-governance/", "/blog/customer-data-management/"],
    related: ["data-warehouses", "marketing-data-engineering"]
  }),
  editorialFaq({
    id: "faq-data-governance-marketing-reasons", category: "data-governance", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "Why do marketing teams need data governance?",
    answer: "Marketing teams often copy customer data into several tools at once, so one unclear rule can spread to email, ads, CRM and reporting together. Governance gives those copies a shared definition, an owner and a permitted use.\n\nTypical symptoms of missing governance are two dashboards that disagree on lead counts, an audience export that includes people who opted out, and a lifecycle stage field that each team edits differently. Each is a decision problem before it is a tooling problem. Begin with the data use that carries the most risk, such as paid media audiences built from CRM records, and agree who approves the source, fields and exclusions. The [martech stack audit checklist](/blog/martech-stack-audit-checklist/) helps find where customer data is copied.",
    articles: ["/blog/martech-stack-audit-checklist/", "/blog/what-is-data-governance/"],
    related: ["marketing-technology", "consent-management", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-data-governance-framework", category: "data-governance", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What does a data governance framework include?",
    answer: "A workable framework covers roles, decision rights, policies, standards, controls and a process for exceptions. Roles say who owns, stewards and implements data. Policies state the intent, such as limiting access to sensitive fields, while controls are the mechanisms that enforce them, such as a permission set or a validation rule.\n\nThe framework also needs evidence that a control ran, and an exception process in which every exception has an owner and an expiry date. Without evidence, a policy is a document nobody can audit. The [data governance guide](/blog/what-is-data-governance/) suggests recording each decision with its owner, control, evidence, exception and review date. Keep the first version small enough to apply to one real data use before extending it across the stack.",
    articles: ["/blog/what-is-data-governance/", "/blog/martech-stack-guide/"],
    related: ["data-integrity", "marketing-technology"]
  }),
  editorialFaq({
    id: "faq-data-governance-privacy-security", category: "data-governance", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "How does data governance relate to privacy and security?",
    answer: "Governance decides how data may be used and who is accountable, while privacy and security are risk areas those decisions must respect. Privacy asks whether a use is appropriate for the people the data describes; security protects data from unauthorized access, change or loss. NIST is developing a Data Governance and Management Profile because many organizations treat governance as the starting point for managing privacy risk while using data.\n\nIn marketing, governance assigns the owner who decides whether purchase history may feed ad audiences, privacy staff advise whether that use matches the notice and permissions, and security staff set access and encryption controls. A policy that skips one of the three tends to leave a gap. The [GDPR and CCPA marketing compliance guide](/blog/gdpr-ccpa-marketing-compliance/) covers the legal questions to raise.",
    articles: ["/blog/gdpr-ccpa-marketing-compliance/", "/blog/what-is-data-governance/"],
    related: ["consent-management", "data-integrity", "first-party-data"],
    sources: [local.nistDgm, sources.nistPrivacy]
  }),
  editorialFaq({
    id: "faq-data-governance-data-mesh", category: "data-governance", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "How does governance work in a data mesh?",
    answer: "A data mesh uses federated governance: business domains own and publish their data products, while shared rules cover issues that cross domain boundaries. Those shared rules typically address identity, security classification, retention, interoperability and naming. Federated governance does not mean each team decides everything for itself.\n\nFor marketing data, a shared steward may still be needed for definitions such as account identifiers or suppression status, because sales, privacy and analytics consumers can be harmed by incompatible versions. Decide which rules are mandatory, who approves exceptions and how compliance is checked in each domain. The [data mesh guide](/blog/what-is-a-data-mesh/) explains the four principles and the coordination cost.",
    articles: ["/blog/what-is-a-data-mesh/", "/blog/composable-and-headless-martech/"],
    related: ["data-warehouses", "marketing-data-engineering"],
    sources: [local.dataMesh]
  }),
  editorialFaq({
    id: "faq-data-governance-roles", category: "data-governance", subtopic: "Roles and ownership", origin: "Authoritative documentation",
    question: "Who should own marketing data governance?",
    answer: "A named business owner should be accountable for each marketing data domain, such as leads, campaign data or consent records, supported by the people who operate, secure and use that data. Ownership belongs with the person who can accept the risk of a decision, not automatically with whoever administers the tool.\n\nA common split is an owner who approves definitions and access, a steward who maintains definitions and quality rules, an administrator or engineer who implements controls, and privacy or security staff who advise. For example, a demand generation lead might own lead source values while marketing operations stewards them in the CRM. Write down who approves access or changes and how conflicts escalate. The [data governance guide](/blog/what-is-data-governance/) and the [CRM implementation checklist](/blog/crm-implementation-checklist/) show where these roles appear.",
    articles: ["/blog/what-is-data-governance/", "/blog/customer-data-management/", "/blog/crm-implementation-checklist/", "/blog/martech-vendor-evaluation/"],
    related: ["data-integrity", "consent-management", "marketing-reporting"],
    sources: [sources.nistPrivacy]
  }),
  editorialFaq({
    id: "faq-data-owner-vs-data-steward", category: "data-governance", subtopic: "Roles and ownership", origin: "MarTech Blog content",
    question: "What is the difference between a data owner and a data steward?",
    answer: "A data owner is accountable for decisions about a dataset, such as who may use it and which risks are acceptable. A data steward maintains the definitions, quality rules and documentation that put those decisions into practice day to day.\n\nIn a CRM, the owner of lead data might be the head of demand generation, who approves a new lifecycle stage. The steward, often in marketing operations, writes the stage definition, maintains the picklist values and reviews records that fail validation. One person can hold both roles on a small team, but the accountability should still be written down so access requests and disputes have a clear decision maker. The [data governance guide](/blog/what-is-data-governance/) describes both roles.",
    articles: ["/blog/what-is-data-governance/", "/blog/crm-manager-role/"],
    related: ["crm-software", "data-integrity"]
  }),
  editorialFaq({
    id: "faq-data-definition-disputes", category: "data-governance", subtopic: "Roles and ownership", origin: "MarTech Blog content",
    question: "Who decides when two teams define the same metric differently?",
    answer: "The owner of the business decision that the metric supports should decide, after hearing from the teams that use it. If marketing counts a lead at form submission and sales counts it after qualification, the owner of the funnel definitions chooses the official meaning or approves two separately named metrics.\n\nRecord the outcome in a glossary or catalog with the definition, calculation, source fields, owner and effective date. Renaming the other version (for example, to raw form submissions) is often safer than deleting it, because some reports may still depend on it. Count unresolved conflicts as a governance measure. The [marketing KPIs guide](/blog/marketing-kpis/) shows why shared definitions matter, and the [data catalog guide](/blog/what-is-a-data-catalog/) covers where to publish them.",
    articles: ["/blog/marketing-kpis/", "/blog/what-is-a-data-catalog/", "/blog/what-is-data-governance/"],
    related: ["marketing-reporting", "marketing-analytics", "lead-management"]
  }),
  editorialFaq({
    id: "faq-data-governance-decision-record", category: "data-governance", subtopic: "Roles and ownership", origin: "MarTech Blog content",
    question: "What should a data governance decision record include?",
    answer: "A decision record should state the decision, the accountable owner, the control that enforces it, the evidence that the control works, any approved exception and the next review date. Those six fields turn a policy statement into something a person can check.\n\nFor example, a decision that only consented contacts enter paid media audiences would name the lifecycle marketing owner, point to the consent filter on the audience as the control, keep a monthly export sample as evidence, list each exception with an expiry date, and schedule a review for when the consent model changes. Store records where the people who build audiences and reports can find them, such as a catalog or shared wiki. The [data governance guide](/blog/what-is-data-governance/) uses the same structure.",
    articles: ["/blog/what-is-data-governance/", "/blog/what-is-a-data-catalog/"],
    related: ["consent-management", "marketing-technology"]
  }),
  editorialFaq({
    id: "faq-data-catalog", category: "data-governance", subtopic: "Definitions and metadata", origin: "Authoritative documentation",
    question: "What is a data catalog?",
    answer: "A data catalog is a searchable inventory of metadata that helps people find data assets and understand what they mean, where they come from and who owns them. AWS describes its Glue Data Catalog as recording technical metadata, such as location and schema, and connecting it to business context such as glossary terms.\n\nFor a marketing team, a useful entry for a campaign performance table lists its owner, refresh schedule, grain, source systems, approved uses and known limits. A catalog holds metadata rather than the records themselves, and being able to find an asset does not grant permission to use it. The [data catalog guide](/blog/what-is-a-data-catalog/) explains the fields an entry needs and the states it can move through.",
    articles: ["/blog/what-is-a-data-catalog/", "/blog/what-is-a-data-warehouse/"],
    related: ["data-warehouses", "marketing-data-engineering"],
    sources: [local.glueCatalog]
  }),
  editorialFaq({
    id: "faq-data-catalog-vs-data-dictionary", category: "data-governance", subtopic: "Definitions and metadata", origin: "MarTech Blog content",
    question: "How is a data catalog different from a data dictionary or business glossary?",
    answer: "A data dictionary defines the fields in a specific dataset, including type, allowed values and meaning. A business glossary defines business terms, such as qualified lead or active customer, independent of any one table. A data catalog is the wider inventory that can hold both, plus discovery, ownership, lineage and usage context across many assets.\n\nA small team can start with a dictionary for its CRM and a short glossary of funnel terms. A catalog earns its cost when people regularly cannot find the right table, do not know who owns it, or confuse two assets that look alike. Link each glossary term to the fields that implement it, so a reader can see which field represents an MQL. The [data catalog guide](/blog/what-is-a-data-catalog/) covers the distinction.",
    articles: ["/blog/what-is-a-data-catalog/", "/blog/crm-database-guide/"],
    related: ["crm-software", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-data-catalog-first-assets", category: "data-governance", subtopic: "Definitions and metadata", origin: "MarTech Blog content",
    question: "Which data assets should you catalog first?",
    answer: "Catalog first the assets that are used often, carry the most risk or have unclear ownership. In marketing, that often means CRM contact and lead objects, consent and suppression tables, the campaign tables behind executive reports, and audience feeds sent to ad platforms.\n\nCataloging every table at once tends to produce thin entries that nobody maintains. A short list of well documented assets, each with an owner, definition, refresh pattern and approved use, gives people a reason to search the catalog before asking a colleague. Mark entries as draft, reviewed, deprecated or restricted so readers know how far to trust them. The [data catalog guide](/blog/what-is-a-data-catalog/) recommends this risk-first order.",
    articles: ["/blog/what-is-a-data-catalog/", "/blog/martech-stack-audit-checklist/"],
    related: ["data-warehouses", "consent-management"]
  }),
  editorialFaq({
    id: "faq-data-lineage", category: "data-governance", subtopic: "Definitions and metadata", origin: "Authoritative documentation",
    question: "What is data lineage?",
    answer: "Data lineage records where data comes from, how it is transformed and where it moves. Google Cloud's documentation describes lineage as a way to verify trusted sources, trace errors to their root cause, assess the downstream impact of a change and support compliance.\n\nLineage can be captured at several levels: dataset, column, individual run or event, and business definition. A marketing example is tracing the pipeline revenue figure in a board report back through a warehouse model to the CRM opportunity amount and the currency conversion step. A lineage graph shows connections; it does not prove the values are accurate, and manually documented links can be incomplete. The [data lineage guide](/blog/what-is-data-lineage/) explains how to label those gaps.",
    articles: ["/blog/what-is-data-lineage/", "/blog/what-is-a-data-pipeline/"],
    related: ["marketing-data-engineering", "data-integrity", "marketing-reporting"],
    sources: [local.googleLineage]
  }),
  editorialFaq({
    id: "faq-data-lineage-incident", category: "data-governance", subtopic: "Definitions and metadata", origin: "MarTech Blog content",
    question: "How do you use data lineage when a report looks wrong?",
    answer: "Trace backward from the wrong number to find where it could have changed, then trace forward from the suspected cause to see what else it touches. Backward tracing narrows the search; forward tracing tells you which other reports, audiences or models need a warning.\n\nFor example, if weekly MQLs drop sharply in a dashboard, follow the metric to its warehouse model, then to the CRM field and the form or workflow that sets it. Check each step for a recent change, a failed run or an edited filter. Once the cause is found, use the forward view to alert owners of downstream assets, such as a scoring model that reads the same field, and fix the cause at its source. The [data lineage guide](/blog/what-is-data-lineage/) covers both directions.",
    articles: ["/blog/what-is-data-lineage/", "/blog/what-is-data-observability/"],
    related: ["marketing-reporting", "marketing-data-engineering"],
    sources: [local.googleLineage]
  }),
  editorialFaq({
    id: "faq-column-level-lineage", category: "data-governance", subtopic: "Definitions and metadata", origin: "Authoritative documentation",
    question: "When do you need column-level lineage instead of table-level lineage?",
    answer: "Column-level lineage is worth the extra effort when a decision depends on a specific field, such as a sensitive attribute, a revenue amount or a consent flag. Table-level lineage shows that one table feeds another; column-level lineage shows which source columns produce each output column. AWS Glue Data Catalog, for example, records the source columns behind each output column where that information is available.\n\nA practical case is a plan to remove or rename a CRM field. Table-level lineage only shows that many models read the contact table, while column-level lineage shows which few actually use that field. It also shows where personal data such as email or phone number travels. Start with the fields that carry privacy or financial risk. The [data lineage guide](/blog/what-is-data-lineage/) explains each level.",
    articles: ["/blog/what-is-data-lineage/", "/blog/crm-database-guide/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [local.glueLineage]
  }),
  editorialFaq({
    id: "faq-data-quality-dimensions", category: "data-governance", subtopic: "Data quality", origin: "Authoritative documentation",
    question: "How can a team assess data quality?",
    answer: "Assess data against its intended use by writing checks for dimensions such as completeness, validity, consistency, uniqueness and timeliness, then setting thresholds with the data owner. Google Cloud's auto data quality scans, for example, measure completeness, validity and consistency with built-in or custom SQL rules.\n\nEach dimension has a limit. A complete phone field can still hold wrong numbers, and a valid country code can still be out of date. For a lead table, you might check that email is present, matches an expected pattern, is unique per contact and was updated recently, then sample records against a trusted source to test accuracy. Track exceptions and how long they take to resolve. The [data quality guide](/blog/what-is-data-quality/) explains each dimension and its limits.",
    articles: ["/blog/what-is-data-quality/", "/blog/customer-data-management/", "/blog/crm-database-guide/", "/blog/crm-analytics/"],
    related: ["data-integrity", "marketing-reporting", "data-integration"],
    sources: [sources.nistIntegrity, local.googleDataQuality]
  }),
  editorialFaq({
    id: "faq-data-quality-rules", category: "data-governance", subtopic: "Data quality", origin: "Authoritative documentation",
    question: "How do you write a data quality rule?",
    answer: "A data quality rule compares a measurable property of the data with an expected value. AWS Glue DataBrew gives examples such as a value falling within a range or the share of missing values in a column staying under a stated threshold, and it groups rules into rulesets that fail when a rule's criteria are not met.\n\nWrite each rule with the field, condition, threshold, owner and action on failure. For example, a rule might require lead_source to match the approved picklist, with failures sent to the marketing operations steward for review under the team's agreed service level. Keep one ruleset that blocks unusable data and another that flags records for cleanup. The [data quality guide](/blog/what-is-data-quality/) covers which rules matter most.",
    articles: ["/blog/what-is-data-quality/", "/blog/lead-routing-and-enrichment/"],
    related: ["data-integrity", "marketing-data-engineering"],
    sources: [local.databrewRules]
  }),
  editorialFaq({
    id: "faq-data-completeness-vs-accuracy", category: "data-governance", subtopic: "Data quality", origin: "MarTech Blog content",
    question: "Why can a field be complete but still inaccurate?",
    answer: "Completeness only checks that a value is present, while accuracy checks whether the value matches reality. A required job title field will be fully populated if a form forces an answer, yet visitors may type placeholder text or pick the first option in the list.\n\nTo test accuracy, compare a sample with a trusted reference such as sales notes, an order system or a verified enrichment source. Keep the sample small enough to review by hand and repeat it on a schedule. Required fields can lower accuracy when people do not know the answer, so ask whether a value is needed at collection time or can be added later from a better source. The [data quality guide](/blog/what-is-data-quality/) lists the limits of each dimension.",
    articles: ["/blog/what-is-data-quality/", "/blog/crm-database-guide/"],
    related: ["data-integrity", "lead-management"]
  }),
  editorialFaq({
    id: "faq-data-quality-thresholds", category: "data-governance", subtopic: "Data quality", origin: "MarTech Blog content",
    question: "How do you set acceptable thresholds for data quality?",
    answer: "Set each threshold from the consequence of failure for a specific use, not from one target applied to every field. A missing industry value may be tolerable in a newsletter segment but unacceptable in a territory rule that assigns accounts to sales reps.\n\nMeasure the current pass rate first, then agree with the data owner what level the use needs and what happens below it: a warning, a paused sync or a manual review. Revisit thresholds when the use changes. A single universal quality score hides these differences, which is why the [data governance guide](/blog/what-is-data-governance/) lists it as a common mistake. The [data quality guide](/blog/what-is-data-quality/) explains how to tie rules to decisions.",
    articles: ["/blog/what-is-data-governance/", "/blog/what-is-data-quality/"],
    related: ["data-integrity", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-data-quality-prioritization", category: "data-governance", subtopic: "Data quality", origin: "MarTech Blog content",
    question: "Which data quality problems should you fix first?",
    answer: "Fix first the problems with the worst consequence for a real decision, the widest scope and the highest frequency, and give extra weight to errors that are hard to detect. A duplicate contact that receives two emails is an irritation; a broken consent field that lets suppressed people into an ad audience creates legal and trust risk.\n\nA simple scoring sheet can rate each issue on consequence, the number of records or reports affected, how often it recurs and how likely it is to be noticed. Review the list with the owners of the affected uses so the order reflects business impact rather than whichever problem is most visible. The [data quality guide](/blog/what-is-data-quality/) describes this prioritization.",
    articles: ["/blog/what-is-data-quality/", "/blog/customer-data-management/"],
    related: ["data-integrity", "consent-management"]
  }),
  editorialFaq({
    id: "faq-data-quality-root-cause", category: "data-governance", subtopic: "Data quality", origin: "MarTech Blog content",
    question: "Should you fix data quality errors at the source or downstream?",
    answer: "Correct the cause at the source whenever you can, and treat downstream corrections as temporary fixes with an owner and an end date. A cleanup rule inside a dashboard hides the problem in one report while the CRM, email platform and ad audiences keep receiving the bad value.\n\nFor example, if state values arrive as both CA and California, change the form field to a picklist and correct existing records, rather than mapping the variants in every report. When the source cannot change quickly, note the downstream fix in the catalog so others know it exists, and log a defect with the rule, affected population, first seen date, owner, consumers and resolution. The [data quality guide](/blog/what-is-data-quality/) recommends this defect record.",
    articles: ["/blog/what-is-data-quality/", "/blog/what-is-a-data-catalog/"],
    related: ["data-integrity", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-enriched-data-governance", category: "data-governance", subtopic: "Data quality", origin: "MarTech Blog content",
    question: "How should you govern data bought from enrichment providers?",
    answer: "Treat enriched fields as a separate source with their own provenance, refresh date and permitted use, rather than blending them into fields people supplied. Store which provider supplied a value and when, so a reader can tell whether company size came from the prospect, a sales rep or a vendor.\n\nBefore buying, confirm the contract terms for storage, reuse and deletion, and check whether the data may be used for each planned purpose, such as routing, scoring or ad targeting. Set a refresh or expiry rule, because firmographic and contact data goes stale. When enriched and self-reported values conflict, the owner decides which takes priority for each use. The [lead routing and enrichment guide](/blog/lead-routing-and-enrichment/) and the [data quality guide](/blog/what-is-data-quality/) cover provenance.",
    articles: ["/blog/lead-routing-and-enrichment/", "/blog/what-is-data-quality/"],
    related: ["lead-management", "data-integrity"]
  }),
  editorialFaq({
    id: "faq-data-classification", category: "data-governance", subtopic: "Policies, access and retention", origin: "MarTech Blog content",
    question: "How should you classify marketing data by sensitivity?",
    answer: "Classify data by the harm that would follow if it were exposed, misused or altered, and attach handling rules to each class. A simple scheme might separate public content, internal business data, personal data such as names and email addresses, and categories that law or contract treats with extra care, such as health information.\n\nClassify at the field level where possible, because one table can mix low and high risk columns. A form response table may hold a harmless product interest field next to a free-text comment containing personal details. Map each class to concrete controls: who can access it, whether it can be exported, where it may be sent and how long it is kept. Inferred fields, such as a predicted interest segment, can still relate to a person. The [customer data management guide](/blog/customer-data-management/) describes common data types and their sensitivity.",
    articles: ["/blog/customer-data-management/", "/blog/what-is-data-governance/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["consent-management", "first-party-data", "data-warehouses"]
  }),
  editorialFaq({
    id: "faq-data-access-reviews", category: "data-governance", subtopic: "Policies, access and retention", origin: "Authoritative documentation",
    question: "How should you review who has access to customer data?",
    answer: "Review access on a schedule by comparing each person's permissions with what their current role needs, and remove anything beyond that. NIST defines least privilege as restricting users' access to the minimum necessary to accomplish assigned tasks.\n\nFor marketing systems, check admin rights in the CRM, export permissions in the email platform, API keys used by integrations and logins held by agencies or contractors. Ask each data owner to confirm or revoke access, rather than having administrators approve their own list, and record the date, reviewer and changes as evidence. Departures and role changes should trigger an immediate review instead of waiting for the next cycle. The [data governance guide](/blog/what-is-data-governance/) lists access review completion as a governance measure.",
    articles: ["/blog/what-is-data-governance/", "/blog/crm-implementation-checklist/"],
    related: ["data-warehouses", "crm-software", "data-integrity"],
    sources: [local.leastPrivilege]
  }),
  editorialFaq({
    id: "faq-data-retention-policy", category: "data-governance", subtopic: "Policies, access and retention", origin: "MarTech Blog content",
    question: "What should a data retention policy cover for marketing data?",
    answer: "A retention policy should state, for each category of data, how long it is kept, why that period is needed, what happens at the end of it and who owns the decision. Marketing categories often include unconverted leads, engagement events, form submissions, support conversations and exported audience files.\n\nDefine periods by purpose, jurisdiction and applicable obligations, and ask privacy counsel to confirm them; the UK ICO, for example, says the UK GDPR does not set a fixed period for each type of data. The end action can be deletion or, where the result is no longer identifiable under the applicable rules, anonymization or aggregation. Include copies in spreadsheets, ad platforms and warehouse snapshots. An opt-out may require keeping a minimal suppression record so the person is not re-imported. The [customer data management guide](/blog/customer-data-management/) and the [GDPR and CCPA marketing compliance guide](/blog/gdpr-ccpa-marketing-compliance/) cover these points.",
    articles: ["/blog/customer-data-management/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["consent-management", "data-warehouses", "first-party-data"],
    sources: [local.icoRetention]
  }),
  editorialFaq({
    id: "faq-data-inventory", category: "data-governance", subtopic: "Policies, access and retention", origin: "MarTech Blog content",
    question: "How do you build an inventory of where customer data is stored?",
    answer: "Begin with the systems that collect customer data and follow each flow to every tool, file and team that receives a copy. For each location, record the data categories, source, owner, purpose, who can access it and how long it is kept.\n\nMarketing inventories often miss form tools, webinar platforms, enrichment vendors, spreadsheet exports and audience files uploaded to ad platforms. Integration settings, API keys and export logs in the CRM and email platform help reveal flows nobody documented. Include derived fields, such as predicted segments, because they can still relate to a person. Keep the inventory in a format that is updated whenever a tool is added or removed. The [martech stack audit checklist](/blog/martech-stack-audit-checklist/) and the [GDPR and CCPA marketing compliance guide](/blog/gdpr-ccpa-marketing-compliance/) help map these flows.",
    articles: ["/blog/martech-stack-audit-checklist/", "/blog/gdpr-ccpa-marketing-compliance/", "/blog/customer-data-integration/"],
    related: ["marketing-technology", "consent-management", "data-integration"]
  }),
  editorialFaq({
    id: "faq-data-change-management", category: "data-governance", subtopic: "Policies, access and retention", origin: "MarTech Blog content",
    question: "How should you manage changes to shared fields and definitions?",
    answer: "Require a short change request for any field, picklist value or definition that other teams depend on, and check lineage for downstream use before approving it. The request should state what changes, why, who approved it, which reports, audiences or integrations are affected and when the change takes effect.\n\nRenaming a lifecycle stage in the CRM, for instance, can break workflow triggers, sync mappings and dashboard filters that match on the old label. Notify the owners of affected assets ahead of the change, test in a sandbox where possible, and keep the old value mapped for a transition period if historical reporting needs it. Log the change in the catalog so later readers understand why numbers shifted. The [data lineage guide](/blog/what-is-data-lineage/) explains impact analysis.",
    articles: ["/blog/what-is-data-lineage/", "/blog/crm-workflow-automation/"],
    related: ["crm-software", "marketing-data-engineering", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-data-downstream-copies", category: "data-governance", subtopic: "Policies, access and retention", origin: "MarTech Blog content",
    question: "How do you keep governance rules in force when data is copied to other tools?",
    answer: "Attach the rules to each data flow, not only to the source system. When customer data is synced to an email platform, ad audience or spreadsheet, the copy needs the same purpose limits, access controls, suppression and deletion handling as the original, or it becomes an ungoverned version.\n\nFor each sync, record the fields sent, the filter applied, the destination owner, how updates and deletions propagate and how long the destination keeps the data. Check periodically that suppressed or deleted contacts have also left the destination. Spreadsheet exports need extra attention because they rarely update. The [data governance guide](/blog/what-is-data-governance/) lists ignored downstream copies as a common mistake, and the [reverse ETL and data clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) covers warehouse-to-tool syncs.",
    articles: ["/blog/what-is-data-governance/", "/blog/reverse-etl-and-data-clean-rooms/"],
    related: ["data-integration", "consent-management", "marketing-data-engineering"]
  }),
  editorialFaq({
    id: "faq-data-governance-first-steps", category: "data-governance", subtopic: "Programs and measurement", origin: "MarTech Blog content",
    question: "How do you start a data governance program?",
    answer: "Start with one data use that has a real owner and a known risk, rather than a company-wide policy document. Good first candidates in marketing include the audience feed to paid media, the lead lifecycle definitions behind pipeline reporting, or consent status in the email platform.\n\nFor that use, name the owner and steward, write the key definitions, record the main decisions with their controls and evidence, and set a review date. Run it for one cycle, fix what proved unworkable, then add the next use. This builds a working pattern before anyone writes a long charter. The [data governance guide](/blog/what-is-data-governance/) describes this starting point, and the [martech stack audit checklist](/blog/martech-stack-audit-checklist/) helps show where risk is highest.",
    articles: ["/blog/what-is-data-governance/", "/blog/martech-stack-audit-checklist/"],
    related: ["marketing-technology", "consent-management"]
  }),
  editorialFaq({
    id: "faq-data-governance-metrics", category: "data-governance", subtopic: "Programs and measurement", origin: "MarTech Blog content",
    question: "How do you measure whether data governance is working?",
    answer: "Measure governance by whether decisions are owned and controls are followed, not by the number of policies written. Useful measures include the share of important assets with a named owner, the time to resolve data issues, completion of scheduled access reviews, open retention exceptions and unresolved definition conflicts.\n\nPair those with outcome checks for specific uses, such as the share of audience exports that pass a consent filter test, or how often executive reports need restating. Define the denominator for each measure so teams improve the control rather than the score. Report trends by area instead of one composite number, which can hide a failing area behind good ones. The [data governance guide](/blog/what-is-data-governance/) lists these measures, and the [marketing KPIs guide](/blog/marketing-kpis/) covers metric design.",
    articles: ["/blog/what-is-data-governance/", "/blog/marketing-kpis/"],
    related: ["marketing-reporting", "marketing-analytics"]
  }),
  editorialFaq({
    id: "faq-data-governance-mistakes", category: "data-governance", subtopic: "Programs and measurement", origin: "MarTech Blog content",
    question: "What are common data governance mistakes?",
    answer: "Common mistakes include writing a policy without a control that enforces it, forming a committee with no authority to decide, applying one universal quality score to every use, and ignoring copies of data in downstream tools. Each produces documents that look complete while actual data use stays the same.\n\nOther problems include giving ownership to whoever administers the software rather than the person accountable for the outcome, launching too many policies at once, and treating catalog visibility as permission to use data. A quick check is to pick one policy and ask who owns it, which control applies and what evidence shows it ran last month. The [data governance guide](/blog/what-is-data-governance/) covers these mistakes in more detail.",
    articles: ["/blog/what-is-data-governance/", "/blog/what-is-a-data-catalog/"],
    related: ["data-integrity", "marketing-technology"]
  }),
  editorialFaq({
    id: "faq-data-governance-small-teams", category: "data-governance", subtopic: "Programs and measurement", origin: "MarTech Blog content",
    question: "Does a small marketing team need a data governance committee?",
    answer: "A small team usually does not need a formal committee, but it still needs named owners, written definitions and a way to settle disputes. A short monthly review between marketing operations, the CRM administrator and whoever handles privacy questions can do what a committee would.\n\nFocus on the few decisions with the most risk: who can export customer data, how consent and suppression are applied, and what the core funnel stages mean. Keep decision records in a shared document. A committee becomes useful when several departments share data and disagreements need a group with authority to resolve them; without that authority it adds meetings without changing decisions. The [data governance guide](/blog/what-is-data-governance/) notes that small teams can start without one.",
    articles: ["/blog/what-is-data-governance/", "/blog/crm-database-guide/"],
    related: ["marketing-technology", "crm-software"]
  }),
  editorialFaq({
    id: "faq-data-governance-tools", category: "data-governance", subtopic: "Programs and measurement", origin: "MarTech Blog content",
    question: "What should you look for in data governance software?",
    answer: "Look for software that supports the decisions you already need to govern: cataloging and search, ownership and stewardship fields, lineage, quality rules and monitoring, access policy management and audit evidence. Check which of your actual systems it connects to, such as the CRM, warehouse and BI tool, and whether metadata stays current without manual updates.\n\nA tool does not create ownership or decisions. Trial it on one real use, for example documenting and monitoring the tables behind a pipeline report, and confirm that owners will maintain the entries. Also check how it handles business glossaries, permissions on the metadata itself, export of your metadata if you leave, and connector costs. The [martech vendor evaluation guide](/blog/martech-vendor-evaluation/) gives a general selection process.",
    articles: ["/blog/martech-vendor-evaluation/", "/blog/what-is-a-data-catalog/"],
    related: ["marketing-technology", "data-warehouses"]
  })
];

export default faqs;
