---
planned_url: https://www.martech.blog/blog/crm-examples/
primary_keyword: crm examples
secondary_keywords: customer relationship management examples, crm system examples, crm customer relationship management example, crm program examples, crm platform examples, customer relationship management system examples, examples of customer relationship management software, what is crm software examples
title: CRM Examples: 10 Use Cases by Industry and Team Size
meta_description: See 10 CRM examples across industries: SaaS, manufacturing, real estate, agencies, ecommerce, nonprofits. Match your use case to the right CRM type.
h1: CRM Examples 2026: 10 Real-World Use Cases by Industry and Team Size
internal_links:
  - /blog/what-is-crm/ — "Read our CRM fundamentals guide"
  - /best-tools/crm-software/ — "Compare CRM platforms"
  - /best-tools/crm-for-sales-teams/ — "See CRMs for sales teams"
  - /best-tools/crm-with-project-management/ — "See CRMs with project management"
  - /reviews/hubspot/ — "Read our HubSpot review"
  - /reviews/salesforce/ — "Read our Salesforce review"
  - /reviews/pipedrive/ — "Read our Pipedrive review"
  - /tools/crm-cost-calculator/ — "Model your own costs"
overlap_risks: /blog/what-is-crm covers CRM fundamentals. /best-tools/crm-software covers platform comparison. This page focuses on concrete use cases by industry/team-size — what the CRM actually does day-to-day for each profile. Link to both rather than duplicating definitions or feature tables.
sources_checked:
  - https://www.salesforce.com/customer-stories/ — Salesforce customer stories (not opened)
  - https://www.hubspot.com/customers — HubSpot customer stories (not opened)
  - https://www.pipedrive.com/en/customers — Pipedrive customer stories (not opened)
  - https://www.zoho.com/crm/customers.html — Zoho CRM customers (not opened)
  - https://www.freshworks.com/crm/customers/ — Freshsales customers (not opened)
  - https://www.microsoft.com/en-us/dynamics-365/customers — Dynamics 365 customers (not opened)
  - https://www.oracle.com/cx/customers/ — Oracle CX customers (not opened)
  - https://www.sap.com/customers.html — SAP customers (not opened)
---

# CRM Examples: 10 Use Cases by Industry and Team Size

## What is the bottom line?

A CRM looks different depending on who uses it. A 5-person SaaS startup tracking trials needs pipeline and product usage data. A 200-person manufacturer managing dealer forecasts needs account forecasting and rebate management. A real estate agent tracking showings needs mobile-first contact capture. This page shows 10 concrete CRM examples, industry, team size, sales motion, key workflows, and which CRM types fit.

## Which CRM example fits which industry and team?

| Example | Industry | Team size | Sales motion | Key CRM workflows | CRM type |
|---------|----------|-----------|--------------|-------------------|----------|
| 1. SaaS startup | B2B SaaS | 5-20 | Product-led, inbound | Trial → PQL → deal, usage tracking, expansion pipeline | Modern flexible (Attio, HubSpot) |
| 2. Digital agency | Marketing services | 10-50 | Outbound + referrals | Client onboarding, retainer tracking, project handoff, white-label portal | Agency-first (HubSpot, HighLevel) |
| 3. Manufacturing rep | Industrial equipment | 50-200 | Channel, territory | Dealer forecasting, rebate management, CPQ, ERP sync | Industry cloud (Salesforce Mfg, Dynamics) |
| 4. Real estate team | Residential/commercial | 5-30 | Relationship, referral | Contact capture, showing logs, transaction coordination, referral tracking | Mobile-first (Follow Up Boss, LionDesk) |
| 5. Ecommerce brand | DTC consumer goods | 10-100 | Retention, lifecycle | Abandoned cart, post-purchase flows, LTV segments, review requests | Marketing-first (Klaviyo, HubSpot) |
| 6. Financial advisor | Wealth management | 10-200 | Relationship, compliance | Household management, KYC, review cycles, document vault | Industry-specific (Redtail, Wealthbox, Salesforce FSC) |
| 7. Construction contractor | Commercial construction | 20-100 | Project-based, bid | Bid pipeline, project handoff, change orders, subcontractor portal | PM-integrated (Procore, Buildertrend, HubSpot+PM) |
| 8. Nonprofit development | Fundraising | 5-50 | Donor cultivation | Moves management, grant tracking, event RSVP, recurring gifts | Nonprofit CRM (Bloomerang, Neon, Salesforce NPSP) |
| 9. Wholesale distributor | Industrial supplies | 50-500 | Account management, reorder | Account forecasting, pricing agreements, inventory visibility, portal | ERP-embedded (Prophet 21, Epicor, Infor) |
| 10. Enterprise sales | Cybersecurity, enterprise SW | 200+ | Complex, multi-stakeholder | Territory, quota, MEDDIC, approvals, CPQ, partner portal | Enterprise (Salesforce, Dynamics, HubSpot Ent) |









