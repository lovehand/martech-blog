---
planned_url: https://www.martech.blog/blog/customer-data-integration/
primary_keyword: customer data integration
secondary_keywords: customer data integration process; customer data integration requirements
title: Customer Data Integration: Plan a Safe First Integration
meta_description: Plan a safe first customer data integration: field mapping, ownership, batch vs real-time, failures, monitoring, privacy, and a testing checklist.
h1: Customer data integration: connect CRM, ecommerce, support, and warehouse data
internal_links:
  - /blog/crm-integration/ — "CRM integration guide" (CRM-specific field ownership and syncs; this article is broader)
  - /blog/what-is-a-customer-data-platform/ — "what a customer data platform is" (CDP definition; not duplicated here)
  - /blog/customer-data-management/ — "customer data management guide" (lifecycle and governance)
  - /blog/customer-identity-resolution/ — "customer identity resolution guide" (matching in depth)
  - /blog/reverse-etl-and-data-clean-rooms/ — "reverse ETL and data clean rooms guide" (data movement and collaboration)
  - /blog/martech-stack-guide/ — "MarTech stack guide" (stack context)
  - /blog/cdp-vs-crm-vs-dmp/ — "CDP vs CRM vs DMP comparison" (category distinctions)
overlap_risks: /blog/crm-integration/ owns CRM-specific integration patterns (field ownership, record matching, multiple CRMs, monitoring). This draft is intentionally broader (CRM + ecommerce + support + warehouse) and excludes CRM-deep implementation detail. /blog/what-is-a-customer-data-platform/ owns the general CDP definition; this draft does not define or describe a CDP as a product category. No duplication; draft proceeds.
sources_checked:
  - https://docs.hightouch.com/getting-started/concepts — Hightouch: Data activation concepts (accessed 2026-12-16)
  - https://www.twilio.com/docs/segment/unify/identity-resolution — Twilio: Segment Identity Resolution Overview (accessed 2026-12-16; page updated 2026-06-04)
  - https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html — AWS: What is AWS Entity Resolution? (accessed 2026-12-16)
  - https://docs.getdbt.com/docs/build/data-tests — dbt Labs: Add data tests to your DAG (accessed 2026-12-16; page updated 2026-12-16)
---

# Customer data integration: connect CRM, ecommerce, support, and warehouse data

Customer data integration (CDI) connects the records different systems keep about the same people — your CRM, ecommerce platform, support desk, and data warehouse — so teams can act on connected customer information instead of checking separate copies. This guide helps a marketing operations or data team plan and run a safe first integration across those systems. It explains what to decide before connecting anything, how to map fields and match records, how batch and real-time approaches differ, how to handle failures, what to check for privacy and security, and a pre-launch testing checklist. It is broader than a CRM-only integration guide, and it does not define or replace a customer data platform.

## What customer data integration means

CDI is the work of collecting, matching, and moving customer records between systems so each system has the customer information it needs, when it needs it. It differs from general data integration because it focuses on records that describe a customer, and on deciding which records in different systems refer to the same person.

It is useful when, for example, a support agent needs a customer's recent orders while working a ticket, a marketing team needs to exclude customers with open support cases from a promotion, or an analyst needs to join CRM accounts with ecommerce orders for reporting. Integration supports those decisions; it does not make them.

CDI is not a promise of one perfect customer profile. Source systems can be incomplete, identifiers can be shared or change, and matching rules can mistake two people for one, or one person for two. Treat the combined view as a working hypothesis that teams verify, not as an automatic truth.

## Source-to-destination flow

Plan the flow before selecting any tool:

1. Name the decision the combined record supports — for example, "a support agent can see recent orders on the case page."
2. Inventory the systems that hold customer data, the identifier each uses, and the team that owns each system.
3. For every shared field, decide the source, update direction, and owner.
4. Decide how records will be matched, and what happens when a match is missing or ambiguous.
5. Set up the movement: an initial load, then ongoing updates on a schedule or triggered by events.
6. Monitor, reconcile, and assign an owner for failures.

Text flow:

CRM (contacts, accounts, cases)
Ecommerce platform (customers, orders)
Support desk (tickets, satisfaction scores)
Data warehouse (joined customer model)
v
Destinations: CRM, email platform, advertising tools, support tools, reports

The direction and schedule depend on the workflow. A support agent may need order status within minutes; a monthly revenue report can wait for a nightly batch.

### Hypothetical example (not a real customer result)

Northlight Home Goods is a fictional retailer. Its teams want two things: support representatives should see a customer's recent orders on a case, and marketing should not send promotional emails to customers with an open support ticket.

Northlight connects four systems: Shopify (orders and customers), Zendesk (tickets), Salesforce (accounts and contacts), and Snowflake (its data warehouse). The team documents each field, decides that Salesforce owns the account owner while Shopify owns order status, matches records by email address with a review step for ambiguous matches, and loads a nightly summary to Snowflake. Before going live, it tests with records that include missing emails, customers under two spellings, and events arriving out of order.

