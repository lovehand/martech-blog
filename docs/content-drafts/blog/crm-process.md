---
planned_url: https://www.martech.blog/blog/crm-process/
primary_keyword: crm process
secondary_keywords: customer relationship management process, crm system process, customer information management, what is a crm list, crm relation client, crm business process, the customer relationship management process consists of steps, customer relationship management cycle
title: The CRM Process: 7 Stages from Lead Capture to Renewal
meta_description: Learn the CRM process in 7 stages, from lead capture to renewal. See key workflows, stage metrics, automation, and setup steps for your team.
h1: CRM Process 2026: The Customer Relationship Management Cycle from Lead to Renewal
internal_links:
  - /blog/what-is-crm/ — "Read CRM fundamentals"
  - /best-tools/crm-software/ — "Compare CRM platforms"
  - /best-tools/crm-for-sales-teams/ — "See CRMs for sales process execution"
  - /blog/crm-workflow-automation/ — "Read CRM workflow automation guide"
  - /tools/crm-cost-calculator/ — "Model your CRM costs"
overlap_risks: /blog/what-is-crm covers CRM basics. /blog/crm-workflow-automation covers automation technicalities. This page focuses on the end-to-end business process (stages, handoffs, metrics, ownership) — what the CRM process *is*, not how to automate it. Link to the others for definitions and automation depth.
sources_checked:
  - https://www.salesforce.com/sales/pipeline/stages/ — Salesforce sales pipeline stages (accessed 2026-12-13)
  - https://knowledge.hubspot.com/records/understand-objects — HubSpot CRM objects (accessed 2026-12-13)
  - https://www.salesforce.com/crm/what-is-crm/ — Salesforce CRM process (not opened)
  - https://www.hubspot.com/products/crm — HubSpot CRM process (accessed 2026-12-10)
  - https://www.pipedrive.com/en/features — Pipedrive features (accessed 2026-12-10)
  - https://www.zendesk.com/sell/ — Zendesk Sell process (not opened)
  - https://www.zoho.com/crm/ — Zoho CRM process (not opened)
  - https://www.freshworks.com/crm/ — Freshsales process (not opened)
  - https://www.microsoft.com/en-us/dynamics-365/sales — Dynamics 365 Sales process (not opened)
---

# The CRM Process: 7 Stages from Lead Capture to Renewal

## What is the bottom line?

The CRM process is how a team manages customer relationships, from the first interaction through the work that follows a sale. One way to map it is in seven stages: **1. Capture**, **2. Qualify**, **3. Engage**, **4. Close**, **5. Onboard**, **6. Retain**, and **7. Renew or expand**. Define an owner and a useful next step for each stage, then configure the CRM to support the process. Your stages may differ.

## What are the 7 stages of the CRM process?

