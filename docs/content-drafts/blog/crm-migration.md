---
planned_url: https://www.martech.blog/blog/crm-migration/
primary_keyword: crm migration
secondary_keywords: crm data migration, crm migration strategy, crm migration services, crm data migration services, secure crm data migration methods usa, crm migration project plan, custom crm migration, crm migration tool
title: CRM Migration: Strategy, Tools, Checklist, and Cutover Guide
meta_description: Plan a CRM migration with big-bang vs phased strategy, data mapping, dedupe, validation, and cutover. Compare tools, costs, and risks for your team.
h1: CRM Migration 2026: Strategy, Tools, and Checklist for Moving Platforms
internal_links:
  - /blog/what-is-crm/ — "Read CRM fundamentals"
  - /best-tools/crm-software/ — "Compare CRM platforms"
  - /blog/crm-integration/ — "Read CRM integration patterns"
  - /tools/crm-cost-calculator/ — "Model your CRM costs"
overlap_risks: /blog/crm-integration covers ongoing integration patterns. This page focuses on one-time migration: strategy, data extraction, transformation, loading, validation, cutover, and decommission. Link to integration page for ongoing sync patterns.
sources_checked:
  - https://knowledge.hubspot.com/crm-setup/import-data-into-hubspot — HubSpot import guide (not opened)
  - https://help.salesforce.com/s/articleView?id=sf.data_importer.htm — Salesforce Data Import Wizard (not opened)
  - https://www.nutshell.com/crm-data-migration — Nutshell migration (not opened)
  - https://learn.microsoft.com/en-us/dynamics-365/customerengagement/on-premises/migrate-data — Dynamics 365 migration (not opened)
  - https://www.mrss.com/services/crm-migration — MRSS migration services (not opened)
  - https://www.elefanterevops.com/ — Elephant RevOps migration (not opened)
  - https://www.tringapps.com/crm-migration — TringApps migration (not opened)
  - https://www.datamigration.com/ — DataMigration.com (not opened)
---

# CRM Migration: Strategy, Tools, Checklist, and Cutover Guide

## What is the bottom line?

CRM migration is a one-time project: extract data from the old system, transform it to fit the new schema, load it, validate, cut over users, and decommission the old CRM. Three strategies: **Big Bang** (all at once, weekend cutover), **Phased** (by module: marketing → sales → service), **Parallel Run** (both systems live, sync until confidence). Most mid-market teams choose Phased (2-4 weeks per module). Enterprise chooses Parallel Run (2-3 months). Tools: vendor importers (HubSpot, Salesforce, Pipedrive), ETL (Zapier, Make, Tray.io), iPaaS (MuleSoft, Boomi, Celigo), specialized services (Elephant RevOps, MRSS, TringApps). Budget: $10k-50k (SMB self-serve), $100k-500k (mid-market with partner), $1M+ (enterprise).

## How do CRM migration strategies compare?

| Strategy | Timeline | Risk | Cost | Best for | Cutover |
|----------|----------|------|------|----------|---------|
| **Big Bang** | 2-6 weeks prep, 1 weekend cutover | High (all-or-nothing) | Lowest | SMB (<50 users), simple schema, clean data | Hard switch Friday 6pm → Monday 8am |
| **Phased** | 6-16 weeks (2-4 weeks/module) | Medium (module isolation) | Medium | Mid-market (50-500 users), distinct modules | Module-by-module (Marketing → Sales → Service) |
| **Parallel Run** | 3-6 months | Low (validation in production) | Highest | Enterprise (500+ users), regulatory, complex customizations | Gradual traffic shift (10% → 50% → 100%) |

### Decision factors

| Factor | Favors Big Bang | Favors Phased | Favors Parallel |
|--------|-----------------|---------------|-----------------|
| **User count** | <50 | 50-500 | >500 |
| **Custom objects/fields** | <20 | 20-100 | >100 |
| **Data volume** | <100k records | 100k-1M | >1M |
| **Integration count** | <5 | 5-20 | >20 |
| **Regulatory/compliance** | None | Light (GDPR) | Heavy (HIPAA, FINRA, ITAR) |
| **Team bandwidth** | Dedicated 1-2 weeks | Part-time 2-3 months | Dedicated 3-6 months |
| **Risk tolerance** | Low (can roll back) | Medium | Zero (cannot fail) |

## What are the phases of a CRM migration?

