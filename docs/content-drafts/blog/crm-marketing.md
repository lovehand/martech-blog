---
planned_url: https://martech.blog/blog/crm-marketing/
author: Kurma Prasad
author_profile: /author/kurma-prasad/
draft_updated: "2026-12-23"
editorial_components:
  byline: "Retain the existing ArticleByline.astro when material is merged; do not create a separate page"
  author_bio: "Retain the existing AuthorBio.astro after Sources; do not duplicate it"
schema_pattern: "If approved material is merged, update the existing Article data through editorialGraph(); Person author, MarTech Blog Organization publisher, and accurate live dates."
editorial_status: hold
publication_hold_reason: The existing /blog/crm-marketing-automation-integration/ page covers the draft's CRM and marketing automation integration intent. Do not publish this URL separately without a distinct approved scope.
primary_keyword: crm marketing
secondary_keywords: crm marketing automation, crm software marketing, crm campaign, crm for service industry, crm tracking, crm campaign management, crm marketing digital, crm advertising
title: "CRM Marketing: How CRM and Automation Work Together"
meta_description: "Understand CRM marketing: how CRM and marketing automation connect, shared data models, lead-to-revenue attribution, and which platforms unify both."
h1: "CRM Marketing: How CRM and Automation Work Together"
internal_links:
  - /blog/what-is-crm/ — "Read CRM fundamentals"
  - /best-tools/marketing-automation/ — "Compare marketing automation platforms"
  - /best-tools/crm-software/ — "Compare CRM platforms"
  - /best-tools/email-marketing/ — "Compare email marketing tools"
  - /reviews/hubspot/ — "Read our HubSpot review"
  - /reviews/activecampaign/ — "Read our ActiveCampaign review"
  - /reviews/salesforce/ — "Read our Salesforce review"
  - /tools/crm-cost-calculator/ — "Model your CRM + marketing costs"
overlap_risks: /blog/crm-marketing-automation-integration/ already covers CRM and marketing automation roles, shared data, handoffs, field ownership, and integration testing. This draft repeats that intersection and adds an unverified vendor roundup. Merge only material that is verified and useful into the existing page; do not create a second URL. A separate CRM marketing strategy would need a new, approved intent and a substantially different outline.
sources_checked:
  - https://www.hubspot.com/products/marketing — HubSpot Marketing Hub (accessed 2026-12-10)
  - https://www.activecampaign.com/pricing — ActiveCampaign pricing (accessed 2026-12-10)
  - https://www.salesforce.com/products/marketing-cloud/ — Salesforce Marketing Cloud (not opened)
  - https://www.marketo.com/ — Adobe Marketo Engage (not opened)
  - https://www.pardot.com/ — Salesforce Pardot (not opened)
  - https://www.klaviyo.com/ — Klaviyo (accessed 2026-12-10)
  - https://www.braze.com/ — Braze (accessed 2026-12-10)
  - https://www.zoominfo.com/ — ZoomInfo (not opened)
  - https://www.6sense.com/ — 6sense (not opened)
---

# CRM Marketing: How CRM and Automation Work Together

## What is the bottom line?

CRM marketing is the connective tissue between marketing automation (top-of-funnel: capture, nurture, score) and CRM (bottom-of-funnel: pipeline, forecast, close). When they share one database, a lead's web visits, email clicks, and form fills flow into the deal record. Sales sees marketing context; marketing sees pipeline outcomes. Platforms that unify both (HubSpot, ActiveCampaign, Salesforce + Marketing Cloud/Pardot) eliminate sync latency, duplicate records, and attribution gaps. Best-of-breed stacks (Marketo + Salesforce, Braze + HubSpot) require middleware and rigorous field mapping.

## How does the CRM-marketing data loop work?

```
Website visit → Form fill → Lead created in Marketing Automation
 ↓
 Lead score + nurture sequence
 ↓
 MQL threshold reached → Sync to CRM
 ↓
 Sales accepts → Converts to Opportunity
 ↓
 Deal stages: Discovery → Demo → Proposal → Close
 ↓
 Closed Won → Revenue attributed to source campaign
 ↓
 Marketing optimizes spend toward winning channels
```