This example is hypothetical. It illustrates the planning steps, not a measured result, and no product has been tested in it.

## Field mapping and ownership

For each shared field, document what it means, which system is authoritative for this workflow, allowed values, the update direction, and the conflict rule. "Account status" is not a sufficient definition if one team means a sales stage and another means a billing state.

Example field-mapping table:

| Example field | Possible source | Rule to agree |
|---|---|---|
| Account owner | CRM assignment process | Which connected system can change it, if any? |
| Order status | Ecommerce platform | How are source statuses mapped, and how is freshness shown? |
| Communication preference | Designated preference process | Which sending systems receive the update, and what if delivery fails? |
| Customer lifetime value | Approved warehouse model | When was it refreshed, and who can explain its definition? |

These are examples, not universal assignments. Different teams may own billing, sales, support, and marketing information. A source of truth is a decision about a specific fact and workflow, not a promise that one application is authoritative for every field.

Pay attention to blanks. A blank may mean unknown, not supplied in this update, or intentionally cleared. Decide which interpretation applies and test it. Blindly copying blanks can remove useful data; ignoring all blanks can block a legitimate correction.

For two-way updates, define what happens when both systems change a value before the next sync. "Latest timestamp wins" may not express which system is authorized to make the change, and clocks or delayed messages can complicate ordering. Use a rule the business owner understands and can audit.

Communication preferences need special care. Systems may use different meanings for similar labels. Involve privacy and legal specialists, map the choice and its scope, and test that a change reaches every affected sending system. This guide does not determine your legal obligations.

## Identifiers, matching, and duplicate risk

Matching decides which incoming person, company, or transaction corresponds to an existing record. Use identifiers appropriate to the systems, and define what happens when a match is missing or ambiguous. A shared email address, a changed employer, or two companies with similar names can make an apparently obvious match wrong.

Separate exact matches from uncertain ones. A stable identifier may support an automatic update; a similar name might go to a review queue. If two records match the same input, do not silently select one without a rule the responsible team has approved.

Record the source identifier alongside the destination identifier where appropriate. This helps trace an update back to its source, but it does not remove the need to handle merges, deleted records, changed identifiers, and legitimate duplicates.

Agree who can merge duplicates and what happens to associations, activities, ownership, and communication choices. Test the consequences in a non-production environment when available. A merge that hides an unresolved preference conflict can cause more harm than a duplicate record waiting for review.

Plan for deletion and suppression as well as creation. If a record is deleted or restricted in the authoritative system, identify which connected systems need a corresponding action and how exceptions are handled. Retention and deletion rules depend on your policies and applicable requirements.

Product documentation shows different approaches. Twilio's Segment documentation describes an Identity Graph that merges a customer's history across web, mobile, server, and third-party touch-points into one profile, with customizable ID rules and merge protection; that behavior applies to Segment, not to every matching tool. AWS Entity Resolution documentation describes rule-based and machine-learning matching for linking records across applications and data stores; that behavior applies to AWS, not to the category.

## Batch versus real-time: trade-offs

Batch integration moves data on a schedule — nightly, hourly, or after a warehouse job. Real-time or event-driven integration moves data when a change happens.

| Factor | Batch | Real-time / event-driven |
|---|---|---|
| Typical latency | Minutes to hours | Seconds to minutes |
| Setup and maintenance | Simpler | More components to monitor |
| Cost pattern | Predictable, schedule-driven | Can rise with event volume |
| Failure handling | Failed batch reviewed on next run | Duplicate deliveries and out-of-order events must be handled |
| Typical fit | Reporting, backfills, nightly list refreshes | Time-sensitive actions, such as suppressing a promotion after a support ticket |

Neither is universally better. Batch is easier to govern and monitor, but a support agent seeing yesterday's order status may not be fast enough. Real-time supports time-sensitive actions, but it adds complexity: the same event can arrive twice, events can arrive out of order, and a failed destination can stall a queue. Test the complete path and define what happens when an update arrives late. Actual delay depends on the source, connection, processing, and destination.

## Failures, retries, and monitoring

Assign a named owner and a backup for every important connection. Document where to find run history, how to spot delayed or failed records, and who decides whether to retry, correct, or escalate. A log no one checks is not an operating process.

Track signals that fit the workflow: recent successful runs, age of the oldest pending update, rejected records, and differences between source and destination. Set alerts based on the agreed tolerance; a nightly reporting feed and a time-sensitive customer request may need different thresholds.

Classify failures before replaying them. A temporary outage may suit a controlled retry; a missing required field needs correction first; an ambiguous match needs a person to decide. Retrying everything without checking can repeat a bad update or duplicate an external action.