## Example 1: SaaS Startup (Product-Led Growth)

**Profile:** 15-person B2B SaaS, $2M ARR, free trial → paid conversion, expansion revenue focus.

**Daily CRM workflow:**
- Morning: Review new signups (auto-created from Segment → Attio). Filter by company size, role, product usage (events: "invited teammate," "created project," "hit usage limit").
- PQL identification: Formula field `PQL Score = (MAU × 0.4) + (features_used × 0.3) + (invites_sent × 0.3)`. Top 20% auto-enrolled in "Sales Assist" sequence.
- Sales assist sequence: Day 1 email (personalized usage insight), Day 3 LinkedIn connection, Day 7 call task, Day 14 executive outreach.
- Expansion pipeline: Separate pipeline for existing accounts (Renewal, Upsell, Cross-sell). CS owns renewal; AE owns upsell.
- Weekly: Pipeline review by PQL score band. Forecast = Σ(PQL score × avg deal size × close rate by band).

**CRM fit:** Attio (custom objects for Workspace, Subscription, Usage Event; formula-based PQL scoring), HubSpot (custom objects + workflows + Marketing Hub for nurture), Salesforce (overkill unless >100 reps).

**Key integrations:** Segment/RudderStack (product events → CRM), Stripe (subscription data), Slack (PQL alerts), Gong (call coaching).


## Example 2: Digital Marketing Agency

**Profile:** 25-person full-service agency, $5M revenue, retainer + project mix, 30 active clients.

**Daily CRM workflow:**
- Morning: Partner Portal dashboard, client health scores (engagement + delivery + renewal risk). Flag accounts <70.
- Client onboarding: Deal won → auto-create Project (HubSpot Service Hub) from template (Kickoff → Discovery → Strategy → Execution → Review). Client gets portal access.
- Retainer tracking: Custom object "Retainer" (scope hours, used hours, overage rate, renewal date). Workflow alerts at 80% utilization.
- Delivery collaboration: Tasks, files, comments on Project record. Client sees portal view; team sees internal view.
- Reporting: Monthly automated report per client (traffic, leads, pipeline, delivery status), white-labeled PDF from HubSpot dashboard.
- Renewal pipeline: Separate pipeline (Renewal → Negotiation → Signed). Triggered 90 days before retainer expiry.

**CRM fit:** HubSpot (Marketing + Sales + Service + CMS + Operations = unified client record, Business Units for multi-brand clients, white-label portal), HighLevel (white-label SaaS for agency resellers), ActiveCampaign (automation depth for client journeys).

**Key integrations:** Google Analytics/Search Console (client data → dashboard), Slack (delivery alerts), QuickBooks (invoicing), Zapier (custom workflows).


## Example 3: Industrial Equipment Manufacturer (Dealer Channel)

**Profile:** 150-person manufacturer, $200M revenue, 200 dealers across 3 tiers, complex configured products.