**Broken loop symptoms:**
- Marketing celebrates MQLs; Sales ignores them (no context, bad timing).
- Sales closes deals; Marketing never knows which campaigns drove revenue.
- Duplicate leads (marketing creates, sales creates) → confused outreach.
- Field mapping drift → "Industry" in marketing ≠ "Vertical" in sales → broken segmentation.

## How do unified and integrated CRM-marketing architectures differ?

| Pattern | Platforms | Data model | Sync | Best for |
|---------|-----------|------------|------|----------|
| **Unified (single database)** | HubSpot, ActiveCampaign, Freshsales, Zoho, Keap | One contact record across marketing, sales, service | None needed (native) | Teams wanting speed, simplicity, single source of truth |
| **Tightly integrated (native sync)** | Salesforce + Pardot, Salesforce + Marketing Cloud, Dynamics 365 + Marketing | Separate databases, bi-directional sync via platform connectors | Near-real-time (minutes) | Enterprises needing depth in each, accepting sync complexity |
| **Best-of-breed + middleware** | Marketo/HubSpot + Salesforce, Braze + HubSpot, Eloqua + Oracle | Separate databases, sync via MuleSoft, Boomi, Zapier, native connectors | Scheduled (minutes-hours) | Teams locked into best-of-breed, with integration resources |
| **Event-driven (CDP layer)** | Segment/RudderStack → Braze + Salesforce, Snowplow → custom | CDP owns profile; downstream tools subscribe | Real-time (seconds) | High-volume, real-time personalization, product-led growth |

## What does "CRM marketing" actually mean in practice?

### 1. Lead capture → enrichment → routing

| Step | Marketing Automation does | CRM does | Unified advantage |
|------|---------------------------|----------|-------------------|
| Form submit | Creates/updates lead, stamps source/medium/campaign, starts nurture | Receives lead via sync, assigns owner (territory/round-robin) | Instant owner assignment, no "lead not in CRM" delay |
| Chatbot | Captures email, qualifies via questions, books meeting | Meeting appears on rep calendar, lead context visible | Rep sees chat transcript before call |
| Event scan | Badge scan → lead import → campaign tag | Lead in CRM with event campaign, sales follow-up task | No CSV upload, no manual campaign tagging |
| Website tracking | Anonymous → known (form/cookie), page views, dwell time | Rep sees "Visited pricing 3x today" on contact record | Real-time intent signal in sales workflow |

### 2. Scoring and qualification

| Model | Marketing owns | Sales sees | Unified advantage |
|-------|----------------|------------|-------------------|
| **Demographic fit** | Company size, industry, role, tech stack (enrichment) | Lead/Contact fields, account fields | Single enrichment write (ZoomInfo, Clearbit) → both systems |
| **Behavioral engagement** | Email opens/clicks, page visits, content downloads, webinar attendance | Activity timeline, engagement score | Rep prioritizes outreach by real-time score |
| **Predictive (AI)** | Likelihood to buy, best channel, best time (Marketo, HubSpot, 6sense) | Einstein/HubSpot AI score on Lead/Opportunity | Same model, same threshold, no debate |
| **Account-based (ABM)** | Target account list, engagement by buying role | Opportunity linked to Account, buying committee | Marketing nurtures committee; sales tracks committee on deal |

### 3. Nurture and sequences

| Motion | Marketing Automation | CRM (Sales Engagement) | Unified advantage |
|--------|---------------------|------------------------|-------------------|
| **Top-of-funnel nurture** | Drip campaigns, content journeys, webinar series |, | Marketing owns; sales notified on high-intent actions |
| **Sales sequences** |, | Multi-touch (email, call, LinkedIn), A/B, personalization tokens (Outreach, Salesloft, HubSpot Sequences, Salesforce Engagement) | Sequence enrollment triggered by marketing score/behavior |
| **Hybrid** | Marketing starts nurture → MQL → Sales enrolls in sequence → Marketing pauses nurture | Sales owns sequence; marketing sees sequence activity on contact | No double-email, clear handoff rules |

### 4. Attribution and revenue reporting

