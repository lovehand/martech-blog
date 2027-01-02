import { editorialFaq, source, type FAQ } from "../model.ts";

const local = {
  whatIsMartech: source("What Is MarTech?", "https://martech.blog/blog/what-is-martech/", "MarTech Blog"),
  stackGuide: source("MarTech stack guide", "https://martech.blog/blog/martech-stack-guide/", "MarTech Blog"),
  vendorEvaluation: source("MarTech vendor evaluation", "https://martech.blog/blog/martech-vendor-evaluation/", "MarTech Blog"),
  adtech: source("MarTech vs. AdTech", "https://martech.blog/blog/martech-vs-adtech/", "MarTech Blog"),
  companies: source("MarTech companies and platforms", "https://martech.blog/blog/top-martech-companies-platforms/", "MarTech Blog"),
  composable: source("Composable and headless MarTech", "https://martech.blog/blog/composable-and-headless-martech/", "MarTech Blog"),
  audit: source("MarTech stack audit checklist", "https://martech.blog/blog/martech-stack-audit-checklist/", "MarTech Blog"),
  consolidation: source("MarTech consolidation strategy", "https://martech.blog/blog/martech-consolidation-strategy/", "MarTech Blog"),
  budget: source("MarTech budget planning", "https://martech.blog/blog/martech-budget-2027/", "MarTech Blog"),
  roi: source("MarTech ROI calculation", "https://martech.blog/blog/martech-roi-calculation/", "MarTech Blog"),
  consulting: source("MarTech consulting guide", "https://martech.blog/blog/martech-consulting-guide/", "MarTech Blog"),
  revops: source("RevOps tech stack guide", "https://martech.blog/blog/revops-tech-stack-guide/", "MarTech Blog"),
  technologist: source("Marketing technologist skills", "https://martech.blog/blog/marketing-technologist-skills/", "MarTech Blog")
};

