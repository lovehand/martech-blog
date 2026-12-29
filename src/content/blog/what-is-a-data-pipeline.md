---
planned_url: https://martech.blog/blog/what-is-a-data-pipeline/
primary_keyword: what is a data pipeline
secondary_keywords: data pipeline definition, ETL pipeline, ELT pipeline, data pipeline architecture, data pipeline monitoring, batch vs streaming
title: "What Is a Data Pipeline? ETL, ELT, and Reliability"
meta_description: "Learn how data pipelines move and transform data, how ETL differs from ELT, and which checks help keep analytics dependable."
h1: "What Is a Data Pipeline? ETL, ELT, and Reliability"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/customer-data-integration/ — "Read the customer data integration guide"
  - /blog/reverse-etl-and-data-clean-rooms/ — "Read about reverse ETL and data clean rooms"
  - /blog/customer-data-management/ — "Read the customer data management guide"
  - /blog/crm-marketing-automation-integration/ — "Read about CRM and marketing automation integration"
overlap_risks: "This explainer focuses on how pipelines move and transform data, not a vendor comparison or storage-system definition."
sources_checked:
  - "https://airflow.apache.org/docs/apache-airflow/3.0.0/core-concepts/dags.html — Apache Airflow DAG documentation (checked 2026-12-28)"
  - "https://docs.aws.amazon.com/glue/latest/dg/etl-jobs.html — AWS Glue ETL jobs documentation (checked 2026-12-28)"
---

# What Is a Data Pipeline? ETL, ELT, and Reliability

**A data pipeline is a repeatable process that moves data between systems and may validate, transform, or deliver it for a defined use, running on a schedule, responding to events, or combining both approaches according to the needs of its consumers.** A successful job means the process ran; it does not prove the resulting data is correct.

In campaign and reporting work, I separate “the pipeline is green” from “the audience or metric is ready.” You should define both operational success and data-quality expectations before a downstream team depends on the output.

## How does a data pipeline work?

**A pipeline has a source, one or more processing steps, a destination, and a way to detect and handle failures.** It may extract records from an application, validate keys, normalize timestamps, join reference data, and publish a table for reporting. Each step needs enough logging and metadata to trace an unexpected result.

<figure class="article-figure article-figure--detail" tabindex="0">
<img src="/assets/images/editorial/data-pipeline-flow.svg" alt="Source data moves through validation and transformation into a destination; rejected records and failed steps trigger an owner review." width="1200" height="560" loading="lazy" decoding="async">
<figcaption>Trace inputs through validation and transformation, including the failure path, before publishing an output. On narrow screens, scroll horizontally to see the full diagram.</figcaption>
</figure>

**Worked example (hypothetical):** A daily source sends **50,000 records** and validation quarantines **1,000** with missing keys. That is a **2% exception rate** (1,000 ÷ 50,000), leaving **49,000** records for further checks. I would have the owner review the exceptions before calling the downstream audience complete.