```
PHASE 1: DISCOVERY (1-3 weeks)
├─ Inventory: Objects, fields, relationships, picklists, automation, reports, integrations
├─ Data audit: Volume, quality (dupes, nulls, format), ownership, retention requirements
├─ Stakeholder map: Users, admins, integrations, external partners, leadership
├─ Success criteria: "Go-live when X% records validated, Y critical reports match, Z users trained"

PHASE 2: DESIGN (2-4 weeks)
├─ Target schema mapping: Source field → Target field (type, picklist values, required, unique)
├─ Transformation rules: Concatenation, splitting, formatting, enrichment, default values
├─ Dedupe strategy: Matching rules (email, domain, name+company), survivorship (newest, most complete)
├─ Migration spec doc: Signed off by source admin, target admin, project lead, data owner

PHASE 3: BUILD (2-6 weeks)
├─ Environment: Sandbox (Salesforce), Test portal (HubSpot), Demo org (Pipedrive)
├─ Extract scripts: API queries, report exports, database dumps
├─ Transform scripts: Python/SQL/dbt/ETL tool (Zapier/Make/MuleSoft)
├─ Load scripts: Vendor importer (CSV/API), Bulk API, Data Loader, custom upsert
├─ Validation queries: Row counts, field completeness, referential integrity, business rules

PHASE 4: TEST (1-3 weeks per iteration)
├─ Unit: Each object load → validation queries pass
├─ Integration: Parent→Child (Account→Contact→Opportunity→Activity) order respected
├─ UAT: 5-10 power users test daily workflows (create, edit, search, report, automate)
├─ Performance: Load time, search speed, report render, API quota impact
├─ Security: Field-level security, sharing rules, profile permissions match source

PHASE 5: CUTOVER (1 weekend to 1 month)
├─ Freeze: Source read-only (Big Bang) or module freeze (Phased)
├─ Delta load: Changes since last test load (CDC, modified date, audit log)
├─ Smoke test: Critical paths (lead→deal→close, ticket→resolve, campaign→report)
├─ Go/No-Go: Stakeholder sign-off on success criteria
├─ Switch: DNS, SSO, integration endpoints, user access

PHASE 6: POST-MIGRATION (2-8 weeks)
├─ Hypercare: Dedicated support channel, daily standups, rapid fix SLA (4hr)
├─ Validation: Weekly data quality reports, user feedback surveys, adoption metrics
├─ Decommission: Source read-only → export archive → cancel contract → remove integrations
├─ Retrospective: Lessons learned, documentation update, runbook for next migration
```

## Why is data mapping the hard part of a CRM migration?

### Object mapping examples

| Source (Salesforce) | Target (HubSpot) | Complexity |
|---------------------|------------------|------------|
| Account | Company | Direct (Name, Domain, Industry, Annual Revenue) |
| Contact | Contact | Direct (Email, Name, Phone, Owner) |
| Lead | Contact (lifecycle=lead) | Status mapping, conversion logic |
| Opportunity | Deal | Pipeline/stage mapping, probability, forecast category |
| Campaign | Marketing Campaign | Hierarchy (parent/child), member status mapping |
| Task/Event | Activity (Task/Meeting/Call) | Type mapping, recurring series handling |
| Case | Ticket | Pipeline/stage, SLA, owner, resolution |
| Custom Object X | Custom Object X | Field-by-field, relationships, automation rebuild |

### Field transformation patterns

| Pattern | Example | Tool |
|---------|---------|------|
| **Direct copy** | Email → Email | All |
| **Picklist remap** | "Prospect/Lead/Customer" → "Lead/MQL/SQL/Customer" | Lookup table in ETL |
| **Concatenation** | FirstName + " " + LastName → Full Name | Formula/Script |
| **Split** | "John Doe <john@co.com>" → FirstName, LastName, Email | Regex/Script |
| **Formatting** | Phone: "+1 (555) 123-4567" → E.164 "+15551234567" | Library (phonenumbers) |
| **Enrichment** | Domain → Company size, tech stack, location | Clearbit/ZoomInfo API in ETL |
| **Default/Null handling** | Null Industry → "Unknown" | COALESCE/IFNULL |
| **Dedupe key** | Email + Domain → Hash for matching | MD5/SHA256 in ETL |

### Relationship preservation (critical)