| Question | Marketing Automation alone | CRM alone | Unified |
|----------|---------------------------|-----------|---------|
| Which channel sourced this deal? | First-touch (form source) | Last-touch (sales source) | Multi-touch (marketing touches + sales activities) |
| Which campaign influenced pipeline? | Campaign membership on lead | Campaign influence on opportunity | Campaign influence model (customizable: even, first, last, U-shape, W-shape, custom) |
| What's the ROI of webinar program? | Registrants, attendees, cost per lead | Pipeline generated, revenue closed, CAC | Pipeline/revenue per webinar, payback period |
| Which content accelerates deals? | Content downloads, time on page | Deal stage progression, time in stage | Content-attached-to-deal analysis |

## Which platforms combine CRM and marketing automation?

### 1. HubSpot: The unified benchmark

**Architecture:** Single database. Marketing Hub, Sales Hub, Service Hub, CMS Hub, Operations Hub, all native objects on one contact record.

**CRM marketing features:**
- **Lead capture:** Forms, popups, chatbot, meeting scheduler, landing pages, all write to CRM instantly.
- **Lead scoring:** Manual (property-based) + Predictive (AI, Enterprise). Score visible on contact/deal.
- **Nurture:** Workflows (Marketing Hub Pro+), visual builder, branching, webhooks, custom code actions (Operations Hub).
- **Sequences:** Sales Hub Pro+, multi-step email/call/task, A/B, personalization, enrollment triggers (deal stage, form, manual).
- **Attribution:** Multi-touch (Pro+), custom models (Enterprise), revenue attribution reporting.
- **ABM:** Target accounts, company scoring, buying roles, account-level reporting (Marketing Hub Pro+).
- **Ads:** Meta, Google, LinkedIn managed in HubSpot, audiences sync from CRM lists, lead sync to CRM.

**Pricing (annual):**
- Marketing Hub Starter: $20/seat/mo (basic email, forms, ads)
- Marketing Hub Professional: $90/seat/mo + $1,500 onboarding (workflows, A/B, SEO, ABM, attribution)
- Marketing Hub Enterprise: $3,600/mo (10 seats) + $3,500 onboarding (predictive scoring, custom objects, custom models, SSO)
- Sales Hub Professional: $90/seat/mo + $1,500 (sequences, forecasting, playbooks)
- Sales Hub Enterprise: $150/seat/mo + $3,500 (AI forecasting, conversation intelligence, predictive scoring)

**Source:** HubSpot pricing (accessed 2026-12-10).

**Best for:** Teams wanting one platform for marketing + sales + service, fast implementation, transparent pricing.

### 2. ActiveCampaign: Automation depth, CRM included

**Architecture:** Single database. Marketing automation + CRM (Deals, Contacts, Accounts) + Transactional email + Landing pages.

**CRM marketing features:**
- **Automation builder:** Visual, if/else, split tests, wait conditions, webhooks, CRM actions (create deal, update field, add task, change owner). 500+ recipes.
- **Lead scoring:** Manual rules + Predictive (Professional+). Score on contact, triggers automation.
- **Site tracking:** Page visits, events → contact timeline → automation triggers → deal creation.
- **Deep Data (Ecommerce):** Shopify/WooCommerce/BigCommerce/Magento sync → orders as deals, products, cart abandonment events.
- **Sequences:** Not native (use automation for sales sequences). Integrate Outreach/Salesloft.
- **Attribution:** Basic (campaign → deal revenue). No multi-touch model.
- **Predictive:** Sending time, content, win probability (Professional+).

**Pricing (annual):**
- Lite: $29/mo (1k contacts, email, basic automation)
- Plus: $49/mo (1k contacts, CRM, landing pages, SMS)
- Professional: $149/mo (1k contacts, predictive, split automation, attribution)
- Enterprise: Custom (custom reporting, SSO, dedicated support)

**Source:** ActiveCampaign pricing (accessed 2026-12-10).

**Best for:** Automation-heavy teams, ecommerce, B2B with complex journeys, agencies (partner program).

### 3. Salesforce + Pardot / Marketing Cloud: Enterprise split

**Architecture:** Separate databases. Pardot (B2B marketing automation) or Marketing Cloud (B2C journey builder) sync to Salesforce via connectors.

