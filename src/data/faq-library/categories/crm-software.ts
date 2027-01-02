import { editorialFaq, faqWriter, semrushFaq, source, sources, type FAQ } from "../model.ts";

const f = faqWriter("crm-software");
const local = {
  fortellisApiDirectory: source("Fortellis API Directory", "https://apidocs.fortellis.io/", "Fortellis", "2027-01-02")
};

const faqs: FAQ[] = [
  editorialFaq({
    id: "faq-crm-definition", category: "crm-software", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is CRM software?",
    answer: "CRM software helps an organization manage customer and prospect records and the interactions associated with them. The exact data and workflows vary by product and configuration, so agree on record ownership, required fields, and intended team use before treating a CRM as the source of truth.",
    articles: ["/blog/what-is-crm/", "/blog/types-of-crm/", "/blog/crm-database-guide/"],
    reviews: ["/reviews/hubspot/", "/reviews/salesforce/"],
    related: ["marketing-technology", "lead-management", "marketing-automation"],
    sources: [sources.crm]
  }),
  editorialFaq({
    id: "faq-crm-vs-marketing-automation", category: "crm-software", subtopic: "Related systems", origin: "Authoritative documentation",
    question: "What is the difference between CRM and marketing automation software?",
    answer: "A CRM is commonly used to organize customer records and relationship workflows, while marketing automation software runs defined campaign and nurture workflows. Products can overlap, and some platforms bundle both. Compare the records, actions, and handoffs your teams need instead of relying on category labels.",
    articles: ["/blog/what-is-crm/", "/blog/crm-marketing-automation-integration/", "/blog/cdp-vs-crm-vs-dmp/"],
    comparisons: ["/comparisons/hubspot-vs-salesforce/"],
    related: ["marketing-automation", "lead-management", "customer-data-platforms"],
    sources: [sources.crm, sources.automation]
  }),
  editorialFaq({
    id: "faq-choose-crm", category: "crm-software", subtopic: "Selection and implementation", origin: "Authoritative documentation",
    question: "How do you choose a CRM for a marketing team?",
    answer: "List the customer records, campaign handoffs, reporting, and integrations the team actually needs. Then check field and permission controls, data import and export, workflow limits, administration, support, and full costs for the expected users and contacts. Validate important workflows with representative data before migration.",
    articles: ["/blog/crm-implementation-checklist/", "/blog/crm-database-guide/", "/blog/crm-integration/"],
    reviews: ["/reviews/hubspot/", "/reviews/salesforce/"],
    comparisons: ["/comparisons/hubspot-vs-salesforce/"],
    related: ["lead-management", "marketing-automation", "data-integration"],
    sources: [sources.crm]
  }),
  semrushFaq({
    id: "faq-crm-software-territory-mapping-crm-data", category: "crm-software", subtopic: "Integrations",
    keyword: "where to find mapping software that integrates with crm data", intent: "", volume: 40, difficulty: null,
    question: "Where can you find mapping software that integrates with CRM data?",
    answer: "Start with three places: your CRM's app marketplace, such as Salesforce AppExchange or the HubSpot App Marketplace; the integration pages of territory mapping vendors; and buying guides that check CRM connections plan by plan. The [sales territory mapping software guide](/best-tools/sales-territory-mapping-software/) compares Badger Maps, Maptive and SPOTIO and notes where CRM links depend on the plan you buy.\n\nAn integration logo does not tell you how the connection behaves. Ask whether account addresses only flow into the map, or whether territory assignments and visit notes also flow back to the CRM. Then test with an authorized sample: import accounts, change an assignment, and compare what reached the CRM, including records that did not match a usable location.",
    articles: ["/best-tools/sales-territory-mapping-software/", "/blog/crm-integration/", "/best-tools/mobile-field-sales-crm/"],
    related: ["lead-management", "data-integration"],
    sources: [sources.salesforceMarketplace, sources.hubspotMarketplace]
  }),

  // Core concepts
  f("how-it-works", "Core concepts", "site", "How does a CRM system work?",
    "A CRM helps a business manage records for people and organizations alongside related interactions. Depending on the product and setup, those records may include contacts, accounts, deals, service cases, emails, calls, meetings, and notes. Users with the right access can review the available history before contacting a customer.\n\nMany CRMs support sales pipelines, record ownership, reminders, or workflow automation, but the available features depend on the product and configuration. Reports can summarize pipeline and team activity when the underlying records are maintained consistently. The [what is CRM guide](/blog/what-is-crm/) explains why data practices affect the value of the system.",
    { articles: ["/blog/what-is-crm/"], related: ["lead-management", "data-governance"] }),
  f("types", "Core concepts", "site", "What are the three types of CRM?",
    "A commonly used framework divides CRM into operational, analytical, and collaborative functions. Operational CRM supports day-to-day work such as contact management, pipelines, and service cases. Analytical CRM examines customer and sales data for patterns, such as win rates or churn signals. Collaborative CRM helps teams share customer information across sales, marketing, and service.\n\nThese are functional categories, not fixed product types. A platform may cover one or several, and the depth of each capability varies by product and configuration. The [types of CRM guide](/blog/types-of-crm/) compares them with a worked example from inquiry to customer handoff.",
    { articles: ["/blog/types-of-crm/"], related: ["customer-engagement", "marketing-analytics"] }),
  f("benefits", "Core concepts", "site", "What are the main benefits of a CRM?",
    "A well-configured and consistently used CRM can give teams a shared view of customer records, pipeline status, follow-ups, and interaction history. It can also support reporting and coordination across sales, marketing, and service.\n\nThose results depend on adoption, data quality, integrations, and agreed processes. A CRM adds cost and implementation work, and it cannot fix a sales process the team has not agreed on. Judge it against a specific problem, such as missed follow-ups or limited deal visibility, rather than a general hope for growth. The [CRM benefits guide](/blog/crm-benefits/) covers both the benefits and the limits.",
    { articles: ["/blog/crm-benefits/"], related: ["marketing-technology", "lead-management"] }),
  f("need-crm", "Core concepts", "site", "How do you know if a business needs a CRM?",
    "Common signs include follow-ups slipping because they live in inboxes or memory, several people contacting the same customer without knowing it, no clear view of open deals, and customer history leaving when an employee leaves.\n\nIf a spreadsheet still works for a handful of customers and one salesperson, a CRM may be premature. The case grows as the number of contacts, people, and handoffs grows. Before buying, write down the two or three problems the CRM must solve, then check whether a simpler tool would solve them. The [what is CRM guide](/blog/what-is-crm/) includes a section on telling whether you actually need one.",
    { articles: ["/blog/what-is-crm/"], related: ["marketing-technology", "lead-management"] }),
  f("strategy", "Core concepts", "site", "What is a CRM strategy, and how is it different from CRM software?",
    "A CRM strategy is the plan for how a business will find, win, serve, and keep customers, with goals, owners, handoffs, and measures. CRM software is the tool that records and supports that work. The CRM process sits between them as the agreed steps people follow.\n\nA business can have a strategy before it buys software, and software without a strategy tends to become an expensive contact list. A useful strategy names one or two goals, such as faster response or better renewal rates, defines what data each team needs, and sets a few metrics to track. The [CRM strategy guide](/blog/crm-strategy/) includes a planning template.",
    { articles: ["/blog/crm-strategy/"], related: ["marketing-technology", "customer-engagement"] }),

  // Selection and implementation
  f("implementation-steps", "Selection and implementation", "site", "What are the main steps in a CRM implementation?",
    "A practical implementation names an accountable owner, defines the outcome and current workflow, agrees the data model, cleans and migrates data, checks integrations and permissions, pilots with representative users, trains people on their actual work, and launches with a rollback plan.\n\nSkipping early steps can create avoidable problems: configuration may encode a process the team has not agreed on, broad imports may preserve stale fields, and users may be unprepared for new workflows. After launch, measure adoption and fix friction. The [CRM implementation checklist](/blog/crm-implementation-checklist/) walks through each step with a launch checklist.",
    { articles: ["/blog/crm-implementation-checklist/"], related: ["data-integration", "marketing-technology"] }),
  f("pilot", "Selection and implementation", "site", "Why run a CRM pilot before a full launch?",
    "A pilot tests the CRM with a small group doing their real work before everyone depends on it. It shows whether stages, fields, permissions, automations, and integrations match how the team actually sells or serves customers.\n\nChoose pilot users who represent different roles, give them real records, and ask them to complete everyday tasks such as logging a call, moving a deal, and handing an account to onboarding. Track what slows them down and what data is missing. Fix those issues before the wider launch. The [CRM implementation checklist](/blog/crm-implementation-checklist/) covers pilots, and the [CRM migration guide](/blog/crm-migration/) explains what a migration pilot should validate.",
    { articles: ["/blog/crm-implementation-checklist/", "/blog/crm-migration/"], related: ["data-integration", "data-integrity"] }),
  f("demo-questions", "Selection and implementation", "site", "What should you ask during a CRM demo?",
    "Ask the vendor to show your workflow rather than their standard script. Give them a real scenario, such as a new inquiry that becomes a deal and then a customer, and watch how each step is recorded.\n\nUseful questions cover how records and relationships are modeled, how duplicates are found, what the reporting can and cannot do without add-ons, how permissions work, which integrations are native, what limits apply to automations or API calls, how data can be exported, and which features sit in higher pricing tiers. The [types of CRM guide](/blog/types-of-crm/) lists questions to ask in a demonstration, and the [CRM software guide](/best-tools/crm-software/) compares common options.",
    { articles: ["/blog/types-of-crm/", "/best-tools/crm-software/"], related: ["marketing-technology", "data-integration"] }),
  f("cost", "Selection and implementation", "site", "What does a CRM cost beyond the subscription?",
    "The subscription model depends on the vendor and plan, so check the quote for its billing unit, tier limits, add-ons, and contract term. Total cost can also include implementation, data cleanup and migration, integrations, training, and administrator time.\n\nEstimate these items for the team and data you expect to support; a calculator is a scenario, not a vendor quote. The [CRM cost calculator](/tools/crm-cost-calculator/) estimates total cost from your inputs, and the [CRM ROI calculator](/tools/crm-roi-calculator/) compares that cost with expected gains.",
    { articles: ["/tools/crm-cost-calculator/", "/tools/crm-roi-calculator/"], related: ["marketing-technology", "marketing-analytics"] }),
  f("free-crm", "Selection and implementation", "site", "Is a free CRM enough for a small business?",
    "A free CRM can be enough for a small team that mainly needs contact records, a simple pipeline, and basic activity tracking. It is a low-risk way to build the habit of recording customer work.\n\nCheck the limits before committing: user caps, contact or storage limits, restricted automation and reporting, missing integrations, and how much it costs to upgrade once you rely on the system. Make sure you can export your data. The [free CRM guide](/best-tools/free-crm/) compares free plans, and the [CRM cost calculator](/tools/crm-cost-calculator/) helps estimate what the paid tier would cost later.",
    { articles: ["/best-tools/free-crm/", "/tools/crm-cost-calculator/"], related: ["marketing-technology", "lead-management"] }),
  f("industry-crm", "Selection and implementation", "site", "When does an industry-specific CRM make sense?",
    "An industry-specific CRM makes sense when your work depends on records or processes a general CRM does not handle well, such as distributor and quote relationships in manufacturing, client engagements in accounting, or retainers and projects in agencies.\n\nThe tradeoff is usually a smaller integration ecosystem and fewer people who know the system. A general CRM with custom objects can sometimes cover the same need. Compare both against your real workflow. The MarTech Blog buying guides for [manufacturing CRM](/best-tools/crm-for-manufacturing/) and [marketing agency CRM](/best-tools/crm-for-marketing-agencies/) show what to look for in two industries.",
    { articles: ["/best-tools/crm-for-manufacturing/", "/best-tools/crm-for-marketing-agencies/"], related: ["marketing-technology", "account-based-marketing"] }),

  // Data and migration
  f("data-model", "Data and migration", "site", "What are the core objects in a CRM data model?",
    "A common B2B CRM data model includes contacts, accounts or companies, deals or opportunities, and activities such as calls, emails, meetings, and tasks. Depending on the product and business, it may also include leads, cases, products, or quotes.\n\nRelationships matter as much as the records. In one common setup, contacts are associated with accounts, deals are linked to the relevant organization and people, and activities are related to those records. The exact model varies by CRM and configuration. The [CRM database guide](/blog/crm-database-guide/) explains common record relationships and schema basics.",
    { articles: ["/blog/crm-database-guide/"], related: ["data-integrity", "marketing-data-engineering"] }),
  f("lead-vs-contact", "Data and migration", "site", "What is the difference between a lead and a contact in a CRM?",
    "In CRMs that separate them, a lead is an unqualified person or inquiry that has not yet been linked to an account or deal. A contact is a person connected to an account, usually after qualification or conversion. Other CRMs keep one contact record and use a lifecycle stage field to show the difference.\n\nEither approach works if the team agrees on when a lead becomes a contact and what happens to its history at that point. Problems arise when some people convert leads and others create new contacts, leaving duplicates. The [CRM process guide](/blog/crm-process/) covers the lead and contact distinction.",
    { articles: ["/blog/crm-process/"], related: ["lead-management", "data-integrity"] }),
  f("custom-fields", "Data and migration", "site", "When should you create a custom field in a CRM?",
    "Create a custom field only when someone will use it to make a decision, run a report, or drive an automation. Each field adds clutter to forms and another value someone has to maintain.\n\nBefore adding one, check whether a standard field already covers the need, name an owner, and decide its type. Use a picklist or checkbox rather than free text wherever the values are known, because free text produces spelling variants that break reports. Review fields once or twice a year and retire those that are mostly empty. The [CRM database guide](/blog/crm-database-guide/) covers data types and field design.",
    { articles: ["/blog/crm-database-guide/"], related: ["data-governance", "data-integrity"] }),
  f("data-hygiene", "Data and migration", "site", "How do you keep CRM data clean?",
    "Keep data clean with a few habits applied consistently: required fields only where they matter, picklists instead of free text, duplicate checks on entry and import, clear ownership of each record, and a regular review of stale or incomplete records.\n\nFix problems at the source. If a web form creates bad records, correct the form rather than cleaning the CRM every week. Make it easy for salespeople to update records during their normal work, because data entered later from memory is less accurate. The [CRM database guide](/blog/crm-database-guide/) covers quality and hygiene, and the [customer data management guide](/blog/customer-data-management/) covers broader processes.",
    { articles: ["/blog/crm-database-guide/", "/blog/customer-data-management/"], related: ["data-integrity", "data-governance"] }),
  f("migration-scope", "Data and migration", "site", "What should be included in a CRM migration?",
    "A CRM migration covers the records and their relationships: contacts, accounts, deals, activities, notes, attachments, owners, and any custom objects. It also includes the configuration around them, such as pipelines, fields, automations, reports, permissions, and integrations.\n\nYou rarely need every historical record. Decide what history people actually use, archive the rest in an accessible format, and clean data before moving it. Preserve record IDs from the old system in a field so you can trace and fix problems later. The [CRM migration guide](/blog/crm-migration/) covers scope, field mapping, duplicates, and how to tell when the migration is complete.",
    { articles: ["/blog/crm-migration/"], related: ["data-integration", "data-integrity"] }),
  f("migration-approach", "Data and migration", "site", "Should a CRM migration happen all at once or in phases?",
    "A single cutover is simpler when data volume is modest and the team can switch over a short period. A phased migration, by team, region, or object, suits larger or more complex moves. Running both systems in parallel can reduce risk but creates two places for people to update.\n\nWhichever approach you choose, run a pilot migration with real data, agree a freeze period for changes in the old system, and write a rollback plan. Plan the first weeks after go-live for fixing issues reported by users. The [CRM migration guide](/blog/crm-migration/) compares the three approaches and what belongs in a cutover plan.",
    { articles: ["/blog/crm-migration/"], related: ["data-integration", "marketing-technology"] }),

  // Pipeline and process
  f("pipeline-stages", "Pipeline and process", "site", "How should you define CRM pipeline stages?",
    "Define each stage by something the buyer has done or agreed, not by the salesperson's activity. \"Needs confirmed in a discovery call\" is easier to check than \"working on it\". Write clear entry and exit criteria for every stage.\n\nUse as few stages as needed to show real progress. Too many stages slow updates and blur the difference between steps. Stage probabilities used in forecasts should come from your own historical conversion rates where available. The [CRM process guide](/blog/crm-process/) covers stages and how many a business should use.",
    { articles: ["/blog/crm-process/"], related: ["lead-management", "marketing-analytics"] }),
  f("closed-lost", "Pipeline and process", "site", "Should closed lost be a pipeline stage or a field?",
    "A common pipeline setup treats closed won and closed lost as final outcomes, which keeps those deals out of the open pipeline. Record the loss reason in a separate field with a short list of options, such as price, timing, competitor, or no decision.\n\nA picklist makes patterns reportable. Add a free-text note for detail, but do not rely on it for analysis. Record the stage the deal reached before it was lost, because a deal lost at proposal tells a different story than one lost after discovery. The [CRM process guide](/blog/crm-process/) discusses this choice.",
    { articles: ["/blog/crm-process/"], related: ["marketing-analytics", "lead-management"] }),
  f("crm-process", "Pipeline and process", "site", "What are the stages of a CRM process?",
    "A typical CRM process runs from capturing an inquiry, qualifying it, engaging the buyer, and closing the deal, to onboarding the customer, supporting and retaining the relationship, and renewing, changing, or ending the agreement.\n\nThe details change with the sales motion. A self-serve product may compress qualification into product behavior, while an enterprise sale may add procurement and legal review. What matters is that each handoff between teams has defined information and an owner. The [CRM process guide](/blog/crm-process/) describes each stage and what should pass between teams.",
    { articles: ["/blog/crm-process/"], related: ["lead-management", "customer-engagement"] }),
  f("won-deal-handoff", "Pipeline and process", "site", "How should a CRM hand off a won deal to onboarding?",
    "When a deal closes, the CRM should create or update the customer record, assign the onboarding owner, and pass the information they need: what was sold, start dates, key contacts, promises made during the sale, and any special terms.\n\nAutomate the routine parts, such as creating the onboarding task and notifying the new owner, but ask the salesperson to complete a short handoff note. Missing context at this point is a common reason for a poor first experience. The [CRM workflow automation guide](/blog/crm-workflow-automation/) includes a won-deal handoff example.",
    { articles: ["/blog/crm-workflow-automation/"], related: ["customer-engagement", "marketing-automation"] }),

  // Adoption and roles
  f("adoption", "Adoption and roles", "site", "How do you improve CRM user adoption?",
    "People are more likely to use a CRM when it supports their work, not only because managers require it. Show each role how the system can help with tasks such as reminders or pipeline reviews.\n\nRemove unnecessary required fields. Where supported and permitted, connect email and calendars to record relevant activity, and agree where deals and forecasts should be discussed. Train people on their actual workflows rather than every feature, then address friction after launch. Measure adoption with signals such as records updated and use by role. The [CRM implementation checklist](/blog/crm-implementation-checklist/) has a section on adoption after launch.",
    { articles: ["/blog/crm-implementation-checklist/"], related: ["marketing-technology", "lead-management"] }),
  f("crm-manager", "Adoption and roles", "site", "What does a CRM manager do?",
    "A CRM manager makes sure the CRM supports the business process. The role typically covers process design, data quality, reporting, user requests, training, coordinating integrations, and working with sales, marketing, and service leaders on changes.\n\nIn smaller companies the role is often part of a sales operations or marketing operations job. Useful skills include understanding how the business sells, data and reporting, configuration and security, and communication. The [CRM manager role guide](/blog/crm-manager-role/) covers responsibilities, skills, interview questions, and what a new manager should do first.",
    { articles: ["/blog/crm-manager-role/"], related: ["data-governance", "marketing-technology"] }),
  f("manager-vs-admin", "Adoption and roles", "site", "What is the difference between a CRM manager and a CRM administrator?",
    "A CRM administrator focuses on configuring and maintaining the system: users, permissions, fields, layouts, automations, and integrations. A CRM manager focuses on whether the CRM serves the business, which includes process design, priorities, reporting, and adoption across teams.\n\nIn a small company one person often does both. As the CRM grows, the roles usually separate, with the manager setting direction and the administrator carrying out changes safely. Job titles vary between companies, so read the responsibilities rather than relying on the title. The [CRM manager role guide](/blog/crm-manager-role/) compares the two roles.",
    { articles: ["/blog/crm-manager-role/"], related: ["data-governance", "marketing-technology"] }),
  f("permissions", "Adoption and roles", "site", "How should CRM permissions and access be set up?",
    "Give each person the access their role needs and no more. Most CRMs let you control which records a user can see, which fields they can edit, and who can export, delete, or change configuration.\n\nRestrict bulk export and deletion to a small group, protect sensitive fields such as personal or financial data, and review access when people change roles or leave. Use roles and teams rather than individual settings so access stays consistent. Integration users should have only the permissions the connected tool needs. The [CRM database guide](/blog/crm-database-guide/) covers security and access.",
    { articles: ["/blog/crm-database-guide/"], related: ["data-governance", "consent-management"] }),

  // Reporting and analytics
  f("analytics", "Reporting and analytics", "site", "What is CRM analytics?",
    "CRM analytics uses the records in a CRM to answer business questions, such as how much pipeline exists, which sources produce customers, how long deals take, where deals are lost, and which customers may need attention.\n\nStart from the decision the report should support, not from the available charts. A report that nobody uses to change an action is noise. CRM analytics is only as reliable as the underlying stages, dates, and amounts, so check data quality before trusting trends. The [CRM analytics guide](/blog/crm-analytics/) covers useful starting reports, calculations, and dashboard maintenance.",
    { articles: ["/blog/crm-analytics/"], related: ["marketing-analytics", "marketing-reporting"] }),
  f("first-reports", "Reporting and analytics", "site", "Which CRM reports should a team start with?",
    "Useful first reports include open pipeline by stage and owner, new deals created by source, win rate, average time in each stage, deals with no recent activity or a past close date, and closed revenue against target.\n\nKeep the first dashboard short and review it in a regular meeting, so people see the value of updating records. Add reports only when someone has a question the existing ones cannot answer. The [CRM analytics guide](/blog/crm-analytics/) explains starting reports, and the [sales forecasting software guide](/best-tools/sales-forecasting-software/) covers tools for more advanced forecasting.",
    { articles: ["/blog/crm-analytics/", "/best-tools/sales-forecasting-software/"], related: ["marketing-reporting", "marketing-analytics"] }),
  f("win-rate", "Reporting and analytics", "site", "How do you calculate win rate in a CRM?",
    "Win rate is usually closed won deals divided by all closed deals (won plus lost) in a period. Open deals are left out because their outcome is not known yet.\n\nDecide whether to count by number of deals or by value, and keep the definition consistent. Agree which deals count, for example excluding duplicates or deals disqualified at the first stage, because those choices can change the rate significantly. Compare win rates by source, segment, or salesperson only when each group has enough closed deals to be meaningful. The [CRM analytics guide](/blog/crm-analytics/) covers win rate and pipeline value calculations.",
    { articles: ["/blog/crm-analytics/"], related: ["marketing-analytics", "marketing-reporting"] }),
  f("forecast-accuracy", "Reporting and analytics", "site", "How do you compare a CRM forecast with actual results?",
    "Save a dated forecast snapshot, then compare it with the revenue that closed in the same period. If your CRM setup does not preserve forecast snapshots or field history, later edits to deal amounts and dates can obscure what the original forecast contained.\n\nReview the gap overall and by salesperson, segment, and stage. A consistent overestimate may point to optimistic stage probabilities or deals left open after they stalled. Use the results to review stage definitions and forecast assumptions. The [CRM analytics guide](/blog/crm-analytics/) explains forecast comparison, and the [sales forecasting software guide](/best-tools/sales-forecasting-software/) covers tools that retain forecast history.",
    { articles: ["/blog/crm-analytics/", "/best-tools/sales-forecasting-software/"], related: ["marketing-analytics", "marketing-reporting"] }),

  // Related systems
  f("crm-vs-help-desk", "Related systems", "site", "What is the difference between a CRM and a help desk?",
    "A CRM manages relationships and revenue: contacts, accounts, deals, and the activity around them. A help desk manages support requests: tickets, queues, response times, and knowledge base articles.\n\nMany businesses use both and connect them, so salespeople can see open support issues and support agents can see account value and ownership. Some CRMs include a service module, and some help desks include basic contact management, which can be enough for smaller teams. The [CRM vs help desk comparison](/comparisons/crm-vs-help-desk/) explains when one system is enough and when you need both.",
    { comparisons: ["/comparisons/crm-vs-help-desk/"], related: ["customer-engagement", "data-integration"] }),

  // Integrations
  f("migration-vs-integration", "Integrations", "site", "What is the difference between CRM migration and CRM integration?",
    "A migration moves data and configuration from one system to another, usually once, so the old system can be retired. An integration keeps two systems connected over time, passing data between them as records change.\n\nThe two are often confused because both involve mapping fields. A migration needs a cutover and a check that everything arrived. An integration needs ongoing monitoring, error handling, and rules for which system owns each field. Many projects include both: migrating to a new CRM, then integrating it with marketing automation and billing. The [CRM migration guide](/blog/crm-migration/) and the [CRM integration guide](/blog/crm-integration/) cover each.",
    { articles: ["/blog/crm-migration/", "/blog/crm-integration/"], related: ["data-integration", "marketing-automation"] }),
  semrushFaq({
    id: "faq-crm-dealer-data-integration", category: "crm-software", subtopic: "Integrations",
    keyword: "what crm integrates with dealer sales data", intent: "Informational", volume: 210, difficulty: 12,
    question: "Which CRM systems integrate with automotive dealer sales data?",
    answer: "There is no single CRM compatibility list for every dealership. The supported connection depends on the CRM, the dealer management system (DMS), and the interfaces each vendor makes available. Fortellis, for example, lists distinct APIs for CDK CRM customer and sales-activity data and for CDK Drive vehicle-sales data. Those listings do not establish a prebuilt connection for every CRM-DMS pair.\n\nBefore choosing, ask both vendors to confirm the exact connector and records it supports, whether updates move one way or both ways, refresh timing, write permissions, and how failed or duplicate records are handled. Test a sample lead and completed sale, then verify the CRM record and reports. The [CRM integration guide](/blog/crm-integration/) covers field mapping and sync testing.",
    articles: ["/blog/crm-integration/", "/best-tools/crm-software/"],
    related: ["data-integration", "data-integrity"],
    sources: [local.fortellisApiDirectory],
    researchStatus: "Researched"
  })
];

export default faqs;