Apache Airflow describes a workflow as a [DAG](https://airflow.apache.org/docs/apache-airflow/3.0.0/core-concepts/dags.html), a directed acyclic graph of tasks and dependencies. AWS Glue documents [ETL jobs](https://docs.aws.amazon.com/glue/latest/dg/etl-jobs.html) as a service-specific example. These tools use different execution models; the shared design questions are dependencies, retries, inputs, outputs, and observability.

## What is the difference between ETL and ELT?

**ETL extracts data, transforms it, then loads the result into a destination.** **ELT loads data before applying transformations in the destination or a connected processing layer.** *The right order depends on source constraints, destination capability, privacy needs, and how raw data will be controlled.*

| Pattern | Transformation location | Useful question |
|---|---|---|
| ETL | Before loading to the target | Must sensitive or invalid fields be removed before landing? |
| ELT | After loading to the target | Can the target process transformations with suitable access controls? |
| Streaming or event processing | As records arrive or in short intervals | What latency is necessary, and how are late events handled? |

*Batch and streaming are not synonyms for ETL and ELT.* Either transformation pattern may run in different execution modes. For connected customer data systems, see the [customer data integration guide](/blog/customer-data-integration/) and the guide to [reverse ETL and data clean rooms](/blog/reverse-etl-and-data-clean-rooms/).

## What should you define before building a pipeline?

Write a data contract for the source and destination. Specify the expected grain, required fields, identifiers, timestamp meaning and timezone, update frequency, deletion behavior, and owner. Define what happens when a record is late, duplicated, missing a key, or no longer valid.

I include the intended consumer and decision in the design. A reporting table used for weekly planning can tolerate different latency and reconciliation rules from an operational suppression list. Without that context, teams often optimize speed when correctness is the actual requirement.

Document lineage from source through transformations. If a CRM field is renamed or a campaign event changes, downstream owners should know which table, dashboard, audience, or activation depends on it. The [customer data management guide](/blog/customer-data-management/) covers ownership and quality context, but documentation does not replace pipeline tests or incident response.

## Which reliability checks matter?

Use **checks at boundaries**, not only at the end of a long workflow. Depending on the data, validate schema, required fields, uniqueness, row counts, freshness, referential integrity, and expected value ranges. Compare important totals against the source or an independent reconciliation where possible.

| Risk | Check | Response to define |
|---|---|---|
| Source schema changes | Compare fields and types with the expected contract | Pause, quarantine, or route to an owner |
| Duplicate processing | Use idempotent writes or a stable event key | Detect duplicate impact and reprocess safely |
| Partial delivery | Check counts, partitions, or completion markers | Prevent consumers reading an incomplete load |
| Stale data | Measure source and destination timestamps | Alert the owner and label or suppress stale outputs |
| Bad transformation | Test rules and compare key aggregates | Roll back or publish a corrected version |

Retries are useful for temporary failures but can duplicate side effects. Design writes to be safe to repeat, or record which inputs have been processed. Also set an escalation path: *an alert that no one owns is not monitoring*.

Plan reprocessing deliberately. A corrected transformation may require recomputing a day, a month, or a complete history.

Define the supported backfill range, how downstream consumers are notified, and whether a rerun replaces or appends records. Test a small replay before relying on it during an incident.

Keep sensitive values out of logs unless there is a documented need and suitable control. Prefer operational identifiers that let an engineer trace a record without exposing unnecessary personal data. A pipeline’s observability should make failures diagnosable while following the same access and retention rules as the data it handles.

[NIST's PII confidentiality guide](https://csrc.nist.gov/pubs/sp/800/122/final) provides a starting point for reviewing safeguards where pipeline records or logs contain personal information.

## What mistakes cause pipeline incidents?

- **No clear data owner.** Assign an accountable person or team for both source meaning and destination use.
- **Silent schema drift.** Detect and communicate changes before downstream jobs produce plausible but incorrect output.
- **Unbounded retries.** Set limits and distinguish transient failures from permanent data errors.
- **No late-data policy.** Define whether a pipeline waits, backfills, or marks the output incomplete.
- **Mixing quality and job status.** Report execution health separately from data validity.
- **Ignoring deletion and retention.** Track derived copies and exports, not only the source system.

For customer records, verify identity keys and update rules before joining or activating data. The [customer data management guide](/blog/customer-data-management/) covers governance and quality decisions that should feed into those pipeline contracts. When a pipeline connects CRM fields to campaign workflows, the [CRM and marketing automation integration guide](/blog/crm-marketing-automation-integration/) covers related handoff decisions.

## How do you monitor a pipeline in production?

Monitor the dimensions that matter to users: freshness, completeness, accuracy checks, latency, failures, retries, and cost. Attach each alert to a named owner and include the affected dataset and downstream consumers. Keep run history long enough to investigate recurring failures and compare changes.

I would review a pipeline’s failure path before approving its happy path. Ask what the consumer sees after a source outage, what gets replayed after a fix, and how the team prevents a partial refresh from looking complete.

Measure operational service levels against the use case. “Runs daily” is not enough if downstream users need the data before a campaign launch. Agree on a freshness threshold and a visible status so consumers can make a safe decision when it is missed.

Review dependencies when a source, destination, or business rule changes. A pipeline may continue to run after a field’s meaning changes, which can make an output look valid while producing a different result. Add change review and a consumer notification step to the release process for important transformations.

Write down the service expectation in terms the consumer can observe: when the output is due, how incomplete data is labeled, and where to check status. A scheduler’s completion time is only one part of that expectation. Source delays, queueing, and downstream refreshes can all affect when a usable dataset becomes available.

## How do you start with a dependable pipeline?

Begin with one source, one destination, and a named consumer. Map the fields and transformations, write tests for the most consequential failure modes, and compare the output with a trusted source before automating activation. Add complexity only when the use case requires it.

Keep the raw input or replay mechanism only as long as policy and retention allow. Document the transformation version, owner, and recovery steps. With those basics in place, you can choose a scheduler or managed service based on deployment, scale, security, and support requirements rather than a feature list.

## Sources

- [DAGs](https://airflow.apache.org/docs/apache-airflow/3.0.0/core-concepts/dags.html) — Apache Airflow concepts for task dependencies.
- [AWS Glue ETL jobs](https://docs.aws.amazon.com/glue/latest/dg/etl-jobs.html) — AWS Glue’s ETL job documentation.

## Frequently asked questions

### What is a data pipeline in simple terms?

It is a repeatable process that moves data from a source to a destination, sometimes transforming and validating it along the way.

### Is a pipeline the same as ETL?

No. ETL is one transformation pattern. A pipeline may use ETL, ELT, streaming, file transfer, or other steps to deliver data.

### What is the difference between batch and streaming?

Batch processes groups of records on a schedule or trigger. Streaming processes records continuously or in short intervals. Choose based on latency, cost, and how you handle late or duplicated events.

### How do you know if a pipeline is reliable?

Check execution, freshness, completeness, quality, recovery, and ownership. A green job status alone does not establish that the output is fit for use.

### What should I monitor first?

Start with whether the output is complete and fresh enough for its consumer, then monitor failures, schema changes, retries, and cost.