**Daily CRM workflow:**
- Morning: Account Forecasting dashboard (Salesforce Manufacturing Cloud). Dealer commits vs. actual sell-out by product family. Gap alerts for dealers >20% variance.
- Rebate management: Quarterly rebate program (volume tiers: 5%, 8%, 12%). Accruals auto-calculated from sell-out data. Dealers see earned rebates in Partner Portal.
- CPQ quote: Dealer requests quote → rep configures in Revenue Cloud (BOM, options, constraints) → price tiers by dealer level → quote doc with e-sign → Order → ERP (SAP via MuleSoft).
- Sales Agreement: 3-year volume commitment with price protection. Amendments for new product lines. Revenue recognition schedule auto-generated.
- Territory review: Quarterly, plant capacity vs. dealer pipeline by region. Adjust quota, reassign accounts.
- Partner Portal: Dealers log in for forecasts, agreements, rebates, lead registration, MDF claims, marketing assets, cases.

**CRM fit:** Salesforce Manufacturing Cloud (Core/Advanced/Max + Mfg Cloud add-on + Revenue Cloud + Experience Cloud), Dynamics 365 (Sales + Supply Chain + PRM partner solution), Rootstock (on Salesforce).

**Key integrations:** MuleSoft (SAP ERP bidirectional), Tableau (executive dashboards), DocuSign (quote e-sign), Outlook/Gmail (email sync).


## Example 4: Residential Real Estate Team

**Profile:** 12-agent team, 200 transactions/year, referral + sphere + portal leads, high mobile usage.

**Daily CRM workflow:**
- Morning: Mobile app, new leads from Zillow/Realtor.com (auto-import), sphere birthdays/anniversaries (auto-tasks), showing schedule.
- Lead capture: Open house → scan business card → auto-create contact + tag "Open House [Address]" + enroll in "Sphere Nurture" sequence.
- Showing workflow: Contact → "Schedule Showing" button → Calendly link → auto-create Activity (Showing) with address, time, listing link. Post-showing: one-tap "Log Feedback" (stars + notes).
- Transaction coordination: Contract → auto-create Transaction checklist (inspection, appraisal, loan, title, closing). Tasks assigned to TC, agent, client. Milestone alerts.
- Referral tracking: "Referral Source" field on every contact. Dashboard: referrals by source, conversion rate, revenue attribution.
- Pipeline: Buyer pipeline (Searching → Touring → Offer → Contract → Close), Seller pipeline (Prep → Listing → Showings → Offer → Contract → Close).

**CRM fit:** Follow Up Boss (mobile-first, lead auto-import, action plans), LionDesk (video email, smart plans), HubSpot (if team wants marketing + CRM), Pipedrive (visual pipeline, mobile app).

**Key integrations:** MLS (listing sync), Zillow/Realtor.com (lead import), DocuSign (contract e-sign), BombBomb (video email), Google Calendar (showing sync).


## Example 5: DTC Ecommerce Brand

**Profile:** 40-person beauty brand, $30M revenue, Shopify Plus, 60% repeat revenue, heavy email/SMS.

**Daily CRM workflow:**
- Morning: Klaviyo dashboard, revenue last 24h, top flows (Abandoned Cart, Browse Abandon, Post-Purchase, Win-Back), deliverability health.
- Segmentation: RFM (built-in), Predicted CLV, Predicted Gender, Churn Risk. Dynamic segments update real-time.
- Flow management: Abandoned Cart (3 emails + 1 SMS, 60% recovery), Browse Abandon (2 emails, product-specific), Post-Purchase (education → review request → cross-sell), Win-Back (30/60/90 day).
- Campaign calendar: Product drops, sales, holidays. A/B test subject lines, send times. Revenue attribution per campaign.
- Lifecycle reporting: Cohort analysis (month-1, month-3, month-6 repeat rate), LTV by acquisition channel, discount dependency.
- Review automation: Post-delivery → Judge.me/Loox request → 5-star → "Share on Instagram" flow; 3-star → CS ticket.

