import { editorialFaq, source, sources, type FAQ } from "../model.ts";

const local = {
  dbtIntro: source("What is dbt?", "https://docs.getdbt.com/docs/introduction", "dbt Labs"),
  dbtTests: source("Add data tests to your DAG", "https://docs.getdbt.com/docs/build/data-tests", "dbt Labs"),
  dbtIncremental: source("Configure incremental models", "https://docs.getdbt.com/docs/build/incremental-models", "dbt Labs"),
  dbtIncrementalStrategy: source("About incremental strategy", "https://docs.getdbt.com/docs/build/incremental-strategy", "dbt Labs", "2027-01-02"),
  dbtSnapshots: source("Add snapshots to your DAG", "https://docs.getdbt.com/docs/build/snapshots", "dbt Labs"),
  dbtSources: source("Add sources to your DAG", "https://docs.getdbt.com/docs/build/sources", "dbt Labs"),
  dbtContracts: source("Model contracts", "https://docs.getdbt.com/docs/mesh/govern/model-contracts", "dbt Labs"),
  airflowDags: source("Dags", "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html", "Apache Airflow"),
  airflowBestPractices: source("Best Practices", "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html", "Apache Airflow"),
  airflowBackfill: source("Backfill", "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html", "Apache Airflow"),
  starSchema: source("Understand star schema and the importance for Power BI", "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema", "Microsoft Learn"),
  nistPii: source("Guide to Protecting the Confidentiality of Personally Identifiable Information (PII)", "https://csrc.nist.gov/pubs/sp/800/122/final", "NIST CSRC"),
  googleAdsConversionData: source("Understand your conversion tracking data", "https://support.google.com/google-ads/answer/6270625?hl=en", "Google Ads Help"),
  googleAdsConversionMeasurement: source("About conversion measurement", "https://support.google.com/google-ads/answer/1722022?hl=en", "Google Ads Help", "2027-01-02")
};