| Relationship | Source | Target | Migration order |
|--------------|--------|--------|-----------------|
| Account → Contact | Parent → Child | Company → Contact | 1. Companies, 2. Contacts |
| Contact → Opportunity | Contact Role | Contact → Deal (association) | 3. Deals (after Contacts) |
| Opportunity → Activity | Related List | Deal → Activity (association) | 4. Activities (after Deals) |
| Campaign → Lead/Contact | Campaign Member | Campaign → Contact (association) | After Contacts |
| Case → Account/Contact | Parent | Ticket → Company/Contact | After Companies/Contacts |

**Rule:** Load parents before children. Use external IDs (Source ID) for upsert matching.

## How do you deduplicate data during a CRM migration?

### Matching rules (priority order)

| Rule | Fields | Confidence | Action |
|------|--------|------------|--------|
| **Exact email** | Email (normalized lower) | 100% | Auto-merge (survivor: most complete) |
| **Exact domain + name** | Company domain + Contact name | 90% | Auto-merge (survivor: most recent activity) |
| **Fuzzy name + company** | Name (Levenshtein ≤2) + Company (domain match) | 75% | Queue for manual review |
| **Phone + zip** | Phone (E.164) + Postal code | 70% | Queue for manual review |
| **Custom matching** | External ID (Source CRM ID) | 100% | Auto-match (preserves relationships) |

### Survivorship rules (which record wins)

| Field | Rule |
|-------|------|
| **Email** | Most recent verified (bounce-free) |
| **Phone** | Most recent (by activity date) |
| **Address** | Most complete (street+city+state+zip+country) |
| **Owner** | Target CRM assignment rules (territory/round-robin) |
| **Created Date** | Preserve original (audit trail) |
| **Custom fields** | Most recently updated (by modified date) |
| **Activities** | Merge all (dedupe by subject+date+type) |

## How do CRM migration tools compare?

| Tool | Type | Best for | Volume limit | Custom objects | Cost |
|------|------|----------|--------------|----------------|------|
| **HubSpot Import** | Vendor native | HubSpot ← CSV/API (Contacts, Companies, Deals, Tickets, Products) | 1M rows/file | Yes (custom objects) | Free |
| **Salesforce Data Loader** | Vendor native | Salesforce ← CSV (all objects, Bulk API) | 5M records/batch | Yes | Free |
| **Salesforce Data Import Wizard** | Vendor native | Salesforce ← CSV (standard objects, guided) | 50k records | No | Free |
| **Pipedrive Import** | Vendor native | Pipedrive ← CSV/Excel (People, Organizations, Deals, Activities) | 100k rows | Limited | Free |
| **Zapier/Make** | iPaaS (light) | App-to-app, delta sync, transformation | 100k tasks/mo | Via HTTP/API | $20-500/mo |
| **Tray.io** | iPaaS (enterprise) | Complex transformation, API orchestration | Unlimited | Yes | $20k+/yr |
| **MuleSoft/Boomi/Celigo** | iPaaS (heavy) | ERP↔CRM, governance, high volume | Unlimited | Yes | $50k-500k+/yr |
| **dbt + Hightouch/Census** | Reverse ETL | Warehouse → CRM (derived metrics) | Millions | Yes (SQL) | $350-1000+/mo |
| **Specialized services** | Consultancy | Strategy, execution, validation, training | Any | Yes | $50k-500k+ |

### When to use each

| Scenario | Recommended tool |
|----------|------------------|
| Salesforce → HubSpot (standard objects, <500k records) | HubSpot Import (CSV export from SF Data Loader) |
| HubSpot → Salesforce (standard objects, <500k records) | Salesforce Data Loader (CSV export from HubSpot) |
| Pipedrive → HubSpot (deals + activities) | Zapier/Make (Pipedrive API → HubSpot API) |
| Salesforce → Dynamics 365 (custom objects, ERP sync) | KingswaySoft / MuleSoft / Boomi |
| HubSpot → Pipedrive (sales-only, activities critical) | Make (better activity/line-item handling) |
| Custom CRM → Salesforce (legacy DB, complex schema) | Python/SSIS → Data Loader + custom mapping doc |
| Multi-source → Single CRM (merge 3 CRMs) | MuleSoft/Boomi (master data management) |
| Warehouse scores → CRM (LTV, churn, health) | Hightouch/Census (Reverse ETL) |

## What should a pre-cutover validation checklist include?

