import { editorialFaq, semrushFaq, source, sources, type FAQ } from "../model.ts";

const local = {
  odi: source("Oracle Data Integrator 14.1.2 Documentation", "https://docs.oracle.com/en/middleware/fusion-middleware/data-integrator/14.1.2/index.html", "Oracle", "2027-01-02"),
  ociDataIntegration: source("Data Integration", "https://www.oracle.com/integration/data-integration/", "Oracle", "2027-01-02"),
  idmc: source("Meet the Intelligent Data Management Cloud (IDMC)", "https://www.informatica.com/platform.html", "Informatica"),
  salesforceInformatica: source("Salesforce, Inc. Form 8-K, November 18, 2025", "https://www.sec.gov/Archives/edgar/data/1108524/000110852425000207/crm-20251118.htm", "U.S. Securities and Exchange Commission"),
  azureIntegration: source("Azure Integration Services", "https://azure.microsoft.com/en-us/solutions/integration-services/", "Microsoft Azure"),
  cdc: source("What is change data capture (CDC)?", "https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-data-capture-sql-server", "Microsoft Learn"),
  sonarLanguages: source("Supported languages", "https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/languages/overview", "SonarSource", "2027-01-02"),
  polybase: source("PolyBase overview for SQL Server", "https://learn.microsoft.com/en-us/sql/relational-databases/polybase/polybase-guide", "Microsoft Learn"),
  bigData: source("Big data architectures", "https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures", "Microsoft Learn"),
  dataMining: source("What is data mining?", "https://www.ibm.com/think/topics/data-mining", "IBM"),
  offlineImports: source("About offline conversion imports", "https://support.google.com/google-ads/answer/2998031", "Google Ads Help"),
  enhancedConversionsLeads: source("About enhanced conversions for leads", "https://support.google.com/google-ads/answer/15713840?hl=en", "Google Ads Help", "2027-01-02"),
  ipaas: source("What is iPaaS?", "https://www.ibm.com/think/topics/ipaas", "IBM")
};