Plan recovery from an incorrect batch. A previous value may be available from an audit log, backup, or source system, but restoration is not always a simple undo. Reconcile what changed after the error before overwriting newer legitimate updates.

Review access and credentials as routine maintenance. Keep permissions limited to the required work, follow your organization's secret-handling procedures, and identify what happens when access expires or an owner leaves. Do not put customer records or secrets in shared troubleshooting messages.

Maintain a connection inventory: each connection, its owner, source and destination, fields, trigger or schedule, dependencies, and recovery instructions. When a field or process changes, involve both sides before deploying and update the inventory afterward.

## Privacy and security (not legal advice)

Identify the purpose and the minimum information needed before connecting a source. Data minimization — limiting personal data to what is needed for a stated purpose — is a core principle; rules and obligations vary by location and use, and some guidance is under review, so check current sources.

Map consent and preferences before data moves. Identify the authoritative source for each preference value, how quickly updates must arrive, and how to stop an older affirmative value from silently overwriting a newer restriction. Test that a preference change reaches every affected system.

Plan access for employees, service accounts, and vendors. A team building an aggregate report may not need the same detail as a support agent handling one case. Record where copies are stored, who can export them, and how long they are needed.

Plan for correction and deletion requests across the actual systems involved, including downstream copies where applicable. Ask each vendor what its product automates and what it does not, then assign owners for the remaining work. An API response alone is not evidence that every destination was updated.

Use encryption in transit and at rest where available, review vendor security documentation, and have procurement, privacy, and technology colleagues review contracts. No architecture automatically satisfies every compliance requirement. This guide is not legal advice; involve qualified privacy and legal advisers for your circumstances.

## Testing and reconciliation checklist before launch

Use approved test data and a safe environment where possible. Include awkward cases: a contact with a missing email, a customer appearing under two spellings, an event arriving out of order, a status the destination does not accept.

| # | Test | What to confirm |
|---|---|---|
| 1 | New and existing records | Creation, matching, and updates work; existing customers are not duplicated; associations stay intact. |
| 2 | Missing and unexpected values | Blank fields, unmapped statuses, and invalid values produce an error a person can find and resolve. |
| 3 | Conflicting changes | Changing the same field in both systems follows the agreed ownership rule; delayed and out-of-order updates behave as expected. |
| 4 | Repeated delivery | Sending the same request twice does not create duplicate tasks, records, or transactions. |
| 5 | Permissions and preferences | Only authorized users and services can access the data; an updated preference reaches the relevant systems. |
| 6 | Failure and recovery | An unavailable destination or expired credential triggers the alert, owner, retry procedure, and a way to verify the final result. |
| 7 | Initial backfill | Agree the date range, excluded records, sequence, and reconciliation method; compare counts and spot-check records between source and destination. Equal counts alone do not prove the mappings are correct. |

Include the business outcome in the test. If the goal is to alert an account manager about a delivery issue, inspect the alert and confirm the right person can find the order. A successful API response is not proof the customer-facing handoff worked.

Stop and investigate discrepancies before enabling live updates, and assign someone to investigate persistent mismatches after launch.

## Frequently asked questions

Does customer data integration have to be two-way?
No. A one-way flow is often easier to govern when one system owns the value. Use two-way updates only where the workflow needs them.

Is batch or real-time better?
It depends on the decision the data supports. Batch costs less to run and is simpler to monitor; real-time supports time-sensitive actions but adds failure handling. Test the actual delay for your complete path.

Will integration remove duplicate records?
No. Matching can identify likely duplicates, but deciding and executing a merge needs rules, an owner, and testing.

Does integration fix data quality?
No. It moves and exposes quality issues. Clean and verify source data before relying on combined records.

Is this legal or compliance advice?
No. Privacy, consent, retention, and deletion obligations depend on your location and use. Involve qualified advisers.

## Sources

- Hightouch, "Data activation concepts" — https://docs.hightouch.com/getting-started/concepts — accessed 2026-12-16. Describes sources, models, syncs, destinations, and change data capture for Hightouch's Reverse ETL approach. Product-specific to Hightouch.
- Twilio, "Identity Resolution Overview" (Segment) — https://www.twilio.com/docs/segment/unify/identity-resolution — accessed 2026-12-16; page updated 2026-06-04. Describes Segment's Identity Graph, ID rules, and merge protection. Product-specific to Segment.
- AWS, "What is AWS Entity Resolution?" — https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html — accessed 2026-12-16. Describes rule-based, machine-learning, and provider-led matching for AWS Entity Resolution. Product-specific to AWS.
- dbt Labs, "Add data tests to your DAG" — https://docs.getdbt.com/docs/build/data-tests — accessed 2026-12-16; page updated 2026-12-16. Describes dbt data tests (unique, not_null, accepted_values, relationships). Product-specific to dbt.