| Check | Query | Pass threshold |
|-------|-------|----------------|
| **Row count parity** | `SELECT COUNT(*) FROM source_object` vs `target_object` | ±1% (excl. archived) |
| **Required field completeness** | `COUNT(*) WHERE required_field IS NULL` | 0 |
| **Picklist conformity** | `COUNT(*) WHERE field_value NOT IN (target_picklist)` | 0 |
| **Referential integrity** | `COUNT(child) WHERE parent_id NOT IN (SELECT id FROM parent)` | 0 |
| **Dedupe residual** | `COUNT(*) GROUP BY email HAVING COUNT > 1` | 0 (or documented exceptions) |
| **Owner assignment** | `COUNT(*) WHERE owner_id IS NULL` | 0 (or queue per rules) |
| **Date logic** | `COUNT(*) WHERE close_date < created_date` | 0 |
| **Currency consistency** | `SUM(amount) source` vs `target` | ±0.5% |
| **Activity linkage** | `COUNT(activity) WHERE deal_id IS NULL` | <5% (orphaned allowed) |
| **Report parity** | Key reports (pipeline, forecast, activity) source vs target | ±5% variance explained |

## What does a big-bang cutover runbook look like?

### T-7 days
- [ ] Final test load in sandbox → validation checklist 100% pass
- [ ] UAT sign-off from 5 power users per department
- [ ] Integration endpoints updated in staging (webhooks, API keys)
- [ ] Communication sent: "Migration this weekend, system read-only Friday 6pm"
- [ ] Rollback plan documented (DNS, SSO, data export)

### T-1 day (Friday)
- [ ] 4:00 PM: Final delta extract from source (modified since last test load)
- [ ] 4:30 PM: Transform + load delta to target sandbox → validation
- [ ] 5:30 PM: Source CRM set to read-only (API + UI)
- [ ] 6:00 PM: **FREEZE**, no new data in source
- [ ] 6:15 PM: Delta load to PRODUCTION target
- [ ] 7:30 PM: Validation checklist on production
- [ ] 8:00 PM: Smoke test critical paths (3 per department)
- [ ] 8:30 PM: Go/No-Go decision (Project Lead + Data Owner + IT Lead)
- [ ] 9:00 PM: **GO** → DNS cutover, SSO switch, integration endpoints → PROD
- [ ] 9:30 PM: User communication: "System live, new URL, login instructions"
- [ ] 10:00 PM: Monitoring dashboard active (error rates, API latency, login success)

### T+1 (Saturday)
- [ ] 9:00 AM: Health check (record counts, integration heartbeats, user logins)
- [ ] 11:00 AM: Power user verification (5 per dept confirm workflows)
- [ ] 2:00 PM: Issue triage (Slack channel, 4hr SLA)

### T+2 (Sunday)
- [ ] 10:00 AM: Full validation report (all checklist items)
- [ ] 2:00 PM: Go/No-Go for Monday business day
- [ ] 4:00 PM: Final communication to all users

### T+3 (Monday - Go-Live)
- [ ] 7:00 AM: Hypercare team on standby (dedicated Slack, phone)
- [ ] 8:00 AM: Business as usual
- [ ] 10:00 AM: First issue triage
- [ ] 4:00 PM: Day 1 retrospective

## What are common CRM migration failures and how do you prevent them?

| Failure | Phase | Symptom | Prevention |
|---------|-------|---------|------------|
| **Picklist mismatch** | Design | "Industry" values don't map; 20% records fail load | Exhaustive picklist mapping doc; validation query pre-load |
| **Owner assignment broken** | Build | Deals unowned; reps can't see records | Target assignment rules configured; default owner queue |
| **Activity loss** | Build | Emails/meetings not linked to deals | Preserve `WhatId`/`WhoId` mapping; test activity→deal linkage |
| **Delta load missed records** | Cutover | Records modified during freeze not in target | CDC (Change Data Capture) or audit log query for delta |
| **Integration break** | Cutover | Marketing automation still writes to old CRM | Integration endpoint inventory; pre-update in staging; parallel test |
| **User resistance** | Post | "I can't find X"; shadow CRM in spreadsheets | Training 2 weeks pre; super users per team; feedback loop daily |
| **Performance degradation** | Post | Reports timeout; search slow | Index optimization; report optimization; archive old data |
| **Compliance gap** | Design | PII fields not encrypted; audit trail lost | Security review pre-migration; field-level encryption config |

## How do you estimate a CRM migration budget?