**CRM fit:** Klaviyo (Shopify-native, revenue attribution, RFM/CLV, SMS+Email unified), HubSpot (Marketing Hub + Sales Hub + Service Hub for unified view), ActiveCampaign (automation depth, predictive sending).

**Key integrations:** Shopify (native, real-time), Judge.me/Loox/Okendo (reviews), Attentive/Postscript (SMS if not Klaviyo), Triple Whale/Northbeam (attribution), ReCharge (subscriptions).


## Example 6: Wealth Management Firm

**Profile:** 50-advisor RIA, $5B AUM, high-touch, compliance-heavy, household-centric.

**Daily CRM workflow:**
- Morning: Compliance dashboard, overdue reviews (Reg BI, Form CRS), missing KYC docs, trade pre-clearance status.
- Household view: Primary client + spouse + dependents + trusts + entities. Unified timeline: meetings, docs, trades, notes, tasks.
- Review cycle: Annual review workflow (60 days out → prep questionnaire → schedule meeting → deliver review doc → e-sign → update IPS). Tasks auto-assigned to advisor + CSA.
- Document vault: Client portal (Redtail/Wealthbox/Salesforce FSC), statements, tax docs, insurance, estate plans. Versioned, access-controlled.
- Compliance: Email archive (Smarsh/Global Relay), trade surveillance, advertising review, Reg BI documentation.
- Referral tracking: COI (Centers of Influence) pipeline, CPA, attorney, insurance agent. Activity goals (lunches, intros, joint seminars).

**CRM fit:** Redtail (RIA-native, compliance workflows, document vault), Wealthbox (modern UI, household, workflow), Salesforce Financial Services Cloud (enterprise, household, compliance, AppExchange).

**Key integrations:** Custodian (Schwab, Fidelity, Pershing, positions, trades), Orion/Addepar (portfolio mgmt, reporting), DocuSign (e-sign), Smarsh (email archive), QuickBooks (billing).


## Example 7: Commercial Construction Contractor

**Profile:** 80-person GC, $100M revenue, bid-heavy, project-based, complex subcontractor coordination.

**Daily CRM workflow:**
- Morning: Bid pipeline (Procore/Buildertrend/HubSpot), Invitations to Bid (ITBs) received, bid due dates, win rate by project type/region.
- Bid process: ITB → create Opportunity → attach plans/specs → assign estimator → takeoff → pricing → proposal → submit. Track bid-to-award ratio.
- Project handoff: Award → auto-create Project (Procore/Buildertrend or HubSpot Project) from bid data. Subcontractor RFIs, submittals, change orders in project.
- Change order workflow: Field → RFI → CO request → pricing → owner approval → contract amendment → schedule impact. All on project record.
- Subcontractor portal: Subs log in for plans, RFIs, submittals, pay apps, compliance docs. Notifications on updates.
- Revenue recognition: Percentage-of-completion (cost-to-cost). WIP reports monthly. Forecast final margin by project.

**CRM fit:** Procore (construction-native, field + office unity), Buildertrend (SMB-focused, client portal, scheduling), HubSpot + PM integration (if CRM-first), Salesforce + Vlocity (enterprise).

**Key integrations:** Sage 300/100 Contractor / Viewpoint / Foundation (ERP, accounting), Procore/Buildertrend (PM), Bluebeam (plans), DocuSign (contracts), Outlook (email).


## Example 8: Nonprofit Development Team

**Profile:** 20-person development shop, $10M annual giving, major gifts + grants + events + recurring.

**Daily CRM workflow:**
- Morning: Moves Management dashboard, prospects by stage (Identification → Qualification → Cultivation → Solicitation → Stewardship). Overdue moves highlighted.
- Major gifts: Portfolio per gift officer (50-75 prospects). Moves: discovery visit, site tour, proposal, ask, stewardship. Contact reports auto-prompt after meetings.
- Grants: Calendar (deadlines, reports), task templates (LOI → full proposal → budget → submission → reporting). Funder profiles (giving history, interests, contacts).
- Events: Gala, golf, cultivation dinners. RSVP tracking, table assignments, pledge capture, post-event follow-up sequence.
- Recurring giving: Monthly sustainer program. Failed payment retry, upgrade asks (annual), credit card updater, thank-you automation.
- Reporting: Board dashboard (pipeline by stage, yield probability, LY comparison). Grant calendar. Donor retention by cohort.