const faqs: FAQ[] = [
  editorialFaq({
    id: "faq-marketing-data-engineering", category: "marketing-data-engineering", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is marketing data engineering?",
    answer: "Marketing data engineering is the work of building and running the pipelines and data models that turn raw marketing data into tables people can trust for reporting and activation. Typical inputs are ad platform spend, web analytics events, CRM records and email engagement. Typical outputs are modeled warehouse tables, dashboards and audience syncs.\n\nThe work covers ingestion, transformation, testing, orchestration, access control and monitoring. Microsoft's modern data warehouse playbook describes the same flow as four stages: ingest, transform, model and serve. A useful scope check: if a campaign manager asks why yesterday's spend is missing, the process should show which step failed and who owns the fix. See [what a data pipeline does](/blog/what-is-a-data-pipeline/) and [how a data warehouse models data](/blog/what-is-a-data-warehouse/) for the underlying concepts.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-a-data-warehouse/", "/blog/reverse-etl-and-data-clean-rooms/", "/blog/customer-data-management/", "/blog/crm-integration/"],
    related: ["data-integration", "data-warehouses", "data-governance"],
    sources: [sources.dataWarehouse, sources.microsoftPipelines]
  }),
  editorialFaq({
    id: "faq-data-engineering-marketing-data-engineer-role", category: "marketing-data-engineering", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What does a marketing data engineer do?",
    answer: "A marketing data engineer builds and maintains the pipelines, models and checks that move data from marketing and sales tools into analysis and activation systems. Day to day, that means writing transformation code, agreeing data contracts with source owners, adding tests at pipeline boundaries, planning backfills and responding when a load fails or a field changes.\n\nThe role sits between marketing operations and the wider data team. A marketing technologist often frames the business question and field meanings, then knows when to bring in engineering for implementation, as the guide to [marketing technologist skills](/blog/marketing-technologist-skills/) describes. The engineer turns those definitions into repeatable jobs with named owners and alerts, following the practices in [the data pipeline guide](/blog/what-is-a-data-pipeline/). In smaller teams one person may cover both roles, and written field definitions still matter because the next person will need them.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/marketing-technologist-skills/"],
    related: ["marketing-technology", "data-warehouses", "data-integration"]
  }),
  editorialFaq({
    id: "faq-etl-vs-elt", category: "marketing-data-engineering", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is the difference between ETL and ELT?",
    answer: "ETL transforms data before loading it into the destination, while ELT loads the extracted data first and transforms it inside the destination, usually a cloud warehouse or lake. Microsoft's ETL guidance describes both patterns, and its modern data warehouse playbook notes that ELT is preferred there: data lands in the lake as it is and is transformed afterwards.\n\nFor marketing data, ELT keeps the raw ad, CRM and event records available, so you can rebuild a model when a definition changes, such as what counts as a qualified lead. ETL can suit cases where sensitive fields should be removed or masked before they reach the destination. Neither pattern decides batch versus streaming, and neither removes the need to test the output. The [data pipeline guide](/blog/what-is-a-data-pipeline/) covers that distinction, and [reverse ETL](/blog/reverse-etl-and-data-clean-rooms/) describes data moving in the opposite direction.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/reverse-etl-and-data-clean-rooms/", "/blog/customer-data-management/"],
    related: ["data-integration", "data-warehouses", "data-governance"],
    sources: [sources.microsoftPipelines, sources.dataWarehouse]
  }),
  editorialFaq({
    id: "faq-data-engineering-fact-dimension-tables", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "Authoritative documentation",
    question: "What are fact and dimension tables in marketing data?",
    answer: "Fact tables record measurable events, such as daily ad spend, sessions, form submissions or closed deals, while dimension tables describe the things those events relate to, such as campaigns, channels, accounts and dates. Microsoft's star schema guidance explains that fact tables hold dimension key columns plus numeric measures, and that dimension tables support filtering and grouping.\n\nA marketing example: a daily ad performance fact table has one row per campaign per day with spend, impressions and clicks, plus keys to a campaign dimension (name, channel, objective, owner) and a date dimension. Reports filter by channel or month through the dimensions and sum the measures from the fact. Keep descriptive text out of fact tables where you can, because renaming a campaign should change one dimension row rather than thousands of fact rows. The [data warehouse guide](/blog/what-is-a-data-warehouse/) walks through the same structure.",
    articles: ["/blog/what-is-a-data-warehouse/", "/blog/marketing-kpis/"],
    related: ["data-warehouses", "marketing-reporting"],
    sources: [local.starSchema]
  }),
  editorialFaq({
    id: "faq-data-engineering-table-grain", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "MarTech Blog content",
    question: "What does grain mean in a data model?",
    answer: "Grain is what one row in a table represents, for example one row per campaign per day, or one row per lead per form submission. Defining it before you write a model prevents double counting when tables are joined.\n\nThe [data warehouse guide](/blog/what-is-a-data-warehouse/) gives a simple case: joining 100 campaigns to an interaction table with 4 rows per campaign returns 400 rows, so a plain row count overstates campaigns by 300. Counting distinct campaign IDs, or aggregating interactions to campaign level before the join, fixes it. Write the grain in each model's description, add a uniqueness test on the columns that define it, and treat any join that changes the grain as a deliberate decision rather than a side effect.",
    articles: ["/blog/what-is-a-data-warehouse/", "/blog/marketing-kpis/"],
    related: ["data-warehouses", "marketing-reporting"],
    sources: [local.starSchema]
  }),
  editorialFaq({
    id: "faq-data-engineering-slowly-changing-dimensions", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "Authoritative documentation",
    question: "What is a slowly changing dimension?",
    answer: "A slowly changing dimension is a dimension whose attributes change occasionally, such as an account's industry, a sales rep's territory or a campaign's owner, so the model has to decide whether to keep the old values. Microsoft's star schema guidance describes Type 1, which overwrites the old value, and Type 2, which adds a new versioned row with start and end dates so facts can be reported against the value in effect at the time.\n\nThe choice changes reports. If an account moves from the SMB segment to enterprise, Type 1 restates all its past pipeline as enterprise, while Type 2 keeps last year's deals under SMB. dbt snapshots implement Type 2 by recording changes to a mutable source table with valid-from and valid-to columns. Decide per attribute and tell report users which view they are seeing, because the [data warehouse guide](/blog/what-is-a-data-warehouse/) notes that current and historical values answer different questions.",
    articles: ["/blog/what-is-a-data-warehouse/", "/blog/crm-analytics/"],
    related: ["data-warehouses", "crm-software"],
    sources: [local.starSchema, local.dbtSnapshots]
  }),
  editorialFaq({
    id: "faq-data-engineering-dbt-role", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "Authoritative documentation",
    question: "What does dbt do in a marketing data stack?",
    answer: "dbt handles the transformation step: it runs models, written mainly as SQL select statements, inside your warehouse to turn raw loaded tables into cleaned and modeled ones. It does not extract data from ad platforms or CRMs, so a separate ingestion tool or pipeline loads those first. dbt's documentation describes the practices built around the SQL, including version control, testing, modular models, documentation and CI/CD.\n\nIn a marketing stack, a typical layout has staging models that rename and type-cast each source (one per ad platform, for example), intermediate models that join or deduplicate, and final models such as daily channel performance. Because models reference each other, dbt works out the run order, so you do not maintain it by hand. Stored procedures or other transformation tools can do the same job, and the [data pipeline guide](/blog/what-is-a-data-pipeline/) covers reliability practices that apply whichever tool you choose.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/composable-and-headless-martech/"],
    related: ["data-warehouses", "data-integration"],
    sources: [local.dbtIntro]
  }),
  editorialFaq({
    id: "faq-data-engineering-multi-platform-ad-spend", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "MarTech Blog content",
    question: "How do you combine ad spend from several ad platforms in one model?",
    answer: "Build one staging model per platform, map each to a shared set of columns, then union them into a single table at a declared grain, such as one row per platform, account, campaign and day. Typical shared columns are date, platform, account ID, campaign ID, campaign name, spend, currency, impressions and clicks.\n\nDecide three rules before the union. Time zone: platforms and accounts can report days in different time zones, so record each source's reporting time zone instead of mixing them silently. Currency: store the original amount and currency, and convert with a documented rate table. Conversions: keep platform-reported conversions in separate, labeled columns rather than adding them together, because each platform applies its own counting and attribution settings; Google Ads, for example, can report fractional and modeled conversions dated to the click. The [data warehouse guide](/blog/what-is-a-data-warehouse/) lists time zones, filters and duplicate handling among the first checks when totals disagree, and [marketing attribution models](/blog/marketing-attribution-models/) covers how credit rules differ.",
    articles: ["/blog/what-is-a-data-warehouse/", "/blog/marketing-attribution-models/", "/blog/utm-campaign-tracking-guide/"],
    related: ["ppc-advertising", "marketing-reporting", "marketing-attribution"],
    sources: [local.googleAdsConversionData]
  }),
  editorialFaq({
    id: "faq-data-engineering-incremental-models", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "Authoritative documentation",
    question: "What is an incremental model, and when should you use one?",
    answer: "An incremental model processes selected new or changed rows on later runs instead of rebuilding the whole table each time. dbt builds the full table on the first run. How it handles rows that already exist depends on the adapter and incremental strategy: for example, a supported merge strategy with a unique key can update matched rows, while an append strategy adds rows. Check the strategy your adapter supports to avoid unintended duplicates. Incremental models can reduce work on large tables, but the benefit depends on the workload.\n\nUse one when a table is large and rebuilding it on every run is slow or expensive, such as raw web events or email engagement logs. Keep small tables, like a campaign list, as full rebuilds, because incremental logic adds failure modes. Two common ones in marketing data are late records that fall outside the filter window and source rows that change after loading, such as conversions credited back to an earlier click date. Reprocess an appropriate lookback window on each run, and schedule an occasional full refresh where it fits the workload. The [data pipeline guide](/blog/what-is-a-data-pipeline/) covers late-data policies.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-a-data-warehouse/"],
    related: ["data-warehouses", "data-integration"],
    sources: [local.dbtIncremental, local.dbtIncrementalStrategy]
  }),
  editorialFaq({
    id: "faq-data-engineering-version-control", category: "marketing-data-engineering", subtopic: "Modeling and transformation", origin: "Authoritative documentation",
    question: "Why should data transformations go through version control and code review?",
    answer: "Version control and code review show who changed a metric's logic, when and why, and give a second person the chance to catch an error before it reaches every dashboard that reads the table. dbt's documentation lists version control, testing and CI/CD among the software engineering practices it applies to analytics code.\n\nA practical setup keeps transformation SQL in a Git repository, requires a pull request for each change, and runs the affected models and tests in a development schema before merging. The pull request should say which reports change and whether history is restated. For example, raising the score threshold for a marketing-qualified lead will shift past MQL counts, so reviewers and [KPI owners](/blog/marketing-kpis/) need to know before it ships. If a change does go wrong, the commit history gives you a known-good version to roll back to.",
    articles: ["/blog/marketing-kpis/", "/blog/what-is-a-data-pipeline/"],
    related: ["data-governance", "marketing-reporting"],
    sources: [local.dbtIntro]
  }),
  editorialFaq({
    id: "faq-data-engineering-orchestration", category: "marketing-data-engineering", subtopic: "Orchestration", origin: "Authoritative documentation",
    question: "What is data orchestration?",
    answer: "Data orchestration is the scheduling and coordination of pipeline tasks so they run in the right order, retry when they fail, and hold back downstream work until upstream steps finish. In Apache Airflow, a Dag holds that definition: the schedule, the tasks, the dependencies between them, and settings such as retries and timeouts.\n\nA marketing example: load ad spend and CRM opportunities, run transformation models only after both loads succeed, run tests, then refresh the dashboard extract and the CRM sync. Without orchestration, those steps tend to run on separate timers, and a late load can produce a dashboard built from half-updated tables. Give every Dag an owner and an alert route, and cap retries; the [data pipeline guide](/blog/what-is-a-data-pipeline/) lists unbounded retries among common pipeline mistakes.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-marketing-operations/"],
    related: ["data-integration", "marketing-automation"],
    sources: [local.airflowDags]
  }),
  editorialFaq({
    id: "faq-data-engineering-idempotent-tasks", category: "marketing-data-engineering", subtopic: "Orchestration", origin: "Authoritative documentation",
    question: "Why should pipeline tasks be idempotent?",
    answer: "Idempotent tasks produce the same result whether they run once or several times, which matters because orchestrators retry failed tasks and people rerun jobs during incidents. If a task appends rows on every run, a retry after a timeout can load yesterday's spend twice and inflate every report that reads it.\n\nApache Airflow's best practices say to treat tasks like database transactions, use UPSERT rather than INSERT, read and write a specific partition, and avoid relying on the current time inside a task. In practice, a daily ad spend task should overwrite the partition for its own date, or merge on a stable key such as date, platform and campaign ID. The same idea applies to syncs that write to other systems: the [data pipeline guide](/blog/what-is-a-data-pipeline/) recommends idempotent writes or a stable event key, so a retry does not repeat a side effect such as creating a duplicate CRM record.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/crm-integration/"],
    related: ["data-integration", "data-integrity"],
    sources: [local.airflowBestPractices]
  }),
  editorialFaq({
    id: "faq-data-engineering-backfill", category: "marketing-data-engineering", subtopic: "Orchestration", origin: "Authoritative documentation",
    question: "How do you backfill historical marketing data safely?",
    answer: "Backfill safely by defining the date range, testing a small replay, and telling the people who use the data before you overwrite anything. The [data pipeline guide](/blog/what-is-a-data-pipeline/) also recommends deciding in advance whether the backfill replaces existing rows or appends to them.\n\nApache Airflow's backfill feature runs a Dag for past dates, lets you choose whether to reprocess missing, failed or all runs, limits how many run at once, and supports a dry run to preview them. Those controls matter for marketing sources, because many ad platform and CRM APIs apply rate limits, and a large parallel backfill can exhaust them or slow the daily load. Start with one week, compare totals against the source platform for that week, then widen the range. Backfills only work cleanly when tasks are idempotent; otherwise, rerunning a date adds duplicate rows.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/customer-data-integration/"],
    related: ["data-integration", "data-warehouses"],
    sources: [local.airflowBackfill]
  }),
  editorialFaq({
    id: "faq-marketing-pipeline-monitoring", category: "marketing-data-engineering", subtopic: "Testing and monitoring", origin: "Authoritative documentation",
    question: "What should teams monitor in marketing data pipelines?",
    answer: "Monitor whether each expected dataset arrived on time, whether its volume and schema look normal, whether quality tests passed, and whether downstream tables and destinations refreshed. A job that finished successfully can still load the wrong data, so track run status and data checks separately.\n\nA practical set for marketing pipelines: freshness of each source (for example, the latest date in the ad spend table), row counts against the previous comparable day, new or missing columns, failed tests, run duration, retries and warehouse cost. dbt can calculate source freshness and run tests on sources and models. Route each alert to a named owner with enough context to start investigating, and decide how report users hear about late or incomplete data. The [data pipeline guide](/blog/what-is-a-data-pipeline/) lists these signals, and [data observability](/blog/what-is-data-observability/) covers how to respond when one fires.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-data-observability/", "/blog/reverse-etl-and-data-clean-rooms/", "/blog/customer-data-management/", "/blog/crm-analytics/"],
    related: ["data-integration", "data-warehouses", "data-integrity"],
    sources: [sources.dataWarehouse, sources.microsoftPipelines, local.dbtSources, local.dbtTests]
  }),
  editorialFaq({
    id: "faq-data-engineering-data-tests", category: "marketing-data-engineering", subtopic: "Testing and monitoring", origin: "Authoritative documentation",
    question: "What data tests should a marketing pipeline run?",
    answer: "Start with tests that catch the errors most likely to reach a report: missing required values, duplicate keys, broken relationships between tables, and values outside an allowed list. dbt ships four generic tests for these, named not_null, unique, relationships and accepted_values. It also supports singular tests, which are SQL queries that return failing rows, so zero rows means the test passed.\n\nMarketing examples: campaign_id is not null and unique in the campaign dimension; every opportunity's campaign_id exists in that dimension; channel only contains values from your channel taxonomy; daily spend is never negative. Add row-count and freshness checks at the source boundary, and test the grain of every fact table. Decide which failures should stop the pipeline and which should only warn, because a test that blocks the morning dashboard has a cost too. The [data pipeline guide](/blog/what-is-a-data-pipeline/) lists the boundary checks worth adding first, and [data quality](/blog/what-is-data-quality/) covers how to set the standards behind them.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-data-quality/"],
    related: ["data-integrity", "data-governance"],
    sources: [local.dbtTests]
  }),
  editorialFaq({
    id: "faq-data-engineering-observability-vs-monitoring", category: "marketing-data-engineering", subtopic: "Testing and monitoring", origin: "MarTech Blog content",
    question: "How is data observability different from pipeline monitoring?",
    answer: "Pipeline monitoring tells you whether jobs ran, while data observability tells you whether the data those jobs produced still looks as expected. A load can succeed and still deliver half the usual rows, a renamed column or a stalled source.\n\nThe [data observability guide](/blog/what-is-data-observability/) groups the signals as freshness, volume, schema, completeness, distribution and reconciliation against a trusted total. Each has limits: a normal row count does not prove the values are right, and an alert is a prompt to investigate, not a diagnosis. Observability also differs from data quality, which asks whether data is fit for a specific use, such as whether a lead list is complete enough for a territory report. Use both layers, with an owner for each: job monitoring finds failed runs, and data signals find bad output that ran successfully, as the [data pipeline guide](/blog/what-is-a-data-pipeline/) explains.",
    articles: ["/blog/what-is-data-observability/", "/blog/what-is-a-data-pipeline/", "/blog/what-is-data-quality/"],
    related: ["data-integrity", "data-governance"]
  }),
  editorialFaq({
    id: "faq-data-engineering-freshness-threshold", category: "marketing-data-engineering", subtopic: "Testing and monitoring", origin: "Authoritative documentation",
    question: "How do you set a freshness threshold for a marketing dataset?",
    answer: "Set the threshold from the decision the data supports and the source's normal delivery pattern, not from how often the job runs. If paid media managers adjust budgets each morning, yesterday's spend must be loaded before that meeting; a weekly board report can tolerate more delay.\n\nCheck when each source usually delivers complete data, because some platforms revise recent days after the first load, so a table can be fresh without being final. Then set two levels: a warning when data is later than usual, and an error when it is too late for the decision. dbt can capture source freshness and compare it with warning and error thresholds you configure, and its documentation describes freshness as part of defining service levels for a warehouse. Record the threshold, owner and notification path in the dataset's documentation. The [data observability guide](/blog/what-is-data-observability/) covers what to do when a threshold is breached.",
    articles: ["/blog/what-is-data-observability/", "/blog/marketing-kpis/"],
    related: ["marketing-reporting", "data-governance"],
    sources: [local.dbtSources]
  }),
  editorialFaq({
    id: "faq-data-engineering-incident-runbook", category: "marketing-data-engineering", subtopic: "Testing and monitoring", origin: "MarTech Blog content",
    question: "What should a data incident runbook include?",
    answer: "A data incident runbook should say who acknowledges an alert, how to stop bad data spreading, how to find the scope and cause, how to confirm the fix, and who tells the people using the data. The [data observability guide](/blog/what-is-data-observability/) orders these as acknowledge, limit exposure, scope, investigate and correct, validate recovery, and notify consumers.\n\nFor marketing data, limiting exposure might mean pausing a CRM sync or an audience export so a broken model does not overwrite lead fields or send the wrong segment to an ad platform. Scoping means listing which tables, dashboards and destinations read the affected data and which dates are wrong; [data lineage](/blog/what-is-data-lineage/) makes that step faster. Validation should compare the corrected output against an independent total, such as spend in the platform's own interface. Afterwards, keep a short note with the cause and the check that would have caught it sooner.",
    articles: ["/blog/what-is-data-observability/", "/blog/what-is-data-lineage/"],
    related: ["data-governance", "data-integrity"]
  }),
  editorialFaq({
    id: "faq-data-engineering-data-contract", category: "marketing-data-engineering", subtopic: "Contracts and activation", origin: "Authoritative documentation",
    question: "What is a data contract?",
    answer: "A data contract is a written agreement between the owner of a data source and the people who depend on it, stating what the data will contain and how changes will be handled. The [data pipeline guide](/blog/what-is-a-data-pipeline/) lists what a contract usually covers: the grain, required fields, identifiers, what each timestamp means and its time zone, update frequency, how deletions appear, who owns it, and how late, duplicate or missing-key records are handled.\n\nSome tools enforce part of a contract in code. dbt model contracts, for example, declare the expected column names and data types for a model, and the build fails if the output does not match. That catches structural changes but not changes in meaning: a field can keep its name and type while its definition shifts. dbt's guidance also notes that adding contracts too early can create maintenance work, so start with the shared models that many reports or syncs depend on.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-data-governance/"],
    related: ["data-governance", "data-integration"],
    sources: [local.dbtContracts]
  }),
  editorialFaq({
    id: "faq-data-engineering-source-schema-changes", category: "marketing-data-engineering", subtopic: "Contracts and activation", origin: "MarTech Blog content",
    question: "How should you handle a schema change from a marketing data source?",
    answer: "Detect the change at the pipeline boundary, keep it from silently breaking downstream models, and agree with the source owner how to adapt. The [data pipeline guide](/blog/what-is-a-data-pipeline/) names silent schema drift as a common pipeline mistake.\n\nSchema changes in marketing sources include a renamed CRM field, a new picklist value, an ad platform API change that renames a metric, or a custom form field that switches from text to a number. Add a schema check on raw tables so a new, missing or retyped column raises an alert. Map raw columns to stable names in a staging model, so a rename needs only one fix. For a new picklist or channel value, an accepted-values test flags it before a report drops the records into an unlabeled bucket. Then update the contract, the mapping and any affected reports, and note the change date so historical comparisons stay explainable. The [CRM integration guide](/blog/crm-integration/) covers field mapping on the CRM side.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/crm-integration/"],
    related: ["data-integration", "crm-software"]
  }),
  editorialFaq({
    id: "faq-data-engineering-reverse-etl", category: "marketing-data-engineering", subtopic: "Contracts and activation", origin: "MarTech Blog content",
    question: "What is reverse ETL?",
    answer: "Reverse ETL copies selected data from a warehouse back into operational tools, such as a CRM, marketing automation platform or ad audience, so teams can act on modeled data where they work. A common example is syncing a lead score or a product usage flag from the warehouse to a field on CRM contact records.\n\nThe [reverse ETL and data clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) stresses defining destination behaviour before the first sync: which system is authoritative for each field, which key matches records, how additions, changes and removals are handled, and what happens when a value is blank or stale. A warehouse value should not overwrite an authoritative field such as an email opt-out. Compare reverse ETL with a native integration or a manual export first. For vendor options, [Segment alternatives for warehouse and CDP choices](/comparisons/segment-alternatives/) compares tools that offer reverse ETL.",
    articles: ["/blog/reverse-etl-and-data-clean-rooms/", "/blog/composable-vs-packaged-cdp/"],
    comparisons: ["/comparisons/segment-alternatives/"],
    related: ["customer-data-platforms", "data-warehouses", "crm-software"]
  }),
  editorialFaq({
    id: "faq-data-engineering-reverse-etl-testing", category: "marketing-data-engineering", subtopic: "Contracts and activation", origin: "MarTech Blog content",
    question: "How do you test a reverse ETL sync before it updates a CRM?",
    answer: "Run the sync against a sandbox or a small, named set of test records first, and check each type of change it can make before it touches the full CRM. The [reverse ETL and data clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) lists the cases to cover: a new match, an update, a removal, an ambiguous match, a blank field, a failed destination and a delayed source.\n\nWrite the expected result for each case before running it. A blank warehouse value, for example, should usually leave the CRM field alone rather than erase it, and a delayed source should pause the sync instead of pushing stale scores. Confirm that failures appear somewhere a person will see them, not only in the tool's logs. After launch, reconcile a sample of records between the warehouse model and the CRM. The [CRM integration guide](/blog/crm-integration/) covers sync testing and recovery steps that apply here too.",
    articles: ["/blog/reverse-etl-and-data-clean-rooms/", "/blog/crm-integration/"],
    reviews: ["/reviews/salesforce/", "/reviews/hubspot/"],
    related: ["crm-software", "customer-data-platforms"]
  }),
  editorialFaq({
    id: "faq-data-engineering-pipeline-costs", category: "marketing-data-engineering", subtopic: "Cost, privacy and troubleshooting", origin: "MarTech Blog content",
    question: "What drives the cost of running marketing data pipelines?",
    answer: "The main cost drivers are warehouse compute for loads, transformations and tests; subscriptions for ingestion, orchestration and sync tools, which may be priced by rows, events, syncs or connectors; storage, including raw history and copies; and staff time to build, monitor and fix the pipelines. The [reverse ETL and data clean rooms guide](/blog/reverse-etl-and-data-clean-rooms/) adds implementation, data preparation, support and review for activation tools.\n\nRefresh frequency has a direct effect. Rebuilding every model hourly instead of daily runs those transformations 24 times as often, even if nobody reads the dashboard more than once a day. Full rebuilds of large event tables, jobs that retry many times and duplicate copies of the same data also add up. Track cost per pipeline alongside freshness and failures, and estimate tool spend with the [MarTech stack cost calculator](/tools/martech-stack-cost-calculator/) before adding another subscription.",
    articles: ["/blog/reverse-etl-and-data-clean-rooms/", "/tools/martech-stack-cost-calculator/", "/blog/what-is-a-data-lake/"],
    related: ["data-warehouses", "marketing-technology"]
  }),
  editorialFaq({
    id: "faq-data-engineering-personal-data-in-logs", category: "marketing-data-engineering", subtopic: "Cost, privacy and troubleshooting", origin: "Authoritative documentation",
    question: "How should personal data be handled in pipeline logs and test environments?",
    answer: "Keep personal data out of logs, alerts and test environments unless a specific task needs it, and give any copy that does contain it the same controls as production. NIST's guide to protecting personally identifiable information calls for protecting PII from inappropriate access, use and disclosure, with safeguards suited to the context, and the [data pipeline guide](/blog/what-is-a-data-pipeline/) applies that to pipelines by keeping sensitive values out of logs.\n\nIn practice, log record counts, internal record IDs and error types instead of full payloads, because a failed CRM sync that writes whole records to a log copies email addresses into a system with wider access. Build test datasets from synthetic or masked records, and restrict who can query raw tables that hold contact details. Plan for deletion as well: a record removed from the CRM after a privacy request may still exist in raw tables, snapshots and backups, which the [GDPR and CCPA marketing compliance guide](/blog/gdpr-ccpa-marketing-compliance/) helps you map.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["consent-management", "data-governance", "first-party-data"],
    sources: [local.nistPii]
  }),
  editorialFaq({
    id: "faq-data-engineering-ad-platform-restatements", category: "marketing-data-engineering", subtopic: "Cost, privacy and troubleshooting", origin: "Authoritative documentation",
    question: "Why do ad platform numbers change after a pipeline has loaded them?",
    answer: "Ad platforms can revise recent figures after the first extract, so a pipeline that loads each day only once may keep early, incomplete numbers. Google Ads attributes its primary conversion columns to the date of the ad click, so a conversion this week can appear against last week's click. Google Ads says reporting can take 24 to 48 hours for some conversion data; check the relevant report and conversion type rather than applying that timing to every platform or metric.\n\nHandle this in the pipeline rather than in the dashboard. Re-extract a rolling lookback window on each run, sized to how long the platform keeps updating data, and overwrite those dates instead of appending. Mark recent days as provisional in reports. When matching against a CRM or analytics tool, use platform columns dated by conversion time where they exist, because click-date and conversion-date totals will not agree. The [data warehouse guide](/blog/what-is-a-data-warehouse/) lists freshness and date rules among the first checks when totals disagree.",
    articles: ["/blog/what-is-a-data-warehouse/", "/blog/what-is-a-data-pipeline/"],
    related: ["ppc-advertising", "marketing-reporting"],
    sources: [local.googleAdsConversionData, local.googleAdsConversionMeasurement]
  })
];

export default faqs;