| Component | SMB (Big Bang, self-serve) | Mid-market (Phased, partner) | Enterprise (Parallel, SI) |
|-----------|----------------------------|------------------------------|---------------------------|
| **Discovery/Design** | 40 hrs × $150 = $6k | 200 hrs × $200 = $40k | 500 hrs × $250 = $125k |
| **Build/Scripts** | 80 hrs × $150 = $12k | 400 hrs × $200 = $80k | 1,000 hrs × $250 = $250k |
| **Testing/UAT** | 40 hrs × $150 = $6k | 200 hrs × $200 = $40k | 500 hrs × $250 = $125k |
| **Cutover/Hypercare** | 24 hrs × $200 = $5k | 120 hrs × $250 = $30k | 400 hrs × $300 = $120k |
| **Tools/Licenses** | $0 (native) | $5k-20k (Zapier/Make/Tray) | $50k-200k (MuleSoft/Boomi) |
| **Partner/SI fees** | $0 | $50k-150k | $200k-1M+ |
| **Total** | **$29k** | **$240k-360k** | **$820k-1.8M+** |

Run a pilot migration before you commit the full timeline. Move a small, representative slice of accounts, contacts, deals, and activities into a test area or a limited part of the new CRM, then ask sales and service users to complete their normal work in it. Check field mappings, duplicate handling, permissions, reports, and integrations against the source system, and log every mismatch. A pilot that exposes a broken mapping or a missing history import is inexpensive. The same problem found after cutover becomes lost trust, manual cleanup, and a team that quietly returns to spreadsheets.

Validate with counts and spot checks, not impressions. Reconcile record counts by object and stage, sample open deals and recent activity for completeness, and confirm totals match between source and destination within tolerances you agreed before the move. Owners should sign off their own areas, because a central project team cannot judge whether a support queue or territory assignment is correct. Keep a defect log with severity, owner, and fix date, and make cutover conditional on closing the defects that would block daily work rather than treating every issue as equally urgent.

Budget for training and adoption alongside the technical move. Users who helped validate the pilot, reviewed the new pipeline stages, and practised their top tasks before launch rarely need rescue afterwards. Schedule short role-based sessions, publish one-page guides for the workflows people use most, and staff a hypercare rota for the first weeks when questions peak. Measure adoption by team and stage after launch, and follow up where usage drops. A technically perfect migration still fails if reps keep the real pipeline in a spreadsheet.

Agree rollback criteria before cutover, while judgement is calm. Decide which failures would pause or reverse the move, such as missing open opportunities, broken permissions, or integrations that cannot be restored within the agreed window. Name who can make that call, how users will be notified, and how records created in the new system during the window will be handled if you return to the old one. Writing those decisions down protects the project from both panic and stubbornness when go-live does not go to plan.

Plan the communications cadence with the same care as the data work. Tell users what will freeze, when it will freeze, and which system remains authoritative for deals and customer contacts during the window. Send a short update at each milestone rather than a single launch announcement, and repeat where to raise problems during hypercare. After the move, archive the old system read-only for an agreed period, retire unused integrations, and review permissions and reports that were carried over by habit. That tidy-up prevents two competing versions of the truth from drifting apart once the project team moves on to other work.

Hold a short retrospective with each department a month after cutover. Ask what data they still check elsewhere, which reports they rebuilt in a spreadsheet, and which training gaps caused workarounds, then assign fixes with owners and dates. Those answers usually reveal the remaining mapping and adoption problems more clearly than the original defect log, and closing them turns a completed migration into a system people actually trust for daily decisions across sales, service, and leadership reporting every single week. Publish the retrospective actions so teams can see that feedback changed the new system already.

## Frequently asked questions

**Can I migrate Salesforce → HubSpot without a partner?**

Yes, for standard objects (Contacts, Companies, Deals, Tickets) using HubSpot's native Salesforce integration (bi-directional sync) or CSV export/import. For custom objects, complex automation, CPQ, territory, partner recommended.

**How long does a typical migration take?**

| Scope | Calendar time |
|-------|---------------|
| Salesforce ↔ HubSpot (standard, <100k records) | 2-4 weeks |
| Pipedrive → HubSpot (deals + activities) | 3-6 weeks |
| Salesforce → Dynamics 365 (custom, ERP) | 3-6 months |
| Legacy custom CRM → Salesforce | 4-8 months |
| Multi-CRM merge → single | 6-12 months |

**What about historical activity data (emails, calls, notes)?**

- **Salesforce → HubSpot:** Activities sync via native integration (last 2 years by default, configurable).
- **CSV export:** Most CRMs export activities as CSV (Subject, Date, Type, Body, Related To). Import via target's activity importer.
- **Volume:** If >1M activities, consider archiving >2 years to warehouse (Snowflake) and importing only recent.