**CRM fit:** Bloomerang (nonprofit-native, retention focus, generosity score), Neon CRM (all-in-one: CRM + fundraising + events + membership), Salesforce NPSP (enterprise, customizable, huge ecosystem), Virtuous (responsive fundraising, signals).

**Key integrations:** QuickBooks/NetSuite (accounting), Classy/DonorPerfect (online giving), Mailchimp/Constant Contact (email), Double the Donation (matching gifts), WealthEngine/DonorSearch (wealth screening).


## Example 9: Wholesale Distributor

**Profile:** 300-person industrial distributor, $500M revenue, 5,000 SKUs, 2,000 accounts, reorder-driven.

**Daily CRM workflow:**
- Morning: Account dashboard (Prophet 21/Epicor/Infor), credit holds, backorders, reorder rate, margin by account.
- Pricing: Customer-specific price matrices (matrix pricing, contract pricing, promotional pricing). Quotes use live ERP pricing. No manual price entry.
- Customer portal: B2B ecommerce (P21/Epicor/Infor portal), account-specific pricing, inventory availability, order history, invoice pay, credit status. 70%+ orders self-serve.
- Reorder automation: EDI (large accounts), portal (mid), email/phone (small). Min/max rules auto-generate POs for VMI accounts.
- Sales rep workflow: Territory accounts, call logs, opportunity for new products/projects, quote for special pricing. Mobile app for field reps.
- Rebate programs: Annual volume rebates (tiered). Accruals tracked in ERP. Portal shows earned/pending.

**CRM fit:** Prophet 21 (distributor ERP + CRM + portal + pricing engine), Epicor Kinetic (discrete mfg + distribution), Infor CloudSuite Distribution (ERP-embedded CRM), SugarCRM (connectors to ERP, customizable).

**Key integrations:** ERP (native, same database), EDI (SPS Commerce, TrueCommerce), Ariba/Coupa (punchout), Avalara (tax), UPS/FedEx (shipping), CRM (if separate).


## Example 10: Enterprise Cybersecurity Sales

**Profile:** 500-rep enterprise sales, $2B revenue, 6-18 month cycles, 7+ stakeholders, MEDDIC, partner channel.

**Daily CRM workflow:**
- Morning: Forecast call, rep commits (Best Case, Commit, Pipeline) by deal. Manager adjusts. Einstein Forecasting shows AI prediction vs. rep commit.
- MEDDIC qualification: Required fields on Opportunity (Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion). Validation rules enforce before stage advance.
- Territory & quota: Hierarchical territories (Geo → Segment → Vertical). Quota by territory/rep/quarter. Quota attainment dashboard.
- CPQ: Complex deals (multi-year, multi-product, ramp, professional services). Quote → Approval (discount >20% → VP) → Order → Billing → Revenue Recognition.
- Partner portal: Deal registration, lead referral, MDF claims, joint business planning, training/certification tracking. Partner tier (Registered, Silver, Gold, Platinum).
- Analytics: Tableau/CRM Analytics, pipeline waterfall, velocity by stage/segment, rep scorecards, forecast accuracy, white-space analysis.

**CRM fit:** Salesforce (Advanced/Max + Revenue Cloud + Experience Cloud + Tableau + Agentforce), Dynamics 365 (Sales + Customer Insights + Power BI + Partner PRM), HubSpot Enterprise (Business Units, custom objects, but no native CPQ/territory).

**Key integrations:** ERP (NetSuite, SAP, Oracle, quote-to-cash), Gong/Chorus (conversation intelligence), LinkedIn Sales Navigator (relationship mapping), DocuSign/Adobe Sign (e-sign), Jira (product feedback), Slack (deal rooms).