const faqs: FAQ[] = [
  editorialFaq({
    id: "faq-martech-definition", category: "marketing-technology", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What is marketing technology?",
    answer: "Marketing technology, often shortened to MarTech, is the software and connected systems a team uses to plan, deliver, measure and improve marketing work. A typical setup includes a CRM for customer records, an email or automation platform, a content management system, analytics, consent tools and the integrations that move data between them.\n\nThe term describes a job rather than a fixed product list, so a small team with three well-connected tools still has a MarTech stack. What matters is whether each tool has a clear purpose, a named owner and reliable data handoffs. For examples of how the pieces fit together, see [what MarTech covers](/blog/what-is-martech/) and the [MarTech stack guide](/blog/martech-stack-guide/).",
    articles: ["/blog/what-is-martech/", "/blog/martech-stack-guide/"],
    related: ["marketing-automation", "crm-software", "marketing-analytics"],
    sources: [local.whatIsMartech]
  }),
  editorialFaq({
    id: "faq-martech-stack", category: "marketing-technology", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What is a marketing technology stack?",
    answer: "A marketing technology stack is the set of platforms, data connections and operating processes a team relies on to run marketing. It includes the integrations, owners and manual workarounds around the software, because a spreadsheet that patches a broken sync is part of how the work actually gets done.\n\nDescribe a stack by workflow rather than by logo. For a demo request, that means the form, the CRM record it creates, the routing rule, the follow-up email and the report that counts it. Once that path is written down, you can see which tools already support it before adding another one. The [MarTech stack audit checklist](/blog/martech-stack-audit-checklist/) shows how to document an existing stack, and the [consolidation strategy guide](/blog/martech-consolidation-strategy/) covers what to do with overlaps.",
    articles: ["/blog/martech-stack-guide/", "/blog/martech-stack-audit-checklist/", "/blog/martech-consolidation-strategy/"],
    related: ["marketing-automation", "crm-software", "data-integration"],
    sources: [local.stackGuide, local.audit]
  }),
  editorialFaq({
    id: "faq-marketing-technology-martech-vs-adtech", category: "marketing-technology", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What is the difference between MarTech and AdTech?",
    answer: "MarTech supports customer-facing marketing work such as CRM records, email, content, automation and analytics, while AdTech supports planning, buying, delivering and measuring paid media through tools such as demand-side platforms, ad servers and advertising platform managers. The split helps assign responsibilities, but it is not a permanent box for every vendor: an ad platform may offer audience tools, and a CRM may connect to advertising audiences.\n\nThe practical question is what data moves between the two sides. When a CRM segment is sent to an ad platform, someone needs to own that flow, confirm the data use is permitted and check what the ad platform reports back. The [MarTech vs. AdTech guide](/blog/martech-vs-adtech/) compares the primary jobs, inputs, outputs and operating risks of each.",
    articles: ["/blog/martech-vs-adtech/", "/blog/what-is-martech/"],
    related: ["programmatic-advertising", "ad-servers", "consent-management"],
    sources: [local.adtech]
  }),
  editorialFaq({
    id: "faq-marketing-technology-software-categories", category: "marketing-technology", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What are the main categories of marketing software?",
    answer: "The main categories of marketing software are CRM and customer records, marketing automation, content management, analytics and measurement, search and content research, and advertising and activation. Data tools such as customer data platforms and consent management often sit alongside them. These labels are for orientation, because many vendors sell products across several categories.\n\nMap each category to the job your team performs before looking at vendor names. A CRM question might be who owns the lifecycle fields, while an analytics question might be which events you can validate. The [guide to MarTech companies and platforms](/blog/top-martech-companies-platforms/) lists a first question to ask for each category, and [what MarTech covers](/blog/what-is-martech/) gives stack examples.",
    articles: ["/blog/top-martech-companies-platforms/", "/blog/what-is-martech/"],
    related: ["crm-software", "marketing-automation", "customer-data-platforms"],
    sources: [local.companies, local.whatIsMartech]
  }),
  editorialFaq({
    id: "faq-marketing-technology-suite-vs-specialist", category: "marketing-technology", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "Should you buy an all-in-one marketing suite or specialist tools?",
    answer: "Neither option wins by default. A suite may simplify shared data and vendor management, while a specialist tool may offer more depth for a particular job and require more integration work. Compare both against the workflows your team needs, the administration it can support, and the effort required to switch later.\n\nA suite can reduce the number of contracts or connectors, but it may include modules nobody uses and increase dependence on one provider. Specialist tools can fit a demanding workflow, yet each connection needs an owner, monitoring, and a plan for failed syncs. Test both approaches against the same workflow and data. The [guide to building a MarTech shortlist](/blog/top-martech-companies-platforms/) discusses suite and specialist trade-offs.",
    articles: ["/blog/top-martech-companies-platforms/", "/blog/martech-stack-guide/"],
    comparisons: ["/comparisons/hubspot-vs-marketo/"],
    related: ["marketing-automation", "crm-software", "data-integration"],
    sources: [local.companies, local.stackGuide]
  }),
  editorialFaq({
    id: "faq-marketing-technology-composable-martech", category: "marketing-technology", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What does composable MarTech mean?",
    answer: "Composable MarTech means assembling a stack from separate, connected components, such as a content service, a customer data store and a messaging tool, rather than relying on one packaged suite for every job. Headless is narrower: it separates a system's back end, such as content storage, from the front end that displays it. A headless CMS can sit inside a composable stack, but the terms are not interchangeable.\n\nNeither approach guarantees lower cost or faster delivery. Composable setups move work to your team, including integration, testing, monitoring and vendor coordination, so they suit teams with engineering support and a clear reason to replace a packaged component. The [composable and headless MarTech guide](/blog/composable-and-headless-martech/) covers the cost and integration questions to settle first.",
    articles: ["/blog/composable-and-headless-martech/", "/blog/composable-vs-packaged-cdp/"],
    related: ["customer-data-platforms", "marketing-data-engineering", "data-integration"],
    sources: [local.composable]
  }),
  editorialFaq({
    id: "faq-marketing-technology-where-to-start-stack", category: "marketing-technology", subtopic: "Planning a stack", origin: "MarTech Blog content",
    question: "Where should you start when building a MarTech stack?",
    answer: "Start with one important workflow and the problem it has, not with a list of tools. Write down the outcome, the trigger, the people involved, the data each step needs and where the process breaks today. For example, a demo request might need to reach the right sales queue with the source campaign, consent status and account owner attached.\n\nNext, check which current systems already support each step and where the gaps are. Only then decide what capability is missing and whether a new tool, a configuration change or a process change closes the gap. Building around workflows keeps the stack smaller and makes later integrations easier to test. The [MarTech stack guide](/blog/martech-stack-guide/) walks through the sequence from workflow to integration.",
    articles: ["/blog/martech-stack-guide/", "/blog/what-is-marketing-operations/"],
    related: ["crm-software", "marketing-automation", "lead-management"],
    sources: [local.stackGuide]
  }),
  editorialFaq({
    id: "faq-marketing-technology-stack-diagram", category: "marketing-technology", subtopic: "Planning a stack", origin: "MarTech Blog content",
    question: "What should a MarTech stack diagram show?",
    answer: "A useful MarTech stack diagram shows how data and work move between systems, not only which products you pay for. Label each arrow with the data it carries, the direction, what triggers the transfer and who owns it, for example: consent status, sent from the CRM to the email platform when it changes, owned by marketing operations.\n\nAdd the system of record for important fields, manual steps such as spreadsheet uploads, and where failures are reported. Keep the current state separate from any proposed design so nobody mistakes a plan for what is running. One workflow drawn accurately is more useful than a complete map nobody maintains. The [MarTech stack guide](/blog/martech-stack-guide/) explains how to map flows and assign a source of truth for each field.",
    articles: ["/blog/martech-stack-guide/", "/blog/customer-data-integration/"],
    related: ["data-integration", "data-governance", "crm-software"],
    sources: [local.stackGuide]
  }),
  editorialFaq({
    id: "faq-marketing-technology-small-team-stack", category: "marketing-technology", subtopic: "Planning a stack", origin: "MarTech Blog content",
    question: "What MarTech stack does a small marketing team need?",
    answer: "A practical starting point for a small team is a stack that covers four jobs: a shared customer record such as a CRM, permission-based email, website analytics, and a place to publish content. There is no correct number of tools, so start with what you already have, including free plans, and add a product only when a specific workflow needs it.\n\nFor example, a new tool may be justified when form submissions go unanswered because nobody can see them, not because a vendor bundles an extra feature. Before adding anything, confirm how contacts, preferences, and campaign data move between tools and who fixes a failed sync. The [MarTech stack guide](/blog/martech-stack-guide/) explains why a small connected stack can be enough, and the [MarTech stack cost calculator](/tools/martech-stack-cost-calculator/) estimates what each addition costs.",
    articles: ["/blog/martech-stack-guide/", "/tools/martech-stack-cost-calculator/", "/best-tools/free-crm/"],
    related: ["crm-software", "email-marketing", "marketing-analytics"],
    sources: [local.stackGuide]
  }),
  editorialFaq({
    id: "faq-marketing-technology-integration-questions", category: "marketing-technology", subtopic: "Planning a stack", origin: "MarTech Blog content",
    question: "What integration questions should you answer before buying a marketing tool?",
    answer: "Before buying a marketing tool, confirm which records and fields it needs, which system is the source of truth for each field, how often data must move, and what happens when a sync fails. Ask whether the connection is native, built through an integration platform or custom, and who maintains it after launch.\n\nAlso check limits that surface later: API call quotas, how deletions and consent changes reach connected systems, how duplicates are matched, and whether historical data can be exported in a usable format. Ask the vendor to show a failed sync and the alert it produces, not only a working one. The [CRM integration guide](/blog/crm-integration/) covers field mapping and recovery, and the [vendor evaluation guide](/blog/martech-vendor-evaluation/) explains how to test these items in a demo.",
    articles: ["/blog/crm-integration/", "/blog/martech-vendor-evaluation/", "/blog/martech-stack-guide/"],
    related: ["data-integration", "crm-software", "data-governance"],
    sources: [local.stackGuide, local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-roadmap", category: "marketing-technology", subtopic: "Planning a stack", origin: "MarTech Blog content",
    question: "What should a MarTech roadmap include?",
    answer: "A MarTech roadmap should list the workflow problems you plan to solve, in priority order, with an owner, dependencies, expected cost and the evidence you will use to judge each change. Tie items to business outcomes, such as faster lead follow-up or fewer manual report exports, rather than to tool launches.\n\nInclude contract renewal and notice dates, because they often decide when a change is possible, and include work to retire old tools as well as add new ones. Keep a short list of deferred requests so ideas are recorded without being promised. Review the roadmap when budgets, renewals or business priorities change. The [MarTech budget guide](/blog/martech-budget-2027/) explains how to plan renewals and usage costs alongside roadmap items.",
    articles: ["/blog/martech-budget-2027/", "/blog/martech-stack-guide/", "/blog/martech-trends/"],
    related: ["marketing-analytics", "data-governance", "marketing-automation"],
    sources: [local.budget, local.stackGuide]
  }),
  editorialFaq({
    id: "faq-choose-martech-tools", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "How should a team choose marketing technology?",
    answer: "Choose marketing technology by starting with the workflow, users, data and result the tool must support, then checking whether a current system can already meet that need. If it cannot, write requirements as tasks a vendor must demonstrate, separate mandatory items from preferences, and compare candidates on integrations, permissions, administration effort, total cost, data portability and exit terms.\n\nTest the finalists with the same realistic scenario, including exceptions such as a missing field or a failed sync, rather than relying on feature checklists or a universal ranking. Involve the people who will run the tool day to day, plus security and finance where needed. The [MarTech vendor evaluation guide](/blog/martech-vendor-evaluation/) sets out the requirement, demo and pilot steps, and the [stack audit checklist](/blog/martech-stack-audit-checklist/) helps confirm what you already own.",
    articles: ["/blog/martech-vendor-evaluation/", "/blog/martech-stack-audit-checklist/"],
    reviews: ["/reviews/hubspot/"],
    related: ["crm-software", "marketing-automation", "data-governance"],
    sources: [local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-write-requirements", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "How do you write requirements for a marketing software evaluation?",
    answer: "Write each requirement as an observable task with a pass condition, such as: create a contact from a web form, apply its consent status and assign it to the correct owner. Mark each one as mandatory or preferred, name who will judge it, and note the evidence you expect, such as a live demonstration, documentation or a contract clause.\n\nAvoid vague items like easy to use or good reporting, which every vendor can claim. Include administration and exception tasks too, such as changing a field, restoring a deleted record or removing a user's access. Keep the list short enough that every vendor can be tested against all of it. The [MarTech vendor evaluation guide](/blog/martech-vendor-evaluation/) shows how to structure requirements and record evidence for each one.",
    articles: ["/blog/martech-vendor-evaluation/"],
    related: ["crm-software", "marketing-automation", "data-governance"],
    sources: [local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-vendor-shortlist", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "How do you build a MarTech vendor shortlist?",
    answer: "Build a MarTech vendor shortlist from the job you need done, not from a general ranking. Start with candidates that plausibly fit your workflow, data volume, team skills and budget, and include at least one option that challenges your current assumption, such as a specialist tool alongside an all-in-one platform.\n\nCut the list using mandatory requirements, integration needs and contract constraints before booking demos, so each remaining vendor gets the same full evaluation. Treat vendor lists and review sites as discovery sources, and check how any ranking chose and tested its candidates. The [guide to MarTech companies and platforms](/blog/top-martech-companies-platforms/) covers categories and first questions, and the [marketing automation buying guide](/best-tools/marketing-automation/) shows one way to compare tools within a single category.",
    articles: ["/blog/top-martech-companies-platforms/", "/best-tools/marketing-automation/", "/blog/martech-vendor-evaluation/"],
    related: ["marketing-automation", "crm-software", "customer-data-platforms"],
    sources: [local.companies, local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-vendor-demo", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "What should a MarTech vendor demo include?",
    answer: "A MarTech vendor demo should follow your script and your scenario rather than the vendor's standard tour. Send every vendor the same script in advance, with sample data and the tasks you need to see, then score each step against the same criteria.\n\nInclude exceptions as well as the normal path: a record with a missing field, an unknown account, an unavailable owner and a failed sync. Ask to see permissions, how a change is rolled back, what an administrator does after an error and how data is exported. Invite the people who will use the tool to attend and score it. If a vendor cannot show a step live, record it as unproven rather than assuming it works. The [MarTech vendor evaluation guide](/blog/martech-vendor-evaluation/) includes a demo structure you can adapt.",
    articles: ["/blog/martech-vendor-evaluation/"],
    comparisons: ["/comparisons/hubspot-vs-salesforce/"],
    related: ["crm-software", "marketing-automation", "data-integration"],
    sources: [local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-software-pilot", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "How do you run a pilot before buying marketing software?",
    answer: "Run a pilot as a short, bounded test of one real workflow, with agreed success criteria, a named owner and an end date. Before it starts, decide what data the pilot may use, which users take part, what you will measure and what result would lead you to buy, extend or stop.\n\nUse authorized or test data rather than your full customer database, and include failure cases such as duplicate records or a sync outage. Record the administrative effort as well as the outcome, because setup work during a pilot hints at ongoing work. Confirm in writing what happens to the pilot data and configuration if you do not proceed. The [MarTech vendor evaluation guide](/blog/martech-vendor-evaluation/) covers pilot scoping and how to compare results across vendors.",
    articles: ["/blog/martech-vendor-evaluation/", "/blog/martech-roi-calculation/"],
    related: ["marketing-automation", "crm-software", "data-governance"],
    sources: [local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-vendor-security-questions", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "What security and privacy questions should you ask a MarTech vendor?",
    answer: "Ask a MarTech vendor what customer data it stores, where that data is processed, which subprocessors handle it, how access is controlled and logged, and how it supports deletion and access requests. Request its security documentation, such as independent audit reports or a completed security questionnaire, and its data processing terms.\n\nAlso ask about single sign-on, role-based permissions, removing departed users, breach notification commitments and how long data is kept after the contract ends. Involve your security, privacy and legal specialists, because a marketing checklist is not a security assessment or legal review. Match the depth of review to the data: a tool that stores contact records needs more scrutiny than one that holds only campaign images. The [vendor evaluation guide](/blog/martech-vendor-evaluation/) and the [GDPR and CCPA marketing guide](/blog/gdpr-ccpa-marketing-compliance/) list related checks.",
    articles: ["/blog/martech-vendor-evaluation/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["consent-management", "data-governance", "first-party-data"],
    sources: [local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-contract-terms", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "Which contract terms matter most when buying marketing software?",
    answer: "The contract terms that matter most are the pricing unit and overage rules, renewal and notice dates, price increase limits, minimum commitments, data export and deletion rights, support and service levels, and what happens to your data when the agreement ends. These decide your real cost and how hard it is to leave.\n\nCheck the unit you pay for, such as seats, contacts or events, and what happens when you exceed it. Confirm auto-renewal terms and set a reminder well before the notice deadline. Ask for export in a usable format, including history and configuration where possible. Have legal or procurement review the final terms, since claims made in a demo are not commitments unless they appear in the contract. The [MarTech budget guide](/blog/martech-budget-2027/) explains how renewal and usage terms affect forecasts.",
    articles: ["/blog/martech-budget-2027/", "/blog/martech-vendor-evaluation/"],
    related: ["data-governance", "crm-software", "marketing-automation"],
    sources: [local.budget, local.vendorEvaluation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-build-vs-buy", category: "marketing-technology", subtopic: "Tool selection", origin: "MarTech Blog content",
    question: "Should a marketing team build its own tool or buy one?",
    answer: "Buy when a product already meets your mandatory requirements at an acceptable total cost; build only when the workflow is specific to your business, no product fits, and you have engineering capacity to maintain what you create. That last condition is often underestimated, because a custom tool needs monitoring, security updates, documentation and an owner long after launch.\n\nCompare both options over several years, including staff time, integration work, hosting, support and the risk of losing the person who built it. A common middle path is to buy the core system and build small, documented connections or extensions around it. The [composable and headless MarTech guide](/blog/composable-and-headless-martech/) discusses when assembling components makes sense, and the [MarTech ROI guide](/blog/martech-roi-calculation/) shows how to compare options against a defined alternative.",
    articles: ["/blog/composable-and-headless-martech/", "/blog/martech-roi-calculation/"],
    related: ["marketing-data-engineering", "data-integration", "ai-marketing"],
    sources: [local.composable, local.roi]
  }),
  editorialFaq({
    id: "faq-marketing-technology-total-cost", category: "marketing-technology", subtopic: "Costs and ROI", origin: "MarTech Blog content",
    question: "What is included in the total cost of a marketing tool?",
    answer: "The total cost of a marketing tool includes the subscription plus everything needed to run it: extra seats, contact or usage charges, add-ons, implementation services, integrations, data migration, training, internal administration time and eventual exit costs. Comparing list prices alone hides most of these lines.\n\nEstimate each line for the volume you expect to reach, not the starting plan, and include people costs such as the administrator who maintains workflows. For example, a tool billed per contact can cost more as the database grows even if campaign activity stays flat. Keep one-time setup and migration costs separate from recurring costs. The [MarTech stack cost calculator](/tools/martech-stack-cost-calculator/) helps total these lines, and the [MarTech budget guide](/blog/martech-budget-2027/) explains how to separate committed and variable spending.",
    articles: ["/tools/martech-stack-cost-calculator/", "/blog/martech-budget-2027/", "/tools/crm-cost-calculator/"],
    related: ["crm-software", "marketing-automation", "marketing-analytics"],
    sources: [local.budget, local.consolidation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-calculate-roi", category: "marketing-technology", subtopic: "Costs and ROI", origin: "MarTech Blog content",
    question: "How do you calculate MarTech ROI?",
    answer: "MarTech ROI is the incremental benefit of a tool minus its incremental cost, divided by that incremental cost. Incremental means compared with a defined alternative, such as keeping the current process or choosing a cheaper option, so you measure the change the tool causes rather than everything that happens while it is in place.\n\nFor costs, include subscription, implementation, integration, training and administration. For benefits, count verified revenue gains, cost reductions or avoided spend. Be careful with attributed revenue: a platform report saying it influenced deals does not show those deals would have been lost without it. As a hypothetical example, a tool with $30,000 in yearly costs and $45,000 in measured incremental benefit has an ROI of 50%. The [MarTech ROI calculation guide](/blog/martech-roi-calculation/) works through the formula and its limits.",
    articles: ["/blog/martech-roi-calculation/", "/tools/crm-roi-calculator/"],
    related: ["marketing-attribution", "incrementality-testing", "marketing-analytics"],
    sources: [local.roi]
  }),
  editorialFaq({
    id: "faq-marketing-technology-build-budget", category: "marketing-technology", subtopic: "Costs and ROI", origin: "MarTech Blog content",
    question: "How do you build a MarTech budget?",
    answer: "Split a MarTech budget into separate lines: committed subscriptions, usage-based charges, implementation projects, people and services, and a reserve for unplanned changes. Separating them shows which costs are fixed and which move with contacts, sends or events.\n\nFor usage lines, model low, expected and high scenarios based on planned growth and campaign volume. List every renewal date and notice period so decisions happen before auto-renewal. Tie new spending to roadmap items with an owner, and include the cost of retiring tools, which can overlap with a new contract for some months. The [MarTech budget guide](/blog/martech-budget-2027/) covers forecasting and renewals, and the [marketing budget planner](/tools/marketing-budget-planner/) helps place technology spending within the wider marketing plan.",
    articles: ["/blog/martech-budget-2027/", "/tools/marketing-budget-planner/"],
    related: ["marketing-analytics", "marketing-reporting", "marketing-automation"],
    sources: [local.budget]
  }),
  editorialFaq({
    id: "faq-marketing-technology-usage-based-costs", category: "marketing-technology", subtopic: "Costs and ROI", origin: "MarTech Blog content",
    question: "How do you forecast usage-based costs for marketing software?",
    answer: "Forecast usage-based costs by identifying the exact billing unit, such as contacts, emails sent, events tracked or API calls, then projecting that unit under low, expected and high scenarios. Use your own historical volumes and planned campaigns rather than the vendor's starter tier.\n\nCheck how the contract counts the unit. Vendors define units differently: one may bill for every stored contact, another only for contacts you mark as marketable, and overages may be charged at a different rate or move you to a higher tier. Add the effect of list growth, new channels and planned imports. Set alerts at agreed thresholds so finance is not surprised mid-contract, and review whether unsubscribed or inactive records can be removed or excluded from billing. The [MarTech budget guide](/blog/martech-budget-2027/) explains scenario planning for usage lines.",
    articles: ["/blog/martech-budget-2027/", "/tools/martech-stack-cost-calculator/"],
    comparisons: ["/comparisons/mailchimp-vs-klaviyo/"],
    related: ["email-marketing", "marketing-automation", "customer-engagement"],
    sources: [local.budget]
  }),
  editorialFaq({
    id: "faq-marketing-technology-time-savings-roi", category: "marketing-technology", subtopic: "Costs and ROI", origin: "MarTech Blog content",
    question: "Should time saved count toward MarTech ROI?",
    answer: "Time saved should be reported as freed capacity, not as cash savings, unless it changes a cost you actually pay. If automation saves an analyst five hours a week but headcount, contractor spend and overtime stay the same, the budget has not changed; the value depends on what that time is used for.\n\nCount time savings as money only when they remove a real cost, such as ending an agency retainer or avoiding a planned hire, and document that decision. Otherwise, report the hours next to the work they made possible, such as more campaigns launched or faster report delivery, and measure that outcome separately. Estimate hours from observed tasks rather than vendor claims. The [MarTech ROI calculation guide](/blog/martech-roi-calculation/) explains how to treat capacity in a business case.",
    articles: ["/blog/martech-roi-calculation/", "/blog/what-is-marketing-operations/"],
    related: ["marketing-automation", "marketing-reporting", "marketing-analytics"],
    sources: [local.roi]
  }),
  editorialFaq({
    id: "faq-marketing-technology-stack-audit", category: "marketing-technology", subtopic: "Audits and consolidation", origin: "MarTech Blog content",
    question: "What is a MarTech stack audit?",
    answer: "A MarTech stack audit is a structured review of the tools, data flows, contracts, people and processes that support marketing work, including spreadsheets and workarounds. It answers practical questions such as which system sends a message, who owns its data and what would break if a product were cancelled.\n\nRun one when there is a clear reason, such as an upcoming renewal, duplicated tools, unreliable reports or an acquisition, and keep the inventory current between audits. A workable rhythm is a full review on a fixed cycle, such as once a year, plus a check of each significant tool before its renewal date. An inventory is the starting point, not the decision. The [MarTech stack audit checklist](/blog/martech-stack-audit-checklist/) lists the fields to record for each tool.",
    articles: ["/blog/martech-stack-audit-checklist/", "/blog/martech-stack-guide/"],
    related: ["data-governance", "crm-software", "marketing-automation"],
    sources: [local.audit]
  }),
  editorialFaq({
    id: "faq-marketing-technology-find-unused-tools", category: "marketing-technology", subtopic: "Audits and consolidation", origin: "MarTech Blog content",
    question: "How do you find unused or duplicate marketing tools?",
    answer: "Find unused or duplicate tools by comparing three sources: what you pay for (invoices, card statements and procurement records), who can log in (admin and license reports) and what work each tool performs (interviews with the people running campaigns). A tool that appears in one source but not the others needs investigation.\n\nLook for products with no named owner, licenses nobody has used recently, and two tools doing the same job for different teams. Before calling a tool redundant, trace what depends on it: a product that looks idle may still host a form, a tracking script or a sync that a lead routing rule relies on. Ask agencies which accounts they run for you as well. The [MarTech stack audit checklist](/blog/martech-stack-audit-checklist/) explains how to reconcile invoices, users and workflows.",
    articles: ["/blog/martech-stack-audit-checklist/", "/blog/martech-consolidation-strategy/"],
    related: ["data-governance", "lead-management", "marketing-automation"],
    sources: [local.audit]
  }),
  editorialFaq({
    id: "faq-marketing-technology-when-to-consolidate", category: "marketing-technology", subtopic: "Audits and consolidation", origin: "MarTech Blog content",
    question: "When does MarTech consolidation make sense?",
    answer: "MarTech consolidation makes sense when overlapping tools cause real problems, such as duplicate records, conflicting reports, repeated integration work or two contracts for the same job, and when the remaining system can handle the workflows that move to it. A lower tool count alone is not the goal.\n\nBefore deciding, map each workflow the retiring tool supports, test it in the target system, and check contract notice dates and export rights. Consolidation can backfire when a specialist workflow is forced into a suite that handles it poorly, pushing work back into spreadsheets. Plan the migration, any period of running both systems and user training as part of the decision. The [MarTech consolidation strategy guide](/blog/martech-consolidation-strategy/) covers how to assess overlap and plan the move.",
    articles: ["/blog/martech-consolidation-strategy/", "/blog/martech-stack-audit-checklist/"],
    comparisons: ["/comparisons/salesforce-marketing-cloud-alternatives/"],
    related: ["marketing-automation", "crm-software", "data-integration"],
    sources: [local.consolidation]
  }),
  editorialFaq({
    id: "faq-marketing-technology-consolidation-savings", category: "marketing-technology", subtopic: "Audits and consolidation", origin: "MarTech Blog content",
    question: "How do you calculate savings from consolidating marketing tools?",
    answer: "Calculate consolidation savings as the cost you stop paying minus the costs you add, and count it only once the contract allows cancellation and the work has actually moved. Then compare the recurring saving with the one-time cost of migration to find the payback period.\n\nAs a hypothetical example, retiring a tool that costs $18,000 a year while adding $4,000 in seats and $2,000 in usage to the remaining platform gives a recurring saving of $12,000. If migration, testing and training cost $15,000 once, payback takes about 15 months. Include overlap months when you pay for both systems, and check whether the remaining vendor's price changes as usage grows. The [consolidation strategy guide](/blog/martech-consolidation-strategy/) and the [MarTech stack cost calculator](/tools/martech-stack-cost-calculator/) help build this estimate.",
    articles: ["/blog/martech-consolidation-strategy/", "/tools/martech-stack-cost-calculator/", "/blog/martech-roi-calculation/"],
    related: ["marketing-analytics", "marketing-reporting", "crm-software"],
    sources: [local.consolidation, local.roi]
  }),
  editorialFaq({
    id: "faq-marketing-technology-retire-tool", category: "marketing-technology", subtopic: "Audits and consolidation", origin: "MarTech Blog content",
    question: "How do you retire a marketing tool safely?",
    answer: "Retire a marketing tool by first listing everything that depends on it: forms, tracking scripts, integrations, scheduled exports, reports, user accounts and any records only it holds. Move or replace each dependency, confirm it works in the new location, and only then switch off the old tool.\n\nExport the data you need to keep, including history and consent records, in a usable format, and decide what must be deleted under your retention rules. Remove scripts from the website, revoke API keys and user access, and update the stack inventory. Give notice according to the contract and ask the vendor to confirm in writing that your data will be deleted. Keep a short rollback window in case a missed dependency appears. The [MarTech consolidation strategy guide](/blog/martech-consolidation-strategy/) covers migration and cutover planning.",
    articles: ["/blog/martech-consolidation-strategy/", "/blog/crm-migration/"],
    related: ["data-governance", "consent-management", "data-integration"],
    sources: [local.consolidation, local.audit]
  }),
  editorialFaq({
    id: "faq-marketing-technology-stack-owner", category: "marketing-technology", subtopic: "Ownership and governance", origin: "MarTech Blog content",
    question: "Who should own the MarTech stack?",
    answer: "Each tool needs a named business owner and technical owner, and the stack as a whole needs one person or team, often marketing operations, accountable for how the tools fit together. The business owner decides how a product is used and whether it is worth renewing; the technical owner manages configuration, integrations and access.\n\nThe overall owner keeps the inventory, approves new tools and integrations, and settles which system is the source of truth for shared fields. Ownership covers failures too: someone must notice when a sync breaks and know who fixes it. In a small team one person may hold several of these roles, which works as long as it is written down. The [marketing operations guide](/blog/what-is-marketing-operations/) explains how the function handles systems and process, and the [stack audit checklist](/blog/martech-stack-audit-checklist/) treats a missing owner as a finding.",
    articles: ["/blog/what-is-marketing-operations/", "/blog/martech-stack-audit-checklist/"],
    related: ["data-governance", "crm-software", "marketing-automation"],
    sources: [local.audit, local.stackGuide]
  }),
  editorialFaq({
    id: "faq-marketing-technology-marketing-it-responsibilities", category: "marketing-technology", subtopic: "Ownership and governance", origin: "MarTech Blog content",
    question: "How should marketing and IT split MarTech responsibilities?",
    answer: "Marketing usually owns the business use of its tools, such as campaign setup, audiences, content and day-to-day configuration, while IT or engineering owns shared infrastructure, identity and access standards, security reviews and complex integrations. Write the split down for each tool rather than assuming it.\n\nA simple way to do this is a responsibility table listing tasks such as approving a new tool, adding a user, changing a field other systems use, fixing a failed sync and handling a security incident, with who decides and who does the work. Agree on change rules for shared systems such as the CRM, where a marketing field change can break a sales report. Revisit the table after any new tool or reorganization. The [RevOps tech stack guide](/blog/revops-tech-stack-guide/) covers handoffs between marketing, sales and operations teams.",
    articles: ["/blog/revops-tech-stack-guide/", "/blog/what-is-marketing-operations/"],
    related: ["data-governance", "crm-software", "lead-management"],
    sources: [local.revops]
  }),
  editorialFaq({
    id: "faq-marketing-technology-tools-outside-procurement", category: "marketing-technology", subtopic: "Ownership and governance", origin: "MarTech Blog content",
    question: "What should you do about marketing tools bought outside procurement?",
    answer: "Treat marketing tools bought outside procurement as an inventory and risk question first, not a disciplinary one. Find out what each tool does, what customer data it holds, who uses it and whether it supports a live process, then decide whether to approve, replace or retire it.\n\nPrioritize tools that store personal data, connect to the CRM or website, or have no named owner. Bring approved tools under a proper contract with data processing terms and add them to the inventory. Make the approved route easier than the workaround, for example by publishing a short request form and a typical review time, so teams have less reason to buy on a company card. The [MarTech stack audit checklist](/blog/martech-stack-audit-checklist/) explains how to find subscriptions missing from official lists.",
    articles: ["/blog/martech-stack-audit-checklist/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["data-governance", "consent-management", "first-party-data"],
    sources: [local.audit]
  }),
  editorialFaq({
    id: "faq-marketing-technology-admin-access", category: "marketing-technology", subtopic: "Ownership and governance", origin: "MarTech Blog content",
    question: "How should you manage admin access to marketing tools?",
    answer: "Limit full administrator rights in each marketing tool to a small number of named people, give everyone else role-based permissions for their tasks, and review the list on a schedule. Use single sign-on where the tool supports it, so access follows your company's identity system.\n\nWhen someone leaves or changes role, transfer ownership of their workflows, reports and API connections first so nothing stops running, then remove their access promptly as part of the offboarding checklist. Include agency and contractor accounts in the same process. Avoid shared logins, which hide who changed what. Record who holds admin rights in each product as part of the stack inventory. The [CRM database guide](/blog/crm-database-guide/) covers access controls for customer records.",
    articles: ["/blog/crm-database-guide/", "/blog/martech-stack-audit-checklist/"],
    related: ["data-governance", "crm-software", "consent-management"],
    sources: [local.audit]
  }),
  editorialFaq({
    id: "faq-marketing-technology-hire-consultant", category: "marketing-technology", subtopic: "Ownership and governance", origin: "MarTech Blog content",
    question: "When should you hire a MarTech consultant?",
    answer: "Hire a MarTech consultant when a defined task needs skills or capacity your team cannot provide in the time available, such as validating a CRM field mapping before a migration deadline. A vague goal like improving the stack makes a weak brief; a specific deliverable with acceptance criteria makes a strong one.\n\nBefore signing, ask who will do the work, what they will deliver, which decisions stay with your team, and whether the firm earns referral fees or holds partnerships with vendors it may recommend. Grant only the system access the work needs, and remove it when the engagement ends. Require documentation and knowledge transfer so your team can run what was built. The [MarTech consulting guide](/blog/martech-consulting-guide/) covers scoping, access and handoff.",
    articles: ["/blog/martech-consulting-guide/", "/blog/crm-migration/"],
    related: ["crm-software", "marketing-automation", "data-integration"],
    sources: [local.consulting]
  }),
  editorialFaq({
    id: "faq-marketing-technology-technologist-skills", category: "marketing-technology", subtopic: "Ownership and governance", origin: "MarTech Blog content",
    question: "What skills does a marketing technologist need?",
    answer: "A marketing technologist needs marketing context plus enough systems knowledge to turn a business task into a dependable workflow: mapping processes, understanding data models and field mapping, reading API documentation, testing changes and documenting how things work. Communication matters as much as technical skill, because the role translates between marketers, sales, engineering, security and vendors.\n\nThe title is not standardized. In one company it means administering an automation platform, while in another it covers architecture, analytics or vendor selection, so read the responsibilities rather than the title. A good test of the skill set is whether someone can follow a real request, such as a demo form, from submission to the sales queue and explain where it could fail. The [marketing technologist skills guide](/blog/marketing-technologist-skills/) covers the role in more detail.",
    articles: ["/blog/marketing-technologist-skills/", "/blog/what-is-marketing-operations/"],
    related: ["marketing-automation", "marketing-data-engineering", "crm-software"],
    sources: [local.technologist]
  })
];

export default faqs;