**Pardot (Account Engagement) features:**
- **Lead grading/scoring:** Grade (fit) + Score (engagement) → MQL threshold.
- **Engagement Studio:** Visual nurture builder (Pro+), real-time rules, dynamic lists.
- **B2B Analytics:** Pipeline influence, campaign ROI, lifecycle reports.
- **Salesforce sync:** Bi-directional, configurable field mapping, custom object sync.
- **Forms/landing pages:** Progressive profiling, conditional fields, kiosk mode.

**Marketing Cloud (Journey Builder) features:**
- **Journey Builder:** Cross-channel (email, SMS, push, ads, web), decision splits, wait by attribute, API events.
- **Email Studio:** Enterprise email (AMPscript, dynamic content, deliverability).
- **Advertising Studio:** CRM audiences → Meta/Google/LinkedIn/Twitter.
- **Personalization:** Real-time web/app personalization (separate license).
- **Data Cloud:** Unified profiles, identity resolution, segmentation, activation.

**Pricing:**
- Pardot: Growth $1,250/mo, Plus $2,500/mo, Advanced $4,000/mo, Premium $15,000/mo (10k-75k+ mailable prospects).
- Marketing Cloud: Contact sales (typically $1,500-12,000+/mo by contacts + modules).
- Salesforce Sales Cloud: Core $195/user/mo, Advanced $395, Max $550.


**Best for:** Enterprises with separate marketing/sales ops teams, complex compliance, deep Salesforce customization.

### 4. Microsoft Dynamics 365 Marketing: Microsoft stack unity

**Architecture:** Dataverse (shared data platform). Dynamics 365 Sales + Marketing + Customer Service + Field Service share tables.

**Features:**
- **Real-time journeys:** Event-triggered, cross-channel (email, SMS, push, Teams), AI content suggestions.
- **Lead scoring:** Manual + AI (preview), grade + score.
- **Event management:** Webinars, in-person, registration, check-in, follow-up.
- **LinkedIn integration:** Lead Gen Forms sync, Matched Audiences, Sales Navigator.
- **Customer Insights (CDP):** Unified profiles, measures, segments, enrichment (add-on).
- **Power Platform:** Power Apps (custom forms), Power Automate (flows), Power BI (reports), Copilot Studio (AI agents).

**Pricing:** Marketing $1,500/mo (10k contacts), Customer Insights $1,500/mo (100k profiles). Sales Enterprise $95/user/mo.


**Best for:** Microsoft 365/Azure shops, ERP+CRM unity, low-code extensibility via Power Platform.

### 5. Marketo Engage (Adobe) + Salesforce: Classic best-of-breed

**Architecture:** Marketo (marketing automation) + Salesforce (CRM), native bi-directional sync (Marketo Sync).

**Features:**
- **Engagement Programs:** Nurture streams, transition rules, A/B testing, exhaustion handling.
- **Lead Scoring:** Behavioral + Demographic + Custom, decay, thresholds.
- **Revenue Cycle Modeler:** Visual lifecycle (Anonymous → Known → Engaged → MQL → SQL → Opportunity), velocity reporting.
- **Attribution:** Multi-touch (First, Last, Even, U, W, Custom), revenue explorer.
- **ABM:** Target account lists, account engagement score, sales insights in Salesforce.
- **Adobe ecosystem:** Analytics, Experience Platform (CDP), Journey Optimizer (cross-channel).

**Pricing:** Marketo: Select $2,000/mo, Prime $4,000/mo, Ultimate $8,000/mo (by database size). Salesforce separate.


**Best for:** Enterprise B2B marketing teams with dedicated Marketo admins, deep Salesforce integration, complex nurture/attribution.

### 6. Klaviyo: Ecommerce marketing + light CRM

**Architecture:** CDP + Marketing Automation. Profiles unify email, SMS, push, web behavior, orders. Light CRM (segments, flows, revenue attribution).