const faqs: FAQ[] = [
  semrushFaq({
    id: "faq-data-integration-meaning", category: "data-integration", subtopic: "Core concepts", anchorId: "what-is-data-integration",
    keyword: "what is data integration", intent: "Informational", volume: 1300, difficulty: 50,
    secondaryKeywords: ["what is a data integration", "what is data integration with example", "what is meant by data integration"],
    question: "What is data integration?",
    answer: "Data integration connects data from different sources so it can be used together for a defined task, such as a report, an analysis or an operational workflow. The data may be copied, transformed, synchronized or queried where it sits; integration does not always produce one permanent, unified database.\n\nA simple example: a weekly pipeline report needs ad spend from two ad platforms, form fills from the marketing automation platform and opportunities from the CRM. An integration pulls each source on a schedule, maps campaign names and dates to shared definitions, joins the records on campaign and lead IDs, and loads the result where the report reads it. The [customer data integration guide](/blog/customer-data-integration/) shows the same flow for customer records.",
    articles: ["/blog/customer-data-integration/", "/blog/crm-integration/", "/blog/what-is-a-data-pipeline/"],
    related: ["data-integrity", "marketing-reporting", "marketing-data-engineering"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-important", category: "data-integration", subtopic: "Core concepts", anchorId: "why-is-data-integration-important",
    keyword: "why is data integration important", intent: "Informational", volume: 110, difficulty: 24,
    secondaryKeywords: ["why data integration is important"],
    question: "Why is data integration important?",
    answer: "Data integration matters when a decision or workflow depends on information held in more than one system. A sales rep who sees the latest email unsubscribe in the CRM, or a report that ties ad spend to closed revenue, both rely on data moving between tools.\n\nIntegration does not fix the data it moves. Duplicate contacts, conflicting status values and missing campaign tags travel just as easily as clean records, and an automated sync can spread an error faster than a manual export. Define the destination, the owner of each important field and the checks that confirm the data is fit for its use before you count the integration as a benefit. The [CRM and marketing automation integration guide](/blog/crm-marketing-automation-integration/) describes this for one common pair of systems.",
    articles: ["/blog/crm-marketing-automation-integration/", "/blog/crm-integration/", "/blog/revops-tech-stack-guide/"],
    related: ["data-integrity", "crm-software", "marketing-reporting"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-work", category: "data-integration", subtopic: "Core concepts", anchorId: "how-data-integration-works",
    keyword: "how does data integration work", intent: "Informational", volume: 140, difficulty: 33,
    question: "How does data integration work?",
    answer: "A data integration reads data from a source, applies the mapping, transformation and validation rules the task needs, and delivers the result to a destination on a schedule or in response to events. In ETL the transformation happens before loading; in ELT the raw data is loaded first and transformed inside the destination, often a warehouse.\n\nAround that core sit the parts that make it dependable: a field map that says what each value means, rules for duplicates and conflicts, logging of failed records, retries for temporary errors and checks that the delivered data matches what the consumer expects. The [data pipeline guide](/blog/what-is-a-data-pipeline/) covers the reliability checks in more detail.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/crm-integration/", "/blog/reverse-etl-and-data-clean-rooms/"],
    related: ["marketing-data-engineering", "data-integrity", "marketing-reporting"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-customer", category: "data-integration", subtopic: "Core concepts", anchorId: "what-is-customer-data-integration",
    keyword: "what is customer data integration", intent: "Informational", volume: 480, difficulty: 22,
    question: "What is customer data integration?",
    answer: "Customer data integration connects customer records and events from systems such as a CRM, an ecommerce platform, a support desk and a marketing automation tool for a defined use. Depending on the design, the output feeds a shared profile, a reporting layer or a workflow in another system.\n\nThe hard parts are matching and permissions. Two records with the same email address may be one person or a shared inbox, and relevant preferences or suppression choices need to reach the systems that act on them. Matching records does not establish that every use of the combined data is permitted. The [customer data integration guide](/blog/customer-data-integration/) covers source-to-destination planning, matching and privacy checks.",
    articles: ["/blog/customer-data-integration/", "/blog/what-is-a-customer-data-platform/", "/blog/customer-data-management/"],
    related: ["customer-data-platforms", "identity-resolution", "first-party-data"],
    sources: [sources.cdpInstitute]
  }),
  semrushFaq({
    id: "faq-data-integration-data-mining", category: "data-integration", subtopic: "Core concepts",
    keyword: "what is data integration in data mining", intent: "", volume: 40, difficulty: null,
    question: "What is data integration in data mining?",
    answer: "In data mining, data integration is a preparation step: combining data from several sources into one coherent dataset before patterns are searched for. IBM describes data mining as part of the wider knowledge discovery in databases (KDD) process, where selecting and preparing data comes before the mining itself.\n\nTypical integration work at this stage includes resolving different names for the same attribute, aligning units and date formats, matching records that refer to the same entity and removing duplicates that would overweight some customers. For a marketing example, combining purchase history with email engagement only works if both use the same customer key and the same definition of an active customer. Errors introduced here carry into every model built on the dataset, so check the joined data before analysis.",
    articles: ["/blog/predictive-marketing-analytics/", "/blog/what-is-data-quality/"],
    related: ["marketing-analytics", "data-integrity", "marketing-data-engineering"],
    sources: [local.dataMining]
  }),
  semrushFaq({
    id: "faq-data-integration-techniques", category: "data-integration", subtopic: "Techniques and patterns",
    keyword: "what are data integration techniques", intent: "Informational", volume: 70, difficulty: 12,
    question: "What are data integration techniques?",
    answer: "Common data integration techniques are ETL and ELT (extract, then transform before or after loading), change data capture (copying only inserts, updates and deletes), API and webhook connections between applications, file transfers on a schedule, data federation or virtualization (querying data where it lives) and reverse ETL (sending modeled warehouse data back to business tools).\n\nThey solve different problems. ELT suits reporting in a warehouse, an API call suits creating a CRM task when a form is submitted, and federation suits an occasional query that does not justify copying the data. Choose by latency, volume, who operates the connection and how failures will be found. The [data pipeline guide](/blog/what-is-a-data-pipeline/) and the [reverse ETL and clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) explain two of these patterns.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/reverse-etl-and-data-clean-rooms/", "/blog/crm-integration/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [sources.microsoftPipelines, local.cdc]
  }),
  semrushFaq({
    id: "faq-data-integration-real-time", category: "data-integration", subtopic: "Techniques and patterns", anchorId: "what-is-real-time-data-integration",
    keyword: "what is real time data integration", intent: "Informational", volume: 110, difficulty: 32,
    question: "What is real-time data integration?",
    answer: "Real-time data integration aims to process or deliver changes with low latency after they occur. Teams may define an acceptable delay in seconds or minutes based on the workflow; the term has no universal time threshold. Common patterns include events, streams and webhooks rather than scheduled batch loads.\n\nLow latency adds work. Events can arrive twice or out of order, a destination can be briefly unavailable, and monitoring has to catch a stalled stream before users notice. If a report is read once a day, an hourly or nightly batch is easier to test and recover. Decide the freshness the workflow actually needs, then pick the simplest pattern that meets it. The [CRM integration guide](/blog/crm-integration/) covers duplicate delivery and recovery testing.",
    articles: ["/blog/crm-integration/", "/blog/what-is-a-data-pipeline/", "/blog/crm-marketing-automation-integration/"],
    related: ["marketing-data-engineering", "data-integrity", "customer-data-platforms"],
    sources: [sources.microsoftPipelines]
  }),
  editorialFaq({
    id: "faq-data-integration-change-data-capture", category: "data-integration", subtopic: "Techniques and patterns", origin: "Authoritative documentation",
    question: "What is change data capture (CDC)?",
    answer: "Change data capture records the inserts, updates and deletes made to a database table so that other systems can copy only what changed instead of reloading the whole table. In SQL Server, for example, CDC reads changes from the transaction log and writes them to change tables that downstream processes query.\n\nCDC is useful when a source table is large and the destination needs to stay close to current, such as an orders table feeding a warehouse or a CDP. It needs access to the source database, a plan for schema changes and a way to handle deletes in the destination. It also captures every change, including corrections and test records, so downstream models should not assume each change is a new business event. See the [data pipeline guide](/blog/what-is-a-data-pipeline/) for related reliability checks.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/customer-data-integration/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [local.cdc]
  }),
  semrushFaq({
    id: "faq-data-integration-data-federation", category: "data-integration", subtopic: "Techniques and patterns",
    keyword: "what is data federation", intent: "Informational", volume: 110, difficulty: 29,
    question: "What is data federation?",
    answer: "Data federation lets you query data held in several systems through one interface without first copying it into a single store. The query runs against the sources where the data sits, and the results are combined for the user. Microsoft's PolyBase, for example, lets SQL Server query external data in other databases, files and storage services in place.\n\nFederation avoids building and maintaining a copy, which helps for occasional questions or data that cannot be moved. The trade-offs are speed and load: every query depends on the source systems being available and fast, and heavy reporting can slow an operational database. Teams with daily dashboards over large datasets usually copy the data into a [data warehouse](/blog/what-is-a-data-warehouse/) instead.",
    articles: ["/blog/what-is-a-data-warehouse/", "/blog/what-is-a-data-lake/"],
    related: ["data-warehouses", "marketing-data-engineering"],
    sources: [local.polybase]
  }),
  semrushFaq({
    id: "faq-data-integration-database-integration", category: "data-integration", subtopic: "Techniques and patterns",
    keyword: "what is database integration", intent: "Informational", volume: 50, difficulty: 16,
    question: "What is database integration?",
    answer: "Database integration connects two or more databases so that data in one can be used, copied or kept in step with another. It can mean replicating tables to a reporting database, syncing records between an application database and a CRM, or querying another database directly.\n\nMarketing data often starts in application databases: an ecommerce orders table, a product's user accounts or a loyalty system. Integrating those with marketing tools raises the same questions as any integration: which table and key identify a customer, how updates and deletes are detected, how often data moves and who has read access to production. Use change data capture or a replica rather than heavy queries on a live production database. The [CRM database guide](/blog/crm-database-guide/) explains keys and relationships on the CRM side.",
    articles: ["/blog/crm-database-guide/", "/blog/what-is-a-data-warehouse/"],
    related: ["data-warehouses", "data-integrity", "marketing-data-engineering"],
    sources: [local.cdc]
  }),
  semrushFaq({
    id: "faq-data-integration-big-data", category: "data-integration", subtopic: "Techniques and patterns",
    keyword: "what is big data integration", intent: "Informational", volume: 140, difficulty: 23,
    question: "What is big data integration?",
    answer: "Big data integration brings together data that is too large, too fast or too unstructured for a traditional database, such as web and app event streams, ad server logs or raw files from many sources. Microsoft's architecture guidance describes the usual pieces: data sources, storage such as a data lake, batch processing, real-time message ingestion, stream processing and an analytical store.\n\nFor marketing teams this usually means clickstream or impression-level data. The challenges are schema changes in raw events, late-arriving records, storage and compute cost, and joining event data to customer records without creating duplicates. Start with the questions the data must answer, then keep only the fields and granularity needed. The guides to [data lakes](/blog/what-is-a-data-lake/) and [data pipelines](/blog/what-is-a-data-pipeline/) cover storage and processing.",
    articles: ["/blog/what-is-a-data-lake/", "/blog/what-is-a-data-pipeline/"],
    related: ["data-warehouses", "marketing-data-engineering"],
    sources: [local.bigData]
  }),
  editorialFaq({
    id: "faq-data-integration-api-vs-file-transfer", category: "data-integration", subtopic: "Techniques and patterns", origin: "MarTech Blog content",
    question: "Should you connect marketing systems through an API or through file transfers?",
    answer: "Use an API connection when the receiving workflow needs individual records soon after they change, such as creating a CRM task from a demo request. Use scheduled file transfers when you move large batches on a predictable cycle, such as a nightly order export or a monthly list from a partner, and when the other party cannot support an API.\n\nAPIs give finer control and faster delivery but bring rate limits, authentication changes and per-record error handling. Files are simple to inspect and replay, yet they can be dropped in the wrong folder, arrive half-written or lose leading zeros if someone opens them in a spreadsheet. Whichever you choose, define the file or payload format, validate it on arrival and alert someone when a delivery is late. The [CRM integration guide](/blog/crm-integration/) compares connection methods.",
    articles: ["/blog/crm-integration/", "/blog/what-is-a-data-pipeline/"],
    related: ["crm-software", "marketing-data-engineering"]
  }),
  editorialFaq({
    id: "faq-data-integration-webhooks", category: "data-integration", subtopic: "Techniques and patterns", origin: "MarTech Blog content",
    question: "What is a webhook, and how is it used in data integration?",
    answer: "A webhook is a notification one system sends to a configured URL when a defined event happens, such as a form submission, a payment or a contact update. The receiving system then acts on it, for example by creating a CRM record. An API, by contrast, is the set of operations a system offers; an integration often uses a webhook to learn that something changed and an API call to fetch or write the details.\n\nA delivered webhook does not prove the business action finished. Providers differ in how they sign requests, retry failures and order events, so verify the sender, expect duplicate deliveries and reconcile missed events on a schedule. The [CRM integration guide](/blog/crm-integration/) describes these checks.",
    articles: ["/blog/crm-integration/", "/blog/server-side-tagging-guide/"],
    related: ["crm-software", "marketing-automation"]
  }),
  semrushFaq({
    id: "faq-data-integration-tools", category: "data-integration", subtopic: "Platforms and services", anchorId: "what-are-data-integration-tools",
    keyword: "what are data integration tools", intent: "Informational", volume: 260, difficulty: 29,
    secondaryKeywords: ["what is data integration tools"],
    question: "What are data integration tools?",
    answer: "Data integration tools are software that connects systems and moves, transforms or synchronizes their data. The category includes native app connectors inside CRM and marketing platforms, ETL and ELT services that load data into warehouses, integration platforms as a service (iPaaS) for application workflows, streaming and CDC tools, and reverse ETL tools that send warehouse data back to business apps.\n\nA single stack often uses more than one type. Compare options against the systems you must connect, the objects and custom fields each connector actually supports, required latency, data volume and pricing model, error handling and replay, security controls and who will operate the tool day to day. The [RevOps tech stack guide](/blog/revops-tech-stack-guide/) shows where these tools sit in a revenue stack.",
    articles: ["/blog/revops-tech-stack-guide/", "/blog/crm-integration/", "/blog/reverse-etl-and-data-clean-rooms/"],
    related: ["marketing-data-engineering", "data-warehouses", "marketing-technology"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-best-platforms", category: "data-integration", subtopic: "Platforms and services",
    keyword: "what are the best data integration platforms", intent: "Commercial", volume: 90, difficulty: 18,
    secondaryKeywords: ["what are the best cloud data integration tools", "what's the best etl software for large data integration", "which data integration platform is best for data democratization", "which data pipeline is best for data integration", "which etl platform is best for data integration"],
    question: "What are the best data integration platforms?",
    answer: "The best data integration platform is the one that fits your sources, volumes and team, so judge candidates against criteria rather than a ranking. MarTech Blog has not tested these platforms. For cloud tools, check native connectors for your exact apps and custom objects, where data is processed and stored, and how credentials are managed. For large-scale ETL, check incremental loading, CDC support, schema change handling, parallelism and how compute is billed as volume grows.\n\nIf the goal is governed self-service, often called data democratization, look for a catalog, lineage, role-based access and approval steps so business users can build flows without bypassing policy. For pipelines, check scheduling, dependencies, retries, alerting and replay of failed runs. Then run a pilot with your own messy records. The [MarTech vendor evaluation guide](/blog/martech-vendor-evaluation/) gives a scoring process.",
    articles: ["/blog/martech-vendor-evaluation/", "/blog/what-is-a-data-pipeline/", "/blog/revops-tech-stack-guide/"],
    related: ["marketing-technology", "marketing-data-engineering", "data-governance"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-cloud", category: "data-integration", subtopic: "Platforms and services", anchorId: "what-is-cloud-data-integration",
    keyword: "what is cloud data integration", intent: "", volume: 390, difficulty: 23,
    secondaryKeywords: ["what is integration in cloud computing"],
    question: "What is cloud data integration?",
    answer: "Cloud data integration connects cloud-hosted applications and data platforms with each other, and often with systems still running on premises. In cloud computing, integration covers two related jobs: application integration, where apps exchange events and trigger actions in each other (a new signup creating a CRM contact), and data integration, where data is moved or transformed for analysis (loading ad and CRM data into a cloud warehouse).\n\nBoth typically run on managed services: connectors, APIs, message queues and hosted pipelines. Before choosing an approach, check which sources are supported, the region where data is processed, how credentials and network access are controlled, transfer timing, how usage is billed and who responds when a run fails. The [reverse ETL and clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) covers one common cloud pattern.",
    articles: ["/blog/reverse-etl-and-data-clean-rooms/", "/blog/crm-integration/", "/blog/what-is-a-data-warehouse/"],
    related: ["data-warehouses", "marketing-data-engineering", "data-integrity"],
    sources: [sources.microsoftPipelines, local.azureIntegration]
  }),
  editorialFaq({
    id: "faq-data-integration-ipaas", category: "data-integration", subtopic: "Platforms and services", origin: "Authoritative documentation",
    question: "What is iPaaS?",
    answer: "iPaaS (integration platform as a service) is a cloud service that provides tools for connecting applications, systems and data across cloud and on-premises environments without building each connection from scratch. IBM describes it as a successor to earlier approaches such as custom code, middleware, enterprise application integration and the enterprise service bus.\n\nIn marketing operations, an iPaaS typically runs workflows like sending webinar registrants to the CRM, syncing product usage into the marketing automation platform or alerting a channel when a high-value account submits a form. It is strongest for event-driven application workflows. Large historical loads for reporting usually suit an ELT pipeline into a warehouse instead. Check connector depth, error queues and who can edit flows, because a quick visual builder can also make undocumented changes easy. The [CRM integration guide](/blog/crm-integration/) lists the tests to run.",
    articles: ["/blog/crm-integration/", "/blog/revops-tech-stack-guide/"],
    related: ["marketing-automation", "marketing-technology"],
    sources: [local.ipaas]
  }),
  semrushFaq({
    id: "faq-data-integration-oracle-data-integrator", category: "data-integration", subtopic: "Platforms and services",
    keyword: "what is oracle data integrator", intent: "Informational", volume: 210, difficulty: 25,
    secondaryKeywords: ["what is oracle data integration"],
    question: "What is Oracle Data Integrator?",
    answer: "Oracle Data Integrator (ODI) and OCI Data Integration are separate Oracle products. Oracle describes ODI as a data integration platform for batch loads and event-driven integration. OCI Data Integration is an OCI service for designing ETL/ELT flows and orchestrating data pipelines for analytics, data lakes, and warehouses.\n\nIf you searched for Oracle data integration broadly, first identify the product and deployment model you need. Do not treat ODI and OCI Data Integration as interchangeable; compare their current documentation and requirements with the [MarTech vendor evaluation process](/blog/martech-vendor-evaluation/).",
    articles: ["/blog/martech-vendor-evaluation/", "/blog/what-is-a-data-pipeline/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [local.odi, local.ociDataIntegration],
    researchStatus: "Researched"
  }),
  semrushFaq({
    id: "faq-data-integration-azure-integration-services", category: "data-integration", subtopic: "Platforms and services",
    keyword: "what are azure integration services", intent: "Informational", volume: 110, difficulty: 3,
    question: "What are Azure Integration Services?",
    answer: "Azure Integration Services is Microsoft's name for a group of Azure services used together to connect applications, data and processes. Microsoft lists Logic Apps for workflows, API Management for publishing and securing APIs, Service Bus for messaging, Event Grid for event routing, Data Factory for data pipelines and Azure Functions for custom code.\n\nA marketing example: Event Grid could route a new-customer event, a Logic Apps workflow could enrich it and create a CRM record, and Data Factory could load the same data nightly into a warehouse for reporting. Each service is configured and billed separately, so the work involves choosing the right pieces and monitoring them as one flow. Review current service details on Microsoft's site, and use the connection tests in the [CRM integration guide](/blog/crm-integration/) before relying on a new flow.",
    articles: ["/blog/crm-integration/", "/blog/what-is-a-data-pipeline/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [local.azureIntegration]
  }),
  semrushFaq({
    id: "faq-data-integration-informatica-idmc", category: "data-integration", subtopic: "Platforms and services",
    keyword: "what is informatica idmc", intent: "Informational", volume: 40, difficulty: 28,
    question: "What is Informatica IDMC?",
    answer: "Informatica IDMC (Intelligent Data Management Cloud) is Informatica's cloud data management platform. Informatica's platform page groups its services into data engineering (data integration, data quality and observability, application integration), AI and data governance (catalog, lineage and a data marketplace) and master data management, built on a shared metadata layer and its CLAIRE AI features. Salesforce reported completing its acquisition of Informatica in November 2025.\n\nIDMC is aimed at organizations that want integration, quality, governance and master data in one vendor platform. A marketing team would usually meet it through a central data team rather than buy it directly. If it is in your stack, ask how marketing sources connect, who owns the mappings and whether CRM and CDP data use the same customer master. The [data governance guide](/blog/what-is-data-governance/) explains the ownership questions.",
    articles: ["/blog/what-is-data-governance/", "/blog/what-is-a-data-catalog/"],
    related: ["data-governance", "marketing-data-engineering"],
    sources: [local.idmc, local.salesforceInformatica]
  }),
  semrushFaq({
    id: "faq-data-integration-sources", category: "data-integration", subtopic: "Implementation", anchorId: "how-to-integrate-data-from-different-sources",
    keyword: "how to integrate data from different sources", intent: "Informational", volume: 210, difficulty: 28,
    secondaryKeywords: ["how to integrate data from multiple sources", "how to integrate data"],
    question: "How do you integrate data from different sources?",
    answer: "Start with the receiving workflow or report, not the sources. List the fields it needs, define what each one means and decide which source is authoritative when two systems disagree. Then map source fields to those definitions, choose a transfer pattern and refresh interval, set rules for matching duplicates and handling blanks, and decide where failed records go.\n\nBefore launch, test with realistic records: a duplicate, a missing required value, an unusual character set and a conflicting update. After launch, compare counts between source and destination and assign an owner to alerts. The [customer data integration guide](/blog/customer-data-integration/) walks through source-to-destination planning, and the [CRM database guide](/blog/crm-database-guide/) covers keys and relationships.",
    articles: ["/blog/customer-data-integration/", "/blog/crm-database-guide/", "/blog/customer-data-management/"],
    related: ["data-integrity", "marketing-data-engineering", "marketing-reporting"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-multiple-sources-safely", category: "data-integration", subtopic: "Implementation",
    keyword: "how to integrate multiple data sources safely", intent: "Informational", volume: 70, difficulty: 28,
    question: "How do you integrate multiple data sources safely?",
    answer: "Safe integration limits what moves, who can see it and how much damage a mistake can do. Move only the fields the use case needs, use dedicated service accounts with the narrowest permissions the connector allows, store credentials in a secrets manager rather than in scripts, and encrypt data in transit.\n\nProtect the destination too. Test new mappings in a sandbox or on a small batch, take a backup before bulk updates, and block writes to fields the integration does not own. Check that consent and opt-out flags travel with the records, so a combined profile does not reach a channel the person declined. Keep logs of what changed and when, without copying personal data into the logs themselves. The [customer data integration guide](/blog/customer-data-integration/) includes a privacy and security checklist.",
    articles: ["/blog/customer-data-integration/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["data-integrity", "consent-management", "data-governance"]
  }),
  semrushFaq({
    id: "faq-data-integration-consistent-data-models", category: "data-integration", subtopic: "Implementation",
    keyword: "how to maintain consistent data models across integrations", intent: "Informational", volume: 90, difficulty: 14,
    question: "How do you maintain consistent data models across integrations?",
    answer: "Keep one documented definition for each shared entity and field, and make every integration map to it instead of mapping systems directly to each other. For example, define lifecycle stage once, with its allowed values, owner and source system, then have the CRM, the automation platform and the warehouse each map their own labels to that list.\n\nThree habits keep the model stable. Use stable identifiers (a CRM ID or customer key, never a name) to join records. Treat changes to shared fields as reviewed changes, with notice to the teams whose syncs depend on them. Run automated checks that flag unmapped values, such as a new picklist option that appears in one system but not the others. The [data governance guide](/blog/what-is-data-governance/) covers change control, and a [data catalog](/blog/what-is-a-data-catalog/) can hold the definitions.",
    articles: ["/blog/what-is-data-governance/", "/blog/what-is-a-data-catalog/", "/blog/crm-integration/"],
    related: ["data-governance", "marketing-data-engineering", "crm-software"],
    sources: [sources.microsoftPipelines]
  }),
  editorialFaq({
    id: "faq-data-integration-field-mapping", category: "data-integration", subtopic: "Implementation", origin: "MarTech Blog content",
    question: "What is field mapping in data integration?",
    answer: "Field mapping is the documented link between a field in the source system and the field it updates in the destination, along with the rules for transforming the value. A map entry for a lead source field, for example, records the source field name, the destination field, the allowed values on each side, how unknown values are handled, the sync direction and which system wins a conflict.\n\nMost integration errors trace back to the map: a free-text field feeding a picklist, a date in a different time zone, a blank overwriting a good value or one label meaning two things to two teams. Write the map before configuring the connector, review it with the owners of both systems and keep it updated when fields change. The [CRM integration guide](/blog/crm-integration/) shows the columns a field map needs.",
    articles: ["/blog/crm-integration/", "/blog/crm-marketing-automation-integration/"],
    related: ["crm-software", "data-integrity"]
  }),
  editorialFaq({
    id: "faq-data-integration-sync-conflicts", category: "data-integration", subtopic: "Implementation", origin: "MarTech Blog content",
    question: "How should a two-way sync decide which system wins a conflict?",
    answer: "Decide ownership per field, not per system. For each field that syncs in both directions, name the system authorized to change it for the workflow, and let that system's value win. Sales stage might belong to the CRM, email subscription status to the email platform and billing status to the finance system.\n\nA \"most recent timestamp wins\" rule looks simple but can let an automated update overwrite a deliberate correction, and clock differences or delayed messages make ordering unreliable. Also decide whether a blank value may overwrite a filled one, which is a common cause of lost data. Where a field does not need to flow both ways, use a one-way sync, which is easier to audit. The [CRM and marketing automation integration guide](/blog/crm-marketing-automation-integration/) covers these rules.",
    articles: ["/blog/crm-marketing-automation-integration/", "/blog/crm-integration/"],
    related: ["crm-software", "marketing-automation", "data-integrity"]
  }),
  semrushFaq({
    id: "faq-data-integration-online-offline", category: "data-integration", subtopic: "Implementation",
    keyword: "how to integrate online and offline data", intent: "Informational", volume: 70, difficulty: 7,
    question: "How do you integrate online and offline data?",
    answer: "Connect online and offline data through an identifier captured at both points, where the match is sufficiently reliable and the proposed use is permitted. Online activity may include cookies, click IDs, form fills and logins; offline activity may include store transactions, call-center logs, event scans and closed deals in a CRM. A loyalty ID, an email address supplied at checkout or a click ID stored on a CRM lead can support a match, but shared identifiers are not proof of identity.\n\nAdvertising platforms may accept offline conversion data. Google Ads documents offline conversion imports and enhanced conversions for leads, which use customer-provided data to help match offline outcomes to ad interactions. Before matching or uploading, document the applicable basis and notices, honor relevant choices, and check the platform's current requirements. Expect that some records will not match. The [first-party data guide](/blog/first-party-and-zero-party-data/) covers collection, and the [identity resolution guide](/blog/customer-identity-resolution/) covers matching.",
    articles: ["/blog/first-party-and-zero-party-data/", "/blog/customer-identity-resolution/", "/blog/marketing-attribution-models/"],
    related: ["identity-resolution", "first-party-data", "marketing-attribution"],
    sources: [local.offlineImports, local.enhancedConversionsLeads]
  }),
  semrushFaq({
    id: "faq-data-integration-downstream", category: "data-integration", subtopic: "Implementation",
    keyword: "why do i need downstream data integration", intent: "Informational", volume: 40, difficulty: 18,
    question: "Why do you need downstream data integration?",
    answer: "Downstream integration sends modeled or combined data from a central store, such as a warehouse or CDP, back to the tools where people and campaigns act on it. Without it, a lead score, a churn-risk flag or a customer lifetime value calculated in the warehouse stays in a dashboard instead of reaching the CRM view a rep uses or the audience an ad platform targets.\n\nThis direction carries more risk than loading data for reporting, because it changes operational records. Limit writes to fields the warehouse owns, test on a sample before a full sync, keep suppression and consent flags in the payload and monitor for failed or partial updates. The [reverse ETL and data clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) explains the pattern and its controls.",
    articles: ["/blog/reverse-etl-and-data-clean-rooms/", "/blog/what-is-a-customer-data-platform/"],
    related: ["marketing-data-engineering", "customer-data-platforms", "data-warehouses"],
    sources: [sources.microsoftPipelines]
  }),
  editorialFaq({
    id: "faq-data-integration-monitoring-failures", category: "data-integration", subtopic: "Operations, costs and risks", origin: "MarTech Blog content",
    question: "How do you monitor an integration and handle failed records?",
    answer: "Monitor the outcome, not only the connection. Track run success, the number of records read, written and rejected, data freshness at the destination and the age of the oldest unprocessed error. Send alerts to a named owner with a backup, and include which records and downstream reports are affected.\n\nClassify failures before replaying them. A timeout or brief outage usually suits an automatic retry with a limit. A missing required field, an invalid value or an ambiguous match needs a person to correct the record first, because retrying repeats the same failure or applies a bad update twice. Design writes so a safe retry does not create duplicate tasks or records, and review the error queue on a fixed schedule. The [data pipeline guide](/blog/what-is-a-data-pipeline/) lists what to monitor first.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/crm-integration/", "/blog/what-is-data-observability/"],
    related: ["marketing-data-engineering", "data-integrity"]
  }),
  semrushFaq({
    id: "faq-data-integration-project-problems", category: "data-integration", subtopic: "Operations, costs and risks",
    keyword: "what problems often happen in data integration projects", intent: "Informational", volume: 90, difficulty: 18,
    question: "What problems often happen in data integration projects?",
    answer: "The common problems are mismatched identifiers (the same customer with different keys in each system), unclear field ownership, inconsistent values such as free text against picklists, duplicates created by the integration itself and connectors that do not support the custom objects the team assumed they did.\n\nOperational problems follow after launch: API rate limits, expired credentials, schema changes in a source, silent partial failures and no one assigned to the error queue. Many projects also underestimate the cleanup needed before the first sync and the testing of edge cases. Reduce the risk by agreeing the field map and owners first, cleaning a sample, testing failure scenarios and naming who monitors each connection. The [CRM integration guide](/blog/crm-integration/) and [CRM migration guide](/blog/crm-migration/) cover these steps.",
    articles: ["/blog/crm-integration/", "/blog/crm-migration/", "/blog/customer-data-integration/"],
    related: ["data-integrity", "crm-software", "marketing-data-engineering"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-hidden-costs", category: "data-integration", subtopic: "Operations, costs and risks",
    keyword: "what are the hidden costs of data integration platform implementation", intent: "Informational", volume: 50, difficulty: 10,
    question: "What are the hidden costs of implementing a data integration platform?",
    answer: "The license is usually the visible part. Hidden costs come from usage-based pricing (rows, tasks, connectors or compute that grow with volume), premium connectors or API access fees in the source apps, and warehouse compute triggered by every load and transformation.\n\nPeople costs are often larger: mapping and cleaning data before the first sync, building custom connectors for unsupported systems, testing, documentation and the ongoing time someone spends on failed runs, schema changes and credential renewals. Add the cost of a sandbox environment, security review and eventual migration if you switch platforms. Ask vendors to price your projected volume a year out, not today's, and model it with the [MarTech stack cost calculator](/tools/martech-stack-cost-calculator/).",
    articles: ["/tools/martech-stack-cost-calculator/", "/blog/martech-roi-calculation/", "/blog/martech-budget-2027/"],
    related: ["marketing-technology", "marketing-data-engineering"],
    sources: [sources.microsoftPipelines]
  }),
  semrushFaq({
    id: "faq-data-integration-sonar-code-analysis", category: "data-integration", subtopic: "Tools and code quality",
    keyword: "what is sonar for data integration platforms", intent: "Informational", volume: 90, difficulty: 10,
    secondaryKeywords: ["what is sonar for data integration platforms or etl tools"],
    question: "What is SonarQube used for in data integration and ETL?",
    answer: "If you mean SonarQube, it is a static code-analysis platform, not an ETL or data integration service. A data team can use it to review supported source code in a pipeline repository. SonarSource lists languages such as PL/SQL and T-SQL, with coverage depending on the SonarQube product and edition. SonarQube can check supported pipeline code, but it does not extract, transform, load, or schedule the data. Check the current language and edition support for the repository you plan to analyze. The [data pipeline guide](/blog/what-is-a-data-pipeline/) explains the pipeline work itself.",
    articles: ["/blog/what-is-a-data-pipeline/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [local.sonarLanguages],
    researchStatus: "Researched"
  })
];

export default faqs;