**Can I run both CRMs in parallel indefinitely?**

Technically yes (integration sync), but costly: double licenses, double admin, sync conflicts, user confusion. Set a hard decommission date (max 90 days post-cutover for Parallel Run).

**How do I handle "Custom Object X" that doesn't exist in target?**

Options: (1) Map to existing object + custom fields (simpler). (2) Create custom object in target (HubSpot/Salesforce/Dynamics/Pipedrive support this). (3) Flatten to notes/attachments on parent (last resort). Document decision in migration spec.

**What's the difference between migration and integration?**

| Migration | Integration |
|-----------|-------------|
| One-time project | Ongoing process |
| Source → Target (directional) | Bidirectional (usually) |
| Complete history | Current/future state |
| Decommission source | Source remains live |
| Project team | Ops/IT team |
| Success = data parity | Success = sync health |

## Sources

- https://knowledge.hubspot.com/crm-setup/import-data-into-hubspot — HubSpot import guide (not opened)
- https://help.salesforce.com/s/articleView?id=sf.data_importer.htm — Salesforce Data Import Wizard (not opened)
- https://www.nutshell.com/crm-data-migration — Nutshell migration guide (not opened)
- https://learn.microsoft.com/en-us/dynamics-365/customerengagement/on-premises/migrate-data — Dynamics 365 migration (not opened)
- https://www.mrss.com/services/crm-migration — MRSS migration services (not opened)
- https://www.elefanterevops.com/ — Elephant RevOps migration (not opened)
- https://www.tringapps.com/crm-migration — TringApps migration (not opened)
- https://www.datamigration.com/ — DataMigration.com (not opened)
- /blog/what-is-crm/ — CRM fundamentals (existing)
- /best-tools/crm-software/ — CRM platforms (existing)
- /blog/crm-integration/ — CRM integration patterns (this batch)
- /tools/crm-cost-calculator/ — CRM cost calculator (existing)

## Editorial note

**Publication hold:** Do not convert this draft as-is. The asserted migration costs, timelines, tool limits, import coverage, and match-confidence percentages lack verified sources. Exact email matches do not establish that two records belong to the same person, so the proposed automatic merge is unsafe. The sample cutover extracts changes before the source freeze, which could miss updates; any cutover needs a reconciled final delta after writes stop. Parallel operation does not guarantee low or zero risk, and rollback must account for writes made in the new system.

TODO-VERIFY items:
- HubSpot native Salesforce sync: custom object coverage, activity history depth | https://knowledge.hubspot.com/crm-setup/import-data-into-hubspot
- Salesforce Data Loader vs Import Wizard: limits, Bulk API, scheduling | https://help.salesforce.com/s/articleView?id=sf.data_importer.htm
- Nutshell migration tool capabilities | https://www.nutshell.com/crm-data-migration
- Dynamics 365 migration methods (KingswaySoft, Data Migration Framework) | https://learn.microsoft.com/en-us/dynamics-365/customerengagement/on-premises/migrate-data
- MRSS/Elephant RevOps/TringApps migration service scope and pricing | https://www.mrss.com/services/crm-migration, https://www.elefanterevops.com/, https://www.tringapps.com/crm-migration
- HubSpot/Salesforce/Pipedrive activity export/import limits and formatting | Vendor docs

TODO-EXPERIENCE items:
- Salesforce → HubSpot migration: custom object mapping effort (hours per object)
- HubSpot → Pipedrive: activity (email/meeting) linkage preservation rate
- Parallel Run: Salesforce + HubSpot bidirectional sync conflict resolution
- Delta load: CDC vs modified_date query performance on 1M+ records
- Post-migration: user adoption tracking (login rate, record creation, report usage)

Overlap risks:
- /blog/crm-integration — ongoing integration patterns; link for distinction
- /best-tools/crm-software — platform native import tools; link for vendor importers
- Individual review pages — link for platform migration capabilities

Open questions:
- Should "CRM data archival" (warehouse for historical data) be a separate page?
- Should migration from specific CRMs (Zoho, Freshsales, Copper, Close) have dedicated guides?
- How to handle GDPR/CCPA "right to be forgotten" during migration (PII in transit)?

Moved TODO items from body:

- TODO-VERIFY: HubSpot native Salesforce sync coverage for custom objects.
- TODO-VERIFY: HubSpot/Salesforce/Pipedrive activity export/import limits.