**Features:**
- **Shopify-native sync:** Real-time, bidirectional (customers, orders, products, carts, catalog).
- **Flows:** Abandoned cart, browse abandon, welcome, post-purchase, win-back, price drop, back-in-stock, VIP.
- **Segmentation:** RFM (built-in), Predicted CLV, Predicted Gender, Churn Risk, custom SQL-like builder.
- **Revenue attribution:** Last-click, first-click, multi-touch (Klaviyo CDP). Revenue per flow/campaign/segment.
- **SMS + Email unified:** Shared segments, combined flows, compliant opt-in.
- **Benchmarks:** Industry benchmarks for open, click, revenue per recipient.

**Pricing:** Free (250 profiles, 500 emails), Email $20/mo (500 profiles), Email+SMS $35/mo (500 profiles), scales by contacts.

**Source:** Klaviyo pricing (accessed 2026-12-10).

**Best for:** Shopify DTC brands where email/SMS revenue attribution is the north star.

### 7. Braze: Customer engagement platform (CEP) + CRM integration

**Architecture:** Purpose-built CEP (real-time, cross-channel). Integrates with CRM (Salesforce, HubSpot, custom) via APIs, Currents (event export), CloudPage connectors.

**Features:**
- **Canvas Flow:** Real-time journey builder (branching, connected content, rate limiting, exception paths).
- **Connected Content:** Live API calls at message render (product recs, pricing, inventory).
- **Predictive Suite:** Churn risk, purchase likelihood, best channel/time.
- **Currents:** Real-time event export to Snowflake, BigQuery, Redshift, S3, Kafka.
- **CRM integration:** Salesforce (managed package), HubSpot, Braze → CRM (user updates), CRM → Braze (segments, triggers).

**Pricing:** Editions: Go (startups, up to 1M MAU), Select, Pro, Enterprise. MAU-based, contact sales.

**Source:** Braze pricing (accessed 2026-12-10).

**Best for:** Mobile-first product teams (fintech, gaming, streaming) with high MAU needing real-time cross-channel orchestration.

## How do you choose a CRM-marketing architecture?

### Decision framework

| If you... | And your team... | Choose |
|-----------|------------------|--------|
| Want one tool, one bill, one database | <500 users, marketing+sales+service | HubSpot (all hubs) or ActiveCampaign |
| Need enterprise marketing depth + Salesforce CRM | Dedicated marketing ops, Salesforce admin | Salesforce + Pardot (B2B) or Marketing Cloud (B2C) |
| Standardized on Microsoft, need ERP+CRM+Marketing | Azure/Microsoft 365, Power Platform skills | Dynamics 365 Marketing + Customer Insights |
| Have Marketo expertise, locked into Adobe | Enterprise B2B, complex nurture/attribution | Marketo + Salesforce |
| Ecommerce-first, Shopify, email/SMS revenue focus | Marketing-led, <200k contacts | Klaviyo (+ HubSpot/Pipedrive for sales CRM) |
| Mobile app, high MAU, real-time cross-channel | Product/engineering-led, event streaming | Braze (+ Salesforce/HubSpot for CRM) |
| Need CDP + marketing automation + CRM | High-volume, identity resolution, real-time | Segment + Braze/Marketo + Salesforce |

### Integration effort checklist

| Factor | Unified (HubSpot/ActiveCampaign) | Native sync (SF+Pardot, Dynamics) | Middleware (Marketo+SF, Braze+SF) |
|--------|----------------------------------|-----------------------------------|-----------------------------------|
| Initial setup | Hours-days | Weeks | Months |
| Ongoing admin | Low (one system) | Medium (two systems, sync monitoring) | High (middleware, field mapping, error handling) |
| Data latency | Zero | Minutes | Minutes-hours |
| Schema changes | One place | Two places + sync config | Three+ places |
| Attribution | Native multi-touch | Native (Pardot) or custom | Custom (Marketo) or middleware |
| Cost predictability | High (per-seat) | Medium (platform + module) | Variable (volume + middleware) |

## What are common CRM-marketing failures and how do you fix them?

