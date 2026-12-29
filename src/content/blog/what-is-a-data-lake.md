---
planned_url: https://martech.blog/blog/what-is-a-data-lake/
primary_keyword: what is a data lake
secondary_keywords: data lake definition, data lake vs warehouse, data lake architecture, data lake use cases, data lakehouse, schema on read, data lake governance
title: "What Is a Data Lake? Storage, Architecture, and Governance"
meta_description: "Learn what a data lake stores, how it differs from a warehouse, and which controls help teams find, validate, secure, and use its data."
h1: "What Is a Data Lake? Storage, Architecture, and Governance"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/composable-and-headless-martech/ — "Read the composable MarTech guide"
  - /blog/reverse-etl-and-data-clean-rooms/ — "Read about reverse ETL and data clean rooms"
  - /blog/customer-data-management/ — "Read the customer data management guide"
  - /blog/what-is-a-customer-data-platform/ — "Read the customer data platform guide"
overlap_risks: "This page covers lake storage and its controls, not warehouse modeling or a vendor comparison. Related architecture and customer data guides cover adjoining decisions."
sources_checked:
  - "https://aws.amazon.com/what-is/data-lake/ — AWS data lake overview (checked 2026-12-23)"
  - "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html — AWS Glue Data Catalog (checked 2026-12-28)"
  - "https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html — AWS Lake Formation (checked 2026-12-23)"
  - "https://docs.aws.amazon.com/athena/latest/ug/partitions.html — AWS Athena partitioning guidance (checked 2026-12-29)"
---

# What Is a Data Lake? Storage, Architecture, and Governance

**A data lake is a storage architecture that retains varied data for processing and analysis, often before every use is known, so teams can work with structured records, event files, and other formats through appropriate processing tools and documented access controls.** Flexibility does not remove the need for ownership, validation, lineage, or retention.

I separate “data arrived” from “data is ready to use.” A copied file can be complete as a transfer and still contain duplicates, stale fields, or data the intended analyst should not access.

## How does a data lake work?

**Sources send or expose data to a landing area.** **A pipeline records where it came from and when it arrived, checks format and required fields, and writes a validated or transformed version for a defined use.** Analysts or applications then query approved data through a processing engine or service.

<figure class="article-figure article-figure--detail" tabindex="0">
<img src="/assets/images/editorial/data-lake-zones.svg" alt="Source files enter a restricted raw area, pass validation, and become curated data for approved consumers; governance applies across the flow." width="1200" height="560" loading="lazy" decoding="async">
<figcaption>Keep raw inputs separate from validated, curated datasets and govern access across the flow. On narrow screens, scroll horizontally to see the full diagram.</figcaption>
</figure>

**Worked example (hypothetical):** A source delivers **20,000 event records**; validation quarantines **400** missing a required key and releases **19,600** for further review. The quarantined share is **2%** (400 ÷ 20,000). The remaining records still need checks for duplicates, permissions, and correct meaning.

The phrase *schema on read* means a consuming job can apply structure when it reads data. *It does not mean that teams can skip documentation or quality checks.* A JSON event still needs an agreed meaning, and a CSV still needs a record of what its columns represent.