## How do you map your situation to a CRM example?

### Self-assessment checklist

| Question | Your answer | Points to example |
|----------|-------------|-------------------|
| Primary revenue model? | Recurring (SaaS, subscription) | 1, 5 |
| | Retainer/project (agency, consulting) | 2, 7 |
| | Product sales (direct) | 3, 4, 9 |
| | Product sales (channel) | 3, 9 |
| | Advisory/relationship (high-touch) | 6, 4 |
| | Fundraising/donor | 8 |
| | Complex enterprise (multi-stakeholder) | 10 |
| Team size? | <20 | 1, 2, 4, 5, 8 |
| | 20-100 | 2, 3, 5, 6, 7 |
| | 100-500 | 3, 6, 7, 9 |
| | 500+ | 10 |
| Key workflow? | Pipeline + forecasting | 1, 3, 10 |
| | Client onboarding + delivery | 2, 7 |
| | Dealer/channel management | 3, 9 |
| | Lifecycle marketing + retention | 5 |
| | Compliance + household | 6 |
| | Moves management + grants | 8 |
| | Reorder + portal | 9 |
| Tech stack? | Modern API-first (Segment, Stripe) | 1, 5 |
| | Microsoft 365/Azure | 3, 10 |
| | Google Workspace | 1, 2, 4 |
| | ERP (SAP, Oracle, Microsoft, Infor, Epicor) | 3, 7, 9 |
| | Industry-specific (MLS, Custodian, VMI) | 4, 6, 9 |

### CRM type by example

| Example | CRM category | Specific platforms |
|---------|-------------|-------------------|
| 1. SaaS startup | Modern flexible | Attio, HubSpot, Salesforce (if scaling) |
| 2. Agency | Agency-first | HubSpot, HighLevel, ActiveCampaign |
| 3. Manufacturer (channel) | Industry cloud | Salesforce Mfg Cloud, Dynamics 365, Rootstock |
| 4. Real estate | Mobile-first vertical | Follow Up Boss, LionDesk, HubSpot |
| 5. Ecommerce | Marketing-first | Klaviyo, HubSpot, ActiveCampaign |
| 6. Wealth management | Industry-specific | Redtail, Wealthbox, Salesforce FSC |
| 7. Construction | PM-integrated | Procore, Buildertrend, HubSpot+PM |
| 8. Nonprofit | Nonprofit CRM | Bloomerang, Neon, Salesforce NPSP |
| 9. Distributor | ERP-embedded | Prophet 21, Epicor, Infor, SugarCRM |
| 10. Enterprise sales | Enterprise platform | Salesforce, Dynamics 365, HubSpot Ent |

Treat these examples as starting points, not templates to copy. Your closest match may still differ in deal size, sales cycle, or compliance duties, so adapt the stages, fields, and automations to your own workflow before you build them. A useful exercise is to pick the nearest example, list which parts you would keep, change, or drop, and ask the reps and service staff who do the work each day to challenge that list. Pilot the adapted version with one team first, measure whether follow-ups and records actually improve, and only then roll it out to everyone else.

## Frequently asked questions

**Can I use one CRM for multiple use cases (e.g., sales + marketing + service)?**

Yes, HubSpot, Salesforce, Dynamics 365, and ActiveCampaign unify multiple functions on one database. The trade-off: depth in each function may be less than best-of-breed tools. For Example 2 (agency), HubSpot covers CRM + marketing + service + portal. For Example 10 (enterprise), Salesforce covers sales + service + partner + CPQ + analytics.

**What if my business spans two examples (e.g., manufacturer with direct + channel sales)?**

Map each motion to its example, then choose a CRM that handles both. Example 3 (manufacturer) + Example 10 (enterprise direct) = Salesforce (Mfg Cloud for channel, Core/Advanced for direct enterprise). Example 5 (ecommerce) + Example 2 (agency managing brand) = HubSpot (Marketing Hub for brand, Sales Hub for agency pipeline).

