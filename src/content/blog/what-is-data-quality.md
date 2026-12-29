---
planned_url: https://martech.blog/blog/what-is-data-quality/
primary_keyword: what is data quality
secondary_keywords: data quality dimensions, data quality rules, marketing data quality, data quality management
title: "What Is Data Quality? Standards, Checks, and Fixes"
meta_description: "Learn how to define data quality for a real use, measure common failures, assign owners, and correct problems before activation."
h1: "What Is Data Quality? Standards, Checks, and Fixes"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/customer-data-management/ — "Read the customer data management guide"
  - /blog/customer-identity-resolution/ — "Read the identity resolution guide"
  - /blog/lead-routing-and-enrichment/ — "Read the lead routing and enrichment guide"
  - /blog/customer-data-integration/ — "Read the customer data integration guide"
overlap_risks: "Review this use-case-specific quality explainer against the customer data management guide before publication."
sources_checked:
  - "https://docs.cloud.google.com/knowledge-catalog/docs/use-auto-data-quality — Google Cloud automated data quality checks"
  - "https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html — AWS Glue DataBrew data quality rules"
---

# What Is Data Quality? Standards, Checks, and Fixes

**Data quality describes how well data meets the requirements of a particular use, including whether the fields, timing, values, and relationships are suitable for the decision or action that depends on them and whether failures can be identified and corrected.** A complete record can still be too old or imprecise for a different workflow.

I start with the consequence of a wrong value. An incorrect account owner can route a lead to the wrong sales team even when every required field is present. Your checks should reflect that operational risk, not only whether the field is populated.

## What makes data fit for a use?

Fit depends on the question being asked and the action being taken. A quarterly report may tolerate a delay that would be unacceptable for an opt-out suppression feed. A contact record that supports aggregate reporting may not contain enough evidence for an individual sales assignment.

Document the intended use, required fields, acceptable timing, source, and owner. Then state what happens when the requirement is not met. A quality standard without a response can reveal a problem while the workflow continues unchanged.

The [customer data management guide](/blog/customer-data-management/) covers the wider work of collecting and maintaining customer records. Quality rules are one part of that work, alongside access, definitions, and lifecycle decisions.

## Which data quality dimensions should you measure?

Dimensions are useful labels, but each should become a testable requirement. A single percentage called “quality” can hide the difference between a missing field, a wrong value, and a delayed update.

| Dimension | Example check | Limitation |
|---|---|---|
| Completeness | Required routing owner is present | The owner may be wrong. |
| Validity | Country value matches an approved code | A valid code may describe the wrong country. |
| Timeliness | Latest source update meets the workflow cutoff | Fresh data can still be incomplete. |
| Uniqueness | No duplicate source ID exists in the batch | Different IDs may still represent the same person. |
| Consistency | Defined status agrees across connected systems | Both systems may share an incorrect value. |
| Accuracy | A sample agrees with an appropriate trusted reference | The reference and sampling method need review. |

Define how a failure is counted. For example, a completeness rate needs an eligible population, a field definition, a time period, and a rule for intentional blanks. Do not compare two rates until their denominators and exclusions match.

**Worked example (hypothetical):** A batch contains **1,000 leads**, of which **80** lack a region required for routing. The missing-region rate is **8%** (80 ÷ 1,000); the other **920 records** still need checks for correct regions and owners. *A populated value is not proof of accuracy.*

## How do quality checks work in practice?

Rules can check formats, ranges, permitted values, missing fields, relationships, and changes over time. Some can run automatically before an export; others require manual review against an authoritative source. Neither approach guarantees that every record is correct.

[Google Cloud's automated data quality documentation](https://docs.cloud.google.com/knowledge-catalog/docs/use-auto-data-quality) describes rule-based scans for supported data. [AWS Glue DataBrew's quality-rule documentation](https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html) describes another implementation. Confirm tool-specific behavior and current support before choosing a system.

For a lead handoff, check that a record has a valid routing region, an assigned owner where required, and a traceable source. Sample the outcome after assignment. A populated owner field alone does not establish that the rule used the correct territory or handled an exception.

I would review the cases that a rule excludes as closely as those it accepts. If a form intentionally omits an optional field, counting every omission as a failure can create noise. If a sales handoff requires that field, the same omission may need an exception queue.

## How should you handle duplicates and matching?

First decide what the record represents: a person, an account, a transaction, or an event. Two records can share a company name without representing the same legal entity. One person can have multiple legitimate email addresses, and one shared address can involve multiple people.