AWS describes a data lake as retaining data for later processing in its [data lake overview](https://aws.amazon.com/what-is/data-lake/). Its [Glue Data Catalog](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html) is one example of recording schema and location information. These are AWS-specific examples, not requirements for every lake.

## How does a data lake differ from a warehouse?

**A lake commonly keeps varied or source-shaped data available for later work.** **A warehouse commonly organizes data into models designed for repeatable analysis.** An operational database supports application transactions and current records.

| System | Typical purpose | Decision to make |
|---|---|---|
| Data lake | Keep varied inputs for processing or exploration | Who owns, validates, and controls each dataset? |
| Data warehouse | Support consistent reports and analytical queries | Which grain, definitions, and history should the model use? |
| Operational database | Run an application and maintain current state | How will analytical work avoid disrupting transactions? |

*These are common patterns, not strict product boundaries.* A platform may support several workloads. For more on data movement between systems, see the [composable MarTech guide](/blog/composable-and-headless-martech/) and the guide to [reverse ETL and data clean rooms](/blog/reverse-etl-and-data-clean-rooms/).

## What belongs in a useful lake architecture?

Keep original inputs distinct from reviewed outputs. A simple design may have a restricted raw area, a validated area, curated datasets for named consumers, and a serving layer for queries or applications. The names matter less than clear ownership and change history.

For each dataset, document source, owner, format, refresh expectation, sensitivity, retention, and intended use. Use versioned transformations and keep enough lineage to trace a report result back to its input. If a source schema changes, surface the change and test affected consumers before publishing a new model.

Access controls must apply to the actual data service, not only the catalog. AWS documents [Lake Formation](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html) as one way to manage access to data and catalog resources in its ecosystem. Test with an ordinary user identity; an administrator’s view says little about what analysts can access.

Plan file layout around the jobs that consume the data. Partitioning can help queries that filter on the partition key, but high-cardinality or poorly chosen partitions can add overhead.

Columnar formats can reduce work for some analytical queries, but conversion, compatibility, and downstream requirements matter. Measure scan volume and execution cost with representative queries before standardizing a layout.

Keep a recovery path for failed transforms. Store enough lineage to identify the source files and transformation version, then decide whether the team can replay inputs or needs a corrected backfill. A pipeline that overwrites data without recording its inputs makes it harder to explain a changed report or recover after a bad deployment.

I check whether the people using a campaign audience can see the data's refresh time and any failed validation. Before you activate a stale audience, agree who can pause the export and who will confirm that the corrected records reach the destination.

Decide how the lake handles personal, confidential, or contract-restricted data before ingestion. Define which identities can read raw files, how copies and derived tables inherit restrictions, and how deletion requests or retention limits are applied. Encryption is one control, but it does not replace access review, purpose limitation, or a clear owner.

[NIST's guide to protecting PII](https://csrc.nist.gov/pubs/sp/800/122/final) discusses safeguards for personally identifiable information. Use it to inform a risk review, not as a substitute for assessing your own obligations.

## When is a data lake a sensible choice?

A lake can fit when a team needs to retain varied source data, reprocess it as rules change, or support analysis that is not yet modeled for a fixed report. It may be useful for logs, events, files, or machine-learning inputs when the team can govern and operate them.

It is not automatically cheaper or simpler than a warehouse. Storage may be inexpensive relative to compute, but ingestion, cataloging, access reviews, transformations, queries, and staff time still cost money. AWS’s [Athena partitioning guidance](https://docs.aws.amazon.com/athena/latest/ug/partitions.html) describes how partitioning can reduce data scanned; measure your own query patterns rather than treating that guidance as a cost forecast.

For customer data, combining CRM records and campaign events does not resolve identity or establish permission to use the joined data. Define identifiers, permitted uses, and deletion handling before connecting sources. The [customer data management guide](/blog/customer-data-management/) covers those ownership and quality tasks, while the [CDP explainer](/blog/what-is-a-customer-data-platform/) covers profile and activation roles.

## What mistakes turn a lake into an unmanaged archive?

- **Loading every source without an intended use.** Require an owner, purpose, and retention rule before onboarding.
- **Giving routine users raw access.** Provide a reviewed dataset for ordinary reporting and restrict sensitive inputs.
- **Treating successful jobs as quality checks.** Compare record counts, required fields, timestamps, and key totals with the source.
- **Letting schemas drift silently.** Detect added, removed, or retyped fields and notify downstream owners.
- **Keeping data indefinitely.** Apply retention and deletion rules to source copies, derived data, and exports.
- **Running expensive scans by default.** Test partitions and file formats against actual queries and monitor spend by workload.

I put a named owner beside each failure alert. A quality dashboard without a response path simply reports that something is wrong; it does not protect the next decision.

## How do you start or assess a data lake?

Start with one source and one consumer question. Record the fields needed, freshness target, access boundary, and expected result. Then build a repeatable path:

1. Inventory the source, owner, identifiers, update pattern, sensitivity, and permitted use.
2. Land a source-preserving copy and record arrival time.
3. Validate structure, duplicates, required fields, and important ranges.
4. Produce a curated dataset with documented definitions and lineage.
5. Test access using the identity and query the consumer will use.
6. Compare outputs with the source and monitor freshness, failures, quality, and cost.

Measure usefulness through the time required to find an approved dataset, successful job runs, data freshness, quality exceptions, cost by workload, and repeat use of curated outputs. Set targets for the use case; a daily planning report and a near-real-time alert do not need the same freshness.

Review costs across storage, compute, cataloging, data transfer, monitoring, and staff time. Put a query owner and purpose beside recurring high-cost jobs. If no consumer can explain why a dataset or transformation still exists, investigate before extending its retention or buying more capacity.

## Sources

- [What is a data lake?](https://aws.amazon.com/what-is/data-lake/) — AWS overview of its data lake concept.
- [Data discovery and cataloging in AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html) — AWS catalog example.
- [What is AWS Lake Formation?](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html) — AWS access-control example.
- [Partition your data](https://docs.aws.amazon.com/athena/latest/ug/partitions.html) — AWS Athena query guidance.

## Frequently asked questions

### What is a data lake in simple terms?

It is a managed place to retain varied data so teams can process and analyze it later. The data still needs an owner, description, controls, and a reason to keep it.

### Is a data lake the same as a data warehouse?

No. A lake often keeps varied inputs available for processing; a warehouse commonly stores modeled data for repeatable analysis. Some platforms support both patterns.

### Does schema on read mean data has no structure?

No. A consumer applies structure at read time, but fields, event meanings, quality rules, and access still need to be documented.

### How do you prevent a data lake from becoming a data swamp?

Assign ownership, record meaning and lineage, validate changes, control access, and retire data that no longer has a purpose.

### When should I use a data lake?

Consider one when you need varied or source-shaped data for reprocessing or exploration and have the people and controls to operate it. If the need is stable reporting, a modeled warehouse may be simpler.