**Do I need a vertical-specific CRM (real estate, wealth, nonprofit)?**

If compliance, workflow, or data model are industry-specific (Reg BI for wealth, MLS for real estate, Moves Management for nonprofit), yes. Vertical CRMs save months of customization. If your industry needs are light (just terminology, a few custom fields), a horizontal CRM (HubSpot, Pipedrive, Salesforce) with configuration works.

**How do I evaluate CRM fit without a 6-month pilot?**

1. Map your top 5 workflows (from the examples above).
2. Request a sandbox/demo with your data model (custom objects, fields, stages).
3. Run 3-5 real records through each workflow end-to-end.
4. Score: time-to-complete, clicks, manual workarounds, mobile usability.
5. Talk to 2 reference customers in your industry/team size.

**What's the cost difference between examples?**

| Example | Typical CRM annual cost (team) | Implementation |
|---------|-------------------------------|----------------|
| 1. SaaS startup | $5k-30k (Attio/HubSpot) | Weeks, self-serve |
| 2. Agency | $20k-100k (HubSpot/HighLevel) | 1-3 months |
| 3. Manufacturer | $300k-2M (Salesforce/Dynamics) | 6-18 months |
| 4. Real estate | $10k-50k (Follow Up Boss) | Days-weeks |
| 5. Ecommerce | $10k-100k (Klaviyo/HubSpot) | Weeks |
| 6. Wealth mgmt | $50k-300k (Redtail/Salesforce FSC) | 3-6 months |
| 7. Construction | $50k-200k (Procore/Buildertrend) | 2-6 months |
| 8. Nonprofit | $10k-100k (Bloomerang/Salesforce) | 1-3 months |
| 9. Distributor | $200k-1M (ERP-embedded) | 6-18 months |
| 10. Enterprise | $1M-5M+ (Salesforce/Dynamics) | 12-24 months |

## Sources

- https://www.salesforce.com/customer-stories/ — Salesforce customer stories (not opened)
- https://www.hubspot.com/customers — HubSpot customer stories (not opened)
- https://www.pipedrive.com/en/customers — Pipedrive customer stories (not opened)
- https://www.zoho.com/crm/customers.html — Zoho CRM customers (not opened)
- https://www.freshworks.com/crm/customers/ — Freshsales customers (not opened)
- https://www.microsoft.com/en-us/dynamics-365/customers — Dynamics 365 customers (not opened)
- https://www.oracle.com/cx/customers/ — Oracle CX customers (not opened)
- https://www.sap.com/customers.html — SAP customers (not opened)
- /blog/what-is-crm/ — CRM fundamentals (existing)
- /best-tools/crm-software/ — CRM platform comparison (existing)
- /best-tools/crm-for-sales-teams/ — Sales team CRMs (this batch)
- /best-tools/crm-with-project-management/ — CRMs with PM (this batch)
- /reviews/hubspot/#pricing — HubSpot review (internal)
- /reviews/salesforce/#pricing — Salesforce review (internal)
- /reviews/pipedrive/#pricing — Pipedrive review (internal)
- /tools/crm-cost-calculator/ — CRM cost calculator (existing)

## Editorial note

**Publication hold:** The draft labels unsourced scenarios as real-world examples and presents unverified product capabilities, integrations, prices, implementation times, and outcome percentages as facts. It also recommends industry-specific compliance workflows without verification. Do not convert it as-is; label fictional examples clearly and verify every product-specific claim and customer case before use.

TODO-VERIFY items:
- Salesforce customer stories by industry/team size | https://www.salesforce.com/customer-stories/
- HubSpot customer story filters and examples | https://www.hubspot.com/customers
- Pipedrive customer examples | https://www.pipedrive.com/en/customers
- Zoho CRM customer examples | https://www.zoho.com/crm/customers.html
- Freshsales customer examples | https://www.freshworks.com/crm/customers/
- Dynamics 365 manufacturing/retail examples | https://www.microsoft.com/en-us/dynamics-365/customers
- Oracle CX industry examples | https://www.oracle.com/cx/customers/
- SAP customer examples by industry | https://www.sap.com/customers.html