Avoid merging records solely to improve a duplicate score. Specify matching evidence, thresholds, review paths, and an audit trail. Preserve enough source information to investigate and reverse an incorrect merge where your systems allow it.

The [customer identity resolution guide](/blog/customer-identity-resolution/) explains matching trade-offs. Before applying a match to audiences or sales ownership, test representative ambiguous cases and decide what to do when confidence is insufficient.

## How do you improve data quality?

1. **Select a use.** Pick a consequential report, handoff, or audience export.
2. **Map the data.** Identify sources, transformations, destination, definitions, and owners.
3. **Set requirements.** Specify fields, acceptable delay, validation rules, and exceptions.
4. **Measure a baseline.** Record the numerator, denominator, date, and known gaps.
5. **Correct the cause.** Fix the input or transformation where possible, not only the final report.
6. **Verify and monitor.** Recheck affected records and confirm that downstream copies are addressed.

For a hypothetical CRM sync, a missing territory may originate in a form, enrichment step, or mapping rule. The correction depends on which step failed. Assigning a default territory can keep a pipeline moving while silently sending leads to the wrong team.

I check whether the source of truth varies by field. Sales may own an account owner, while a preference center records a person's communication choice. You should specify how updates move and what happens when systems disagree, rather than naming one application as the answer for every field.

## How do you prioritize quality problems?

Rank issues by consequence, scope, frequency, and ease of detection. A small number of incorrectly suppressed contacts may need faster attention than a larger number of cosmetic formatting differences. Include privacy and customer impact in the decision, not just the number of failed rows.

Create a defect record with the rule, affected population, first observed time, owner, downstream consumers, and resolution. If the correct value is unknown, mark it as unknown rather than inventing a substitute. Keep a route for humans to resolve exceptions.

When exception records contain personal information, consult [NIST's PII confidentiality guide](https://csrc.nist.gov/pubs/sp/800/122/final) when choosing safeguards. Keep access and retention appropriate to the investigation and your organization's obligations.

The [lead routing and enrichment guide](/blog/lead-routing-and-enrichment/) provides context for assignment and external data. An enriched field should retain its provenance and refresh date when possible; a populated value is not proof that it is current.

## What are common data quality mistakes?

- **Treating completeness as accuracy.** A filled field can still contain the wrong value.
- **Changing definitions mid-report.** Record when a stage, status, or denominator changes.
- **Overwriting reliable values blindly.** Define source precedence and review conflicting updates.
- **Merging on weak evidence.** Keep an exception path for ambiguous identities.
- **Correcting only the destination.** Trace the cause so the next batch does not repeat the error.
- **Ignoring downstream copies.** A fixed CRM record may not update an already exported list.
- **Using a score without context.** Report which records and rules the score covers.

## How do you keep improvements from slipping?

Add checks to the handoff where they can catch a defect early, and assign someone to review failures. Keep a log of rule changes and verify that new fields, sources, or integrations do not invalidate existing assumptions.

I would revisit the standard whenever the business changes how it uses a field. A status that once supported reporting may later control an automated send. The [customer data integration guide](/blog/customer-data-integration/) can help you map the systems affected by that change.

Review rule performance with the people who use the data. A check that repeatedly flags legitimate exceptions may need a narrower condition, a documented exception, or a different threshold. Keep the prior rule and the reason for the change so that a later investigation can interpret historical results.

For each recurring defect, distinguish a one-time repair from prevention. Correcting a batch may restore today's report, but a broken form mapping can recreate the problem tomorrow. Assign a follow-up to the source owner and confirm that the next batch passes the intended check.

## Sources

- [Use automatic data quality](https://docs.cloud.google.com/knowledge-catalog/docs/use-auto-data-quality), Google Cloud documentation.
- [Working with data quality rules](https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html), AWS Glue DataBrew documentation.

## Frequently asked questions

### What is data quality in simple terms?

It is how well data meets the requirements of a specific use, including the fields, timing, and correctness that use needs.

### Can complete data still be wrong?

Yes. A required field can be populated with an incorrect or outdated value.

### Is data quality the same as data observability?

They overlap. Quality concerns fitness for a use; observability uses signals and context to detect and investigate problems over time.

### Who owns data quality?

Ownership depends on the field and workflow. Assign a responsible role for definitions, correction, and escalation rather than assuming one team owns every value.

### Does removing duplicate rows resolve identity problems?

No. Separate IDs may describe the same person, and an aggressive merge can combine different people or accounts incorrectly.