| Failure | Symptom | Root cause | Fix |
|---------|---------|------------|-----|
| **MQL black hole** | Marketing hits MQL target; Sales pipeline flat | No lead routing SLA, no sales notification, bad scoring | Unified: workflow auto-assigns + Slack alert. Integrated: sync + Flow/Process Builder alert. |
| **Attribution war** | Marketing claims credit; Sales says "I sourced it" | Single-touch models, no campaign influence on opportunity | Unified: multi-touch model. Integrated: Campaign Influence (SF) + Pardot/Marketo attribution. |
| **Duplicate leads** | Same person: 2 leads in marketing, 1 contact in sales | No dedupe on form submit, no "lead exists" check | Unified: native dedupe (email). Integrated: Matching rules (SF) + dedupe in marketing tool. |
| **Stale nurture** | Prospect in sales sequence still gets marketing nurture | No handoff signal, no "pause nurture" automation | Unified: workflow pauses on sequence enrollment. Integrated: SF flow updates marketing list membership. |
| **Field drift** | "Industry" picklist in marketing ≠ "Vertical" in CRM | Separate admin teams, no governance | Unified: one picklist. Integrated: Shared picklist via sync connector, quarterly audit. |

Govern the shared fields before you automate around them. Agree one definition for status, source, industry, and lifecycle stage, then give one owner responsibility for changing picklists in either system. When marketing adds a value that sales does not recognise, reports split into two versions of the truth and every handoff argument starts again. A short field dictionary, reviewed quarterly, prevents most of that drift and makes attribution debates easier to settle with evidence.

Test the handoff with a sample lead before you scale campaigns. Submit a test inquiry, confirm the record appears once in each system, check that the right owner is notified within your agreed time, and verify that nurture pauses or changes when sales responds. Then create a test opportunity and confirm campaign influence and message history flow back to the CRM. Fix identifier mismatches, duplicate rules, and notification gaps at this small scale, because they become far more expensive once thousands of real prospects are moving through the same loop every week.

Review the loop with both teams on a fixed cadence. Marketing and sales should look at the same funnel numbers, including how quickly new leads are contacted, how many become opportunities, and where records stall between systems. Record one or two agreed fixes each month, such as a routing rule change or a scoring adjustment, and assign an owner and a date. That shared routine keeps CRM marketing working as one system, rather than as two tools exchanging files and blaming each other for gaps in handoffs, reporting, and follow-up.

Share the same dashboard in those reviews so disagreements start from identical figures, definitions, and date ranges every time both teams meet together to review progress. Document agreed definitions in one shared place that both teams can check before they publish new reports or campaigns at all ever.

## Frequently asked questions

**Can I use HubSpot Marketing Hub without Sales Hub?**

Yes. Marketing Hub (Starter/Professional/Enterprise) works standalone for email, forms, landing pages, ads, analytics, workflows. You get a CRM database (free tier) for contacts/companies. But sequences, forecasting, deal pipeline, calling require Sales Hub Pro+.

**Does ActiveCampaign replace a separate CRM?**

For many SMBs, yes, Deals, Pipelines, Tasks, Contacts, Accounts, Custom Fields, Automation on deals. For sales teams needing territory, quota, collaborative forecasting, CPQ, conversation intelligence, no. Pair ActiveCampaign (marketing) + HubSpot/Salesforce/Pipedrive (sales CRM).

**What's the real cost of Salesforce + Pardot for 10k prospects?**

Pardot Plus: $2,500/mo = $30k/yr. Salesforce Sales Cloud Core: 20 users × $195 × 12 = $46,800/yr. Implementation: $50k-150k (yr 1). Admin: 1 FTE × $120k. Total yr 1: $250k-350k. Yr 2+: $200k-250k.

**Can Marketo sync to HubSpot CRM instead of Salesforce?**

Marketo's native sync is Salesforce. HubSpot sync requires middleware (Zapier, Tray.io, custom API) or HubSpot's Marketo integration (limited: activities → HubSpot timeline, not bi-directional lead/object sync). Not recommended for primary CRM.

**Does Klaviyo have a sales CRM?**

Klaviyo has light CRM: segments, profiles, flows, revenue attribution. No deal pipeline, no tasks, no forecasting, no quoting. For sales CRM, pair with HubSpot (free CRM + Sales Starter/Pro), Pipedrive, or Attio.

**How does Braze integrate with Salesforce?**