TODO-EXPERIENCE items:
- SaaS PQL-to-close in Attio/HubSpot: rep time vs automation
- Agency onboarding in HubSpot Service Hub: deal-won to portal live
- Salesforce Mfg Cloud: Sales Agreement → ERP order trace
- Follow Up Boss mobile: showing day feedback logging
- Klaviyo Browse Abandonment flow: incremental revenue measurement
- Redtail/Wealthbox annual review cycle: admin time per household
- Procore bid-to-award-to-handoff: data re-entry points
- Bloomerang moves management: touches to ask
- Prophet 21 portal: login to confirmed order clicks
- Salesforce MEDDIC validation: stage-advance friction vs quality

Overlap risks:
- /blog/what-is-crm — fundamentals; link for definitions
- /best-tools/crm-software — platform comparison; link for feature tables
- /best-tools/crm-for-sales-teams — sales team CRMs; link for pipeline/calling depth
- /best-tools/crm-with-project-management — PM-integrated CRMs; link for Examples 2, 7
- Individual review pages — link for platform depth

Open questions:
- Should Example 1 (SaaS) distinguish PLG vs. sales-led more sharply?
- Should Example 3 (manufacturer) split discrete vs. process manufacturing?
- Should Example 6 (wealth) separate RIA vs. broker-dealer vs. insurance?
- Should Example 9 (distributor) cover VMI/consignment specifics?
- Should we add Example 11: Marketplace/platform (two-sided CRM)?

Moved TODO items from body:

- TODO-VERIFY: https://www.salesforce.com/customer-stories/` — confirm Salesforce customer story categories and manufacturing/financial services examples.
- TODO-VERIFY: https://www.hubspot.com/customers` — confirm HubSpot customer story filters by industry/team size.
- TODO-VERIFY: https://www.pipedrive.com/en/customers` — confirm Pipedrive customer story examples.
- TODO-VERIFY: https://www.zoho.com/crm/customers.html` — confirm Zoho CRM customer examples.
- TODO-VERIFY: https://www.freshworks.com/crm/customers/` — confirm Freshsales customer examples.
- TODO-VERIFY: https://www.microsoft.com/en-us/dynamics-365/customers` — confirm Dynamics 365 manufacturing/retail examples.
- TODO-VERIFY: https://www.oracle.com/cx/customers/` — confirm Oracle CX industry examples.
- TODO-VERIFY: https://www.sap.com/customers.html` — confirm SAP customer examples by industry.
- **`TODO-EXPERIENCE: Walk through a real PQL-to-close journey in Attio/HubSpot — where does the rep spend time vs. automation?
- **`TODO-EXPERIENCE: Set up a mock client onboarding in HubSpot Service Hub — measure time from deal-won to client portal live.
- **`TODO-EXPERIENCE: Configure a Sales Agreement with volume tiers and price protection in Salesforce Mfg Cloud — trace from quote to ERP order.
- **`TODO-EXPERIENCE: Run a showing day with Follow Up Boss mobile — measure taps to log feedback vs. paper notes.
- **`TODO-EXPERIENCE: Build a Browse Abandonment flow in Klaviyo with dynamic product blocks — measure incremental revenue vs. control.
- **`TODO-EXPERIENCE: Complete an annual review cycle in Redtail/Wealthbox — measure admin time per household.
- **`TODO-EXPERIENCE: Trace a bid-to-award-to-handoff in Procore — where does data re-entry happen?
- **`TODO-EXPERIENCE: Run a major gift moves management cycle in Bloomerang — measure touches to ask.
- **`TODO-EXPERIENCE: Place a B2B order on Prophet 21 customer portal — measure clicks from login to confirmed order.
- **`TODO-EXPERIENCE: Configure MEDDIC validation rules in Salesforce — measure stage-advance friction vs. qualification quality.