These stages, owners, fields, metrics, and timings are an illustrative starting point, not universal requirements. [Salesforce's sales pipeline guide](https://www.salesforce.com/sales/pipeline/stages/) describes a different set of sales stages and includes post-purchase follow-up. CRM features and automation depend on the product, plan, and configuration.

```
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ 1. CAPTURE │──►│ 2. QUALIFY │──►│ 3. ENGAGE │──►│ 4. CLOSE │──►│ 5. ONBOARD │──►│ 6. RETAIN │──►│ 7. RENEW/ │
│ │ │ │ │ │ │ │ │ │ │ │ │ EXPAND │
│ Lead enters │ │ Fit + intent│ │ Discover, │ │ Negotiate, │ │ Implement, │ │ Support, │ │ Contract, │
│ CRM via any │ │ Score ≥ │ │ demo, │ │ sign, │ │ adopt, │ │ health, │ │ upsell, │
│ channel │ │ threshold │ │ propose │ │ record │ │ value │ │ expand │ │ refer │
└─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
 │ │ │ │ │ │ │
 Marketing SDR/BDR AE/SE AE/Legal CS/PS CS/AM AM/Exec
 owns own own own own own own
```

### Stage 1: Capture (Lead enters the CRM)

| Element | Detail |
|---------|--------|
| **Trigger** | Form fill, chat, inbound call, event badge scan, list import, referral, outbound reply |
| **Owner** | Marketing (inbound), SDR (outbound), Operations (imports) |
| **CRM actions** | Create Lead/Contact, stamp Source/Medium/Campaign, assign Owner (territory/round-robin), start SLA timer |
| **Required fields** | Email, First Name, Last Name, Source, Campaign, Owner |
| **Exit criteria** | Lead record exists with complete required fields, Owner assigned, SLA timer started |
| **Leading metric** | Lead volume by source, lead-to-MQL rate, and response time against the team's agreed target |
| **Automation** | Auto-create from form/chat, enrichment (Clearbit/ZoomInfo), round-robin assignment, Slack alert |


### Stage 2: Qualify (Fit + Intent = MQL/SQL)

| Element | Detail |
|---------|--------|
| **Trigger** | Lead captured, nurture engagement threshold, hand-raise (demo request, pricing view) |
| **Owner** | SDR/BDR (outbound), Marketing (inbound scoring) |
| **CRM actions** | Update Lead Status (New → Working → Qualified/Disqualified), run scoring, log qualification activities (calls, emails, research) |
| **Qualification framework** | **BANT** (Budget, Authority, Need, Timeline), **MEDDIC** (Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion), **CHAMP** (Challenges, Authority, Money, Prioritization), **FAINT** (Funds, Authority, Interest, Need, Timing) |
| **Required fields** | Qualification Status, Score, Framework fields (BANT/MEDDIC), Disqualification Reason (if lost) |
| **Exit criteria** | Meet the team's agreed qualification criteria and transfer to sales, continue nurturing, or record a reason for disqualification |
| **Leading metric** | MQL volume, MQL-to-SQL conversion, SQL-to-Opportunity conversion, Disqualification reasons (top 5) |
| **Automation** | Score-based review alert, a prompt to record disqualification reasons, or sequence enrollment when appropriate |


### Stage 3: Engage (Discover, Demo, Propose)

| Element | Detail |
|---------|--------|
| **Trigger** | Lead converted to Opportunity (Deal created) |
| **Owner** | Account Executive (AE), Sales Engineer (SE) |
| **CRM actions** | Create Opportunity (Deal), set Stage (Discovery → Demo → Proposal → Negotiation), define Close Date, Amount, Probability, link Contacts (Decision Maker, Champion, Influencer), attach Products |
| **Sales methodology** | **SPIN** (Situation, Problem, Implication, Need-payoff), **Challenger** (Teach, Tailor, Take Control), **Sandler** (Pain, Budget, Decision), **Value Selling** (Business Case, ROI, Differentiation) |
| **Required fields** | Stage, Close Date, Amount, Probability, Next Step, Decision Maker Contact, Competitor, MEDDIC fields |
| **Exit criteria** | Proposal sent, Decision Maker engaged, Mutual Action Plan agreed, Commit stage reached |
| **Leading metric** | Stage conversion rates (Discovery→Demo, Demo→Proposal, Proposal→Negotiation), average days per stage, relevant contacts recorded, and next-step completeness |
| **Automation** | Stage-based task creation (Discovery prep, Demo follow-up, Proposal review), Rotting deal alert (no activity 7d), Next Step required to advance stage |


### Stage 4: Close (Negotiate, Sign, Record)

| Element | Detail |
|---------|--------|
| **Trigger** | Proposal delivered, verbal commitment, procurement engaged |
| **Owner** | AE, Sales Manager (approval), Legal/Finance (contract) |
| **CRM actions** | Update Stage (Negotiation → Commit → Closed Won), update Amount (final), attach Quote/Contract, log approval workflow (discount >X% → Manager/VP), record Close Date, Competitor (won against) |
| **Approval workflow** | Define discount approval thresholds with your finance and sales teams; involve legal or finance when the contract requires their review |
| **Required fields** | Final Amount, Close Date, Contract Attachment, Approval History, Competitor, Lost Reason (if Closed Lost) |
| **Exit criteria** | Signed contract uploaded, Payment terms agreed, Revenue recognition schedule set, Deal = Closed Won |
| **Leading metric** | Win rate, Average discount, Cycle time (SQL→Close), Approval turnaround, Contract-to-cash days |
| **Automation** | Approval workflow (discount thresholds), Quote→Contract generation (DocuSign/PandaDoc/HubSpot Quotes), Closed Won → Onboarding project creation |


### Stage 5: Onboard (Implement, Adopt, Value)

| Element | Detail |
|---------|--------|
| **Trigger** | Deal Closed Won |
| **Owner** | Customer Success (CS), Professional Services (PS), Onboarding Specialist |
| **CRM actions** | Create Onboarding Project (from template), assign CSM, set Milestones (Kickoff → Configuration → Training → Go-Live → Value Review), link to Account/Contract, set Health Score baseline |
| **Onboarding phases** | **Kickoff** (align goals, stakeholders, timeline), **Configure** (integrations, data migration, settings), **Train** (admin + end-user, live + recorded), **Go-Live** (cutover, support), **Value Review** (30/60/90 day outcomes) |
| **Required fields** | Project Owner, Phase, Milestone Dates, Health Score (Green/Yellow/Red), Adoption Metrics (logins, feature usage, key actions) |
| **Exit criteria** | Go-Live achieved, Admin trained, Key value metric hit (e.g., "First deal closed in CRM"), Health Score ≥ Green |
| **Leading metric** | Time-to-Value (days to first value), Onboarding completion rate, Health Score distribution, Adoption curve (weekly active users) |
| **Automation** | Deal Won → Project creation (template), Milestone due date calculation, Health Score recalculation (daily), Stalled milestone alert (CSM + Manager) |


### Stage 6: Retain (Support, Health, Expand)

| Element | Detail |
|---------|--------|
| **Trigger** | Onboarding complete (ongoing) |
| **Owner** | CSM (Customer Success Manager), AM (Account Manager), Support |
| **CRM actions** | Monitor Health Score (usage, support tickets, NPS, billing, engagement), log Quarterly Business Reviews (QBR), track Expansion Opportunities (upsell, cross-sell, seat expansion), manage Renewal pipeline (separate from New Business) |
| **Health Score components** | **Usage** (login frequency, feature adoption, key actions), **Support** (ticket volume, severity, CSAT, time-to-resolve), **Financial** (payment history, overdue, contract utilization), **Relationship** (stakeholder engagement, champion presence, executive sponsor), **Strategic** (roadmap alignment, reference willingness, community participation) |
| **Required fields** | Health Score, Renewal Date, Contract Value, Expansion Opportunity (linked), QBR Date, Champion Contact |
| **Exit criteria** | Ongoing, no exit; Renewal Opportunity created 90-180 days pre-renewal |
| **Leading metric** | Net Revenue Retention (NRR), Gross Revenue Retention (GRR), Health Score distribution, Expansion pipeline, QBR completion rate, Champion coverage |
| **Automation** | Health Score daily recalc, Renewal Opportunity auto-create (90 days out), QBR task sequence, Usage drop alert (CSM + AM), NPS survey trigger (post-support, quarterly) |


### Stage 7: Renew/Expand (Contract, Upsell, Refer)

| Element | Detail |
|---------|--------|
| **Trigger** | Renewal Opportunity stage (Forecast → Negotiation → Commit → Closed Won), Expansion identified |
| **Owner** | AM (Renewal), AE (Expansion), CSM (Advocate) |
| **CRM actions** | Renewal Opportunity (auto-created), update Amount (uplift/downgrade), attach Renewal Quote, approval workflow, Expansion Opportunity (separate, linked), Referral tracking (Source = Customer Referral) |
| **Renewal workflow** | 180d: Health check → 120d: Renewal Opp created → 90d: Proposal sent → 60d: Negotiation → 30d: Commit → 0d: Signed → Closed Won |
| **Expansion types** | **Upsell** (higher tier), **Cross-sell** (new product), **Seat expansion** (more users), **Usage expansion** (higher limits), **Professional services** (implementation, training) |
| **Required fields** | Renewal Amount, Uplift %, Renewal Terms, Expansion Type, Referral Source, Champion Confirmation |
| **Exit criteria** | Renewal Signed (Closed Won) OR Churned (Closed Lost with reason), Expansion Closed Won |
| **Leading metric** | Renewal Rate (Logo), Net Revenue Retention (NRR), Expansion Revenue %, Referral Revenue %, Churn Reasons (top 5) |
| **Automation** | Renewal Opp auto-create, Uplift calculation (usage-based pricing), Referral attribution, Churn reason required field, Win-back sequence (if lost) |


## How does the CRM process vary by sales motion?

### Inbound-led (Marketing generates, Sales closes)

| Stage | Owner | Key difference |
|-------|-------|----------------|
| Capture | Marketing (forms, chat, events) | High volume, lower intent |
| Qualify | SDR (inbound) | Agree on a response target appropriate to the team's capacity and buyer expectations |
| Engage | AE | Discovery-heavy, demo-first |
| Close | AE + Manager | Standard approval |
| Onboard | CS | Standard template |
| Retain | CSM | Health score driven |
| Renew | AM | Follow the contract's renewal terms and review the customer's needs |

### Outbound-led (SDR hunts, AE closes)

| Stage | Owner | Key difference |
|-------|-------|----------------|
| Capture | SDR (prospecting, lists) | Research and contact prospective accounts; intent varies |
| Qualify | SDR (cold call/email) | MEDDIC/CHAMP rigorous |
| Engage | AE + SE | Multi-threaded, technical |
| Close | AE + Legal/Finance | Complex contracts, procurement |
| Onboard | PS + CS | Custom implementation |
| Retain | CSM + AM | Strategic account planning |
| Renew | AM + AE | Co-owned expansion |

### Product-led (Self-serve → Sales assist)

| Stage | Owner | Key difference |
|-------|-------|----------------|
| Capture | Product (signup, trial) | Automated, high volume |
| Qualify | System (PQL score) | Behavioral, not demographic |
| Engage | AE (sales assist) | Contextual, usage-informed |
| Close | AE + Self-serve | Hybrid (assisted + self-serve) |
| Onboard | Product + CS | In-app, automated |
| Retain | CS + Product | Usage-driven health |
| Renew | Automated + AM | Self-serve renewal, AM for expansion |

### Channel/Partner (Partner sells, You enable)

| Stage | Owner | Key difference |
|-------|-------|----------------|
| Capture | Partner (deal reg) | Partner portal, deal registration |
| Qualify | Partner Manager | Partner tier, enablement level |
| Engage | Partner + Your SE | Joint calls, your expertise |
| Close | Partner + Your Legal | Partner agreement, your MSA |
| Onboard | Partner + Your PS | Partner delivers, you enable |
| Retain | Partner Manager | Partner health, MDF, certification |
| Renew | Partner Manager | Partner renewal, tier review |

## What metrics matter at each CRM process stage?

| Stage | Lagging (outcome) | Leading (predictive) | Operational (daily) |
|-------|-------------------|----------------------|---------------------|
| **1. Capture** | Lead volume | Source mix quality | SLA response time |
| **2. Qualify** | MQL→SQL rate | Score distribution | Activities per lead |
| **3. Engage** | Stage conversion | Days in stage, Multi-threading | Next Step completeness |
| **4. Close** | Win rate, Cycle time | Commit accuracy, Discount % | Approval turnaround |
| **5. Onboard** | Time-to-Value | Milestone adherence | Health Score trend |
| **6. Retain** | NRR, GRR | Health Score, Expansion pipe | QBR completion, Usage |
| **7. Renew** | Renewal rate, NRR | Renewal pipeline, Uplift % | Churn risk alerts |

## How do you build your CRM process step by step?

The following activities and durations are illustrative, not required timelines. Adjust the sample size and schedule to your team's process and capacity.

### Step 1: Map current state (example: 2 weeks)

1. Interview 3 reps per role (SDR, AE, CSM, AM, Manager).
2. Shadow 5 deals end-to-end (record actual steps, tools, handoffs, time).
3. Document: stages, owners, fields, automations, reports, pain points.
4. Identify gaps: "We don't track X," "Y is manual," "Z breaks at handoff."

### Step 2: Design target process (example: 2 weeks)

1. Define 5-7 stages (match sales motion).
2. Set entry/exit criteria per stage (binary, enforceable).
3. Define required fields per stage (progressive disclosure).
4. Map handoffs (Sales→CS, Marketing→Sales, Support→Sales).
4. Write "Definition of Done" for each stage.

### Step 3: Configure in CRM (example: 4-8 weeks)

1. Create/Update pipeline stages.
2. Add required fields (stage-gated via validation rules).
3. Build automation: stage-entry tasks, rotting alerts, handoff triggers.
4. Configure reports: stage conversion, velocity, forecast, health.
5. Set up dashboards per role (Rep, Manager, Executive, CSM, AM).

### Step 4: Pilot and iterate (example: 4 weeks)

1. Select 5-10 reps (mix of top/middle/new).
2. Run 2 sprints (2 weeks each): feedback → config → retrain.
3. Measure: adoption (stage updates/day), data quality (required field %), velocity.
4. Refine: remove friction, add missing fields, fix automation.

### Step 5: Roll out and govern (ongoing)

1. Train all users (role-based, hands-on, recorded).
2. Assign Process Owner (RevOps or Sales Ops).
3. Monthly Process Review: metrics, exceptions, proposed changes.
4. Quarterly Process Audit: stage definitions still match reality?
5. Annual Process Redesign: new motion, new product, new market.

## What are common CRM process anti-patterns and how do you fix them?

| Anti-pattern | Symptom | Root cause | Fix |
|--------------|---------|------------|-----|
| **Stage bloat** | Reps skip stages or find them hard to distinguish | "Add a stage" for every nuance | Combine stages that do not represent distinct decisions; use fields for useful detail |
| **Zombie deals** | Deals stuck 90+ days, never close | No rotting alert, no exit criteria | Auto-rotting (14d no activity → alert), Required "Next Step" to advance |
| **Handoff black hole** | Sales closes; CS never starts onboarding | No automation, no shared view | Deal Won → Project auto-create, CSM assigned, Slack alert |
| **Qualification theater** | MEDDIC fields filled at Commit, not Discovery | Fields not required until late | Required at Discovery entry; validation rules |
| **Forecast fiction** | Rep commits $1M; closes $200k | No collaborative forecast, no categories | Collaborative forecast (Pipeline/Best Case/Commit), category definitions |
| **Renewal surprise** | Churn at 30 days; no warning | No health score, no renewal pipeline | Health Score daily, Renewal Opp 180d out, QBR cadence |

Design stages around handoffs and decisions, not internal departments. Each stage should answer one clear question, such as whether the account fits, whether budget and authority are understood, or whether implementation can start on agreed terms. If two stages ask the same question, merge them and use fields for the nuance. Keep the entry and exit criteria for every stage visible in the CRM help text, so a new rep can tell what evidence is needed before advancing a deal rather than learning the rules from a manager after the fact.

Require only the fields that change a decision at that stage. Qualification questions belong in discovery because they affect whether you pursue the deal at all. Commercial terms belong near proposal because they affect approval and pricing. Renewal risk belongs with the account owner well before contract end because late warnings leave no time to act. When a required field never changes a forecast category, an approval, or a handoff, remove the requirement and keep the field optional for notes. Reps maintain data they believe will be used, and they work around fields that feel like reporting decoration.

Review conversion between stages weekly with the owners of each handoff. Look at how many records enter a stage, how many leave by advancing, closing, or disqualifying, and how long they sit untouched. A stage that collects records but rarely advances them usually signals unclear criteria, missing owner, or a downstream team that does not trust what it receives. Fix the handoff agreement, response time, or required evidence before adding automation, because automating a disputed handoff simply produces faster disagreements.

Connect the final stage back to the first. Renewal and expansion outcomes should update lifecycle status, trigger account reviews, and feed campaign and product feedback into the next cycle of targeting. Closed-lost reasons, onboarding blockers, and support themes collected after the sale are the raw material for better qualification at the start. Closing that loop can help teams investigate recurring qualification and retention problems. It does not by itself establish that lead quality or retention improved.

Start small when you rebuild the process. Map your current stages from real closed deals, including the messy paths reps actually take, then agree the smallest set of stages and required fields that would have improved those decisions. Pilot the new stages with one team, compare stage conversion and forecast accuracy with the previous quarter, and interview reps about where the CRM helped or slowed them down. Expand only after the pilot stage definitions are stable, because changing stage meanings mid-quarter makes every trend report unreliable and undermines new joiners trying to learn from historical data.

Govern stage changes like pricing changes. Record who approved each change, which reports it affects, and the date it takes effect, then tell managers which historical comparisons will break. A single owner for process definitions, usually in RevOps or CRM management, prevents every department from adding its own stage until the pipeline becomes a museum of past reorganisations. Quarterly reviews should retire stages and fields that no longer drive decisions, keeping the process short enough that a new hire can learn it in their first month and apply it without asking for exceptions.

Document one worked example per stage using a recent real deal with names removed. Show the fields that were completed, the evidence that justified moving forward, and the handoff note the next owner received. Examples teach judgement faster than definitions alone, especially for qualification and renewal stages where timing matters as much as completeness. Revisit those examples whenever a stage definition changes, so training material and the live process never drift into two different versions of the truth for the team.

## Frequently asked questions

**How many pipeline stages should I have?**

There is no universal number. Use enough stages to distinguish meaningful decisions and handoffs without making updates burdensome. For example, a team could use **Discovery → Demo → Proposal → Negotiation → Closed Won**, with a separate closed-lost outcome. Adapt the stages to the actual sales motion.

**Should "Closed Lost" be a stage or a field?**

That depends on the CRM and your reporting design. A closed-lost stage or status can make lost opportunities visible; a separate reason field can explain why they were lost. Check the platform's reporting and validation options before deciding.

**What's the difference between "Lead" and "Contact"?**

Definitions vary by platform and team. A lead often represents a potential customer whose fit is being assessed; a contact is a person recorded in the system and is not necessarily qualified. For example, [HubSpot's object documentation](https://knowledge.hubspot.com/records/understand-objects) describes contacts and leads as different objects. Check how your CRM represents these records before defining a handoff.

**How do I handle "multi-threading" (multiple contacts on one deal)?**

Link the relevant contacts to the opportunity and record their roles where useful. A team might review whether a decision maker is known before sending a proposal. Contact count alone does not establish a higher win rate; investigate your own data before drawing that conclusion.

**Can the CRM process work without a CRM?**

The process exists regardless of the software. A CRM can support shared records, reporting, and automation, depending on its features and configuration. A small team can also use a spreadsheet; start with the process and choose tools that fit it.

**How often should we change the process?**

Review the process regularly and change it when there is a clear reason. Record what changed, who approved it, and how the change affects reports; a mid-quarter change can make historical comparisons harder.

## Sources

- https://www.salesforce.com/sales/pipeline/stages/ — Sales pipeline stages (accessed 2026-12-13)
- https://knowledge.hubspot.com/records/understand-objects — HubSpot CRM objects (accessed 2026-12-13)
- https://www.salesforce.com/crm/what-is-crm/ — Salesforce CRM process (not opened)
- https://www.hubspot.com/products/crm — HubSpot CRM process (accessed 2026-12-10)
- https://www.pipedrive.com/en/features — Pipedrive features (accessed 2026-12-10)
- https://www.zendesk.com/sell/ — Zendesk Sell process (not opened)
- https://www.zoho.com/crm/ — Zoho CRM process (not opened)
- https://www.freshworks.com/crm/ — Freshsales process (not opened)
- https://www.microsoft.com/en-us/dynamics-365/sales — Dynamics 365 Sales process (not opened)
- /blog/what-is-crm/ — CRM fundamentals (existing)
- /best-tools/crm-software/ — CRM platforms (existing)
- /best-tools/crm-for-sales-teams/ — Sales team CRMs (this batch)
- /blog/crm-workflow-automation/ — CRM workflow automation (this batch)
- /tools/crm-cost-calculator/ — CRM cost calculator (existing)

## Editorial note

TODO-VERIFY items:
- Salesforce CRM process documentation and stage best practices | https://www.salesforce.com/crm/what-is-crm/
- Zendesk Sell sales process features | https://www.zendesk.com/sell/
- Zoho CRM process automation (Blueprint, CommandCenter) | https://www.zoho.com/crm/
- Freshsales (Freddy AI) process guidance features | https://www.freshworks.com/crm/
- Dynamics 365 Sales process (Sales Accelerator, Sequences) | https://www.microsoft.com/en-us/dynamics-365/sales

TODO-EXPERIENCE items:
- MEDDIC required fields implementation comparison (Salesforce vs HubSpot vs Pipedrive)
- Mutual Action Plan template build and velocity impact
- Discount approval workflow configuration and latency
- Onboarding project template: Service Hub vs Experience Cloud vs PM tool
- Health Score implementation: HubSpot vs Salesforce vs Gainsight prediction accuracy
- Renewal pipeline configuration and forecast accuracy

Overlap risks:
- /blog/what-is-crm — fundamentals; link for definitions
- /best-tools/crm-software — platform comparison; link for pipeline features
- /best-tools/crm-for-sales-teams — sales execution CRMs; link for pipeline/calling
- /blog/crm-workflow-automation — automation technicalities; link for "how to automate"
- Individual review pages — link for platform process features

Open questions:
- Should "Sales methodology" (MEDDIC, SPIN, Challenger, Sandler) be a separate comparison page?
- Should "Customer Success process" (onboarding, QBR, health score, renewal) be a separate page?
- How to handle "RevOps process" (territory, quota, capacity, compensation) — separate or integrated?

Moved TODO items from body:

- **`TODO-EXPERIENCE: Measure lead-to-assignment latency across 5 CRM platforms (HubSpot, Salesforce, Pipedrive, Dynamics, Close).
- **`TODO-EXPERIENCE: Implement MEDDIC required fields in Salesforce vs HubSpot vs Pipedrive — measure rep compliance at 30/60/90 days.
- **`TODO-EXPERIENCE: Build a Mutual Action Plan template in HubSpot vs Salesforce vs Pipedrive — measure deal velocity impact.
- **`TODO-EXPERIENCE: Configure discount approval workflow in Salesforce vs HubSpot vs Pipedrive — measure approval latency.
- **`TODO-EXPERIENCE: Build onboarding project template in HubSpot Service Hub vs Salesforce Experience Cloud vs dedicated PM tool — measure CSM ramp time.
- **`TODO-EXPERIENCE: Implement Health Score in HubSpot vs Salesforce vs Gainsight — measure prediction accuracy for churn/expansion.
- **`TODO-EXPERIENCE: Configure renewal pipeline in HubSpot vs Salesforce vs Pipedrive — measure forecast accuracy vs actual.