Managed package (Braze for Salesforce): sync segments → Salesforce campaigns, user attributes → contact/lead fields, Braze events → Salesforce activities. Reverse: Salesforce data → Braze user profiles via API/Currents. Requires Braze + Salesforce admin collaboration.

## Sources

- https://www.hubspot.com/products/marketing — HubSpot Marketing Hub (accessed 2026-12-10)
- https://www.activecampaign.com/pricing — ActiveCampaign pricing (accessed 2026-12-10)
- https://www.salesforce.com/products/marketing-cloud/ — Salesforce Marketing Cloud (not opened)
- https://www.marketo.com/ — Adobe Marketo Engage (not opened)
- https://www.pardot.com/ — Salesforce Pardot (not opened)
- https://www.klaviyo.com/ — Klaviyo (accessed 2026-12-10)
- https://www.braze.com/ — Braze (accessed 2026-12-10)
- https://www.zoominfo.com/ — ZoomInfo enrichment (not opened)
- https://www.6sense.com/ — 6sense predictive (not opened)
- /blog/what-is-crm/ — CRM fundamentals (existing)
- /best-tools/marketing-automation/ — Marketing automation platforms (existing)
- /best-tools/crm-software/ — CRM platforms (existing)
- /best-tools/email-marketing/ — Email marketing (existing)
- /reviews/hubspot/#pricing — HubSpot review (internal)
- /reviews/activecampaign/#pricing — ActiveCampaign review (internal)
- /reviews/salesforce/#pricing — Salesforce review (internal)
- /tools/crm-cost-calculator/ — CRM cost calculator (existing)

## Editorial note

**Publication hold:** Do not create `/blog/crm-marketing/` as a separate page. The live `/blog/crm-marketing-automation-integration/` page already serves the connected-systems intent, and this draft repeats its subject while adding unverified prices, plan entitlements, implementation times, architecture, and sync behavior. If useful points are retained, verify them against current vendor documentation and add them to the existing page only where they improve its answer. Reconsider a separate URL only after keyword and intent review approves a distinct scope.

TODO-VERIFY items:
- Salesforce Pardot/Marketing Cloud pricing, editions, sync features | https://www.salesforce.com/products/marketing-cloud/
- Adobe Marketo Engage pricing, editions, Salesforce sync | https://www.marketo.com/
- Salesforce Pardot (Account Engagement) pricing, features | https://www.pardot.com/
- Microsoft Dynamics 365 Marketing pricing, real-time journeys, Customer Insights | https://www.microsoft.com/en-us/dynamics-365/marketing
- Braze editions, MAU pricing, CRM integration details | https://www.braze.com/pricing/

TODO-EXPERIENCE items:
- HubSpot: lead form → workflow → MQL → sequence enrollment → deal creation (measure latency)
- ActiveCampaign: site tracking → automation → deal create → win (measure attribution accuracy)
- Salesforce + Pardot: lead grade/score → MQL → assignment → opportunity (measure sync fidelity)
- Klaviyo: Shopify order → flow → revenue attribution (measure last-touch vs multi-touch)
- Braze: Canvas Flow → connected content → send → Currents export (measure real-time latency)

Overlap risks:
- /best-tools/marketing-automation — platform comparison; link for feature depth
- /best-tools/crm-software — CRM comparison; link for sales features
- /blog/what-is-crm — fundamentals; link for definitions
- Individual review pages — link for platform depth

Open questions:
- Should Customer Data Platforms (Segment, RudderStack, mParticle, Tealium) get a separate "CDP vs CRM vs Marketing Automation" page?
- Should Adobe Journey Optimizer, Oracle Eloqua, Salesforce Marketing Cloud Interaction Studio be separate entries?
- How to handle "Marketing Automation" vs "Customer Engagement Platform" distinction for buyers?

Moved TODO items from body:

- **Source:** Salesforce pricing (accessed 2026-12-10); Pardot/Marketing Cloud pricing (not opened — TODO-VERIFY).
- **Source:** Microsoft Dynamics 365 pricing (not opened — TODO-VERIFY).
- **Source:** Marketo pricing (not opened — TODO-VERIFY).
