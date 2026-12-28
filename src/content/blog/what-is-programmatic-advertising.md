---
planned_url: https://martech.blog/blog/what-is-programmatic-advertising/
primary_keyword: what is programmatic advertising
secondary_keywords: programmatic advertising, real-time bidding, programmatic guaranteed, ad exchanges, DSP, SSP
title: "What Is Programmatic Advertising? A Buyer's Guide to Ads"
meta_description: "Learn how programmatic advertising transactions work, compare buying methods, and plan controls for inventory, privacy, and measurement."
h1: "What Is Programmatic Advertising? A Buyer's Guide"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/what-is-a-demand-side-platform/ — "Read the demand-side platform guide"
  - /blog/what-is-a-supply-side-platform/ — "Read the supply-side platform guide"
  - /blog/incrementality-testing-in-marketing/ — "Read the incrementality testing guide"
  - /blog/marketing-attribution-models/ — "Read the marketing attribution guide"
overlap_risks: "Review this transaction overview against the published demand-side and supply-side platform explainers before publication."
sources_checked:
  - "https://iabtechlab.com/standards/openrtb/ — IAB Tech Lab OpenRTB standard"
  - "https://support.google.com/admanager/answer/1143651?hl=en — Google Ad Manager ad selection guidance"
---

# What Is Programmatic Advertising? A Buyer's Guide

**Programmatic advertising uses software to buy or sell digital ad inventory under predefined rules, with some transactions using real-time auctions for individual opportunities and others using negotiated deals whose execution is automated under the terms and controls of the participating platforms.** Buyers still choose inventory, audiences, budgets, safeguards, and measurement.

I start with the audience and the business decision, not a promise of broad reach. Before you set a bid, decide which placements are acceptable, how the campaign should be measured, and who can pause it if delivery violates the plan.

## How does a programmatic transaction work?

In a typical auction, a publisher makes an ad opportunity available through selling technology. A buyer's platform evaluates information in the request against campaign rules and may submit a bid. The relevant auction or deal rules determine the outcome; an eligible winning creative can then be delivered.

<figure class="article-figure article-figure--detail" tabindex="0">
<img src="/assets/images/editorial/programmatic-ad-auction.svg" alt="A publisher offers an ad opportunity through an SSP or exchange; a DSP evaluates the request and bids, after which an eligible creative may be delivered." width="1200" height="560" loading="lazy" decoding="async">
<figcaption>This example shows an auction path; negotiated deals and platform rules can use different arrangements. On narrow screens, scroll horizontally to see the full diagram.</figcaption>
</figure>

The details vary by publisher, format, exchange, and contract. A winning bid is not the only condition that matters: eligibility, publisher rules, deal terms, and other constraints can affect delivery. Do not assume every impression follows an identical path or that all transactions are open auctions.

[IAB Tech Lab's OpenRTB standard](https://iabtechlab.com/standards/openrtb/) describes a protocol for communicating real-time bidding information. It is a technical standard, not a guarantee that every participant sends every field or reports every fee.

## What do DSPs, SSPs, and ad exchanges do?

A demand-side platform (DSP) helps buyers manage campaign rules, bids, budgets, and access to inventory. A supply-side platform (SSP) helps publishers offer inventory to buyers. An exchange or marketplace connects demand and supply according to its arrangements and rules.

An ad server handles ad delivery and related decisions in its environment. A measurement provider may supply separate verification or reporting. These functions can overlap in a vendor's product, so ask which system performs each role in your proposed workflow.

The [DSP guide](/blog/what-is-a-demand-side-platform/) focuses on the buyer's tool; the [SSP guide](/blog/what-is-a-supply-side-platform/) explains the publisher side. Neither one alone provides a complete view of a campaign's supply path.

## Which buying methods can you compare?

Programmatic buying can include auctions and negotiated arrangements. Names and contractual details vary by platform, so confirm priority, pricing, commitments, and eligibility with the seller and buyer platform.

| Method | General approach | Question for the buyer |
|---|---|---|
| Open auction | Eligible buyers compete for available opportunities | Which sites, fees, and controls are visible? |
| Private marketplace | Selected buyers access a restricted auction or deal | Which publishers and inventory are included? |
| Preferred deal | Buyer and seller negotiate terms for eligible inventory | What happens when the buyer does not purchase? |
| Programmatic guaranteed | Buyer and seller agree on a guaranteed arrangement | What volume, dates, and remedies are in the contract? |

Do not treat “private” as a quality certification. Review the actual inventory, reporting, and terms. A negotiated deal can also involve human negotiation even though software executes parts of the transaction.

## How should you define targeting and inventory?

Start with the intended buyer or account and the action the campaign is meant to influence. Translate that into available audience, geographic, contextual, and placement controls. Record where each audience signal comes from and the restrictions on its use.

Decide whether an allowlist, exclusion list, publisher deal, or another control fits the risk. Confirm how the platform applies that control across formats and resellers. Review placement reports where available and investigate inventory that does not match the plan.

I would compare the apparent account audience with the actual buying conditions. If a target segment depends on a shared or weak identifier, an impression labeled as a target account is not proof that the intended decision-maker saw it. You should review the data source and the limits of identification before making that claim.

## What should you check about privacy and consent?

The right to use an identifier or audience depends on the data, purpose, jurisdiction, applicable law, and contractual terms. A platform's ability to accept a segment does not establish that the segment was collected or can be used lawfully.

Document the source and permitted purpose for each audience. Confirm how opt-outs, deletions, and changes reach downstream platforms. Coordinate with privacy counsel where needed, and avoid sending sensitive or unnecessary attributes merely because a field is available.

Consent signals and targeting options differ across environments. Before launch, test the actual settings and data flows for the regions and channels in scope. Review the behavior again when vendors or campaign purposes change.

## How do auctions and costs affect the budget?

An auction may use rules that vary by marketplace and deal. [Google Ad Manager's ad selection guidance](https://support.google.com/admanager/answer/1143651?hl=en) describes selection in its own system; it should not be treated as a specification for every exchange.

Ask for a clear breakdown of media spend, platform charges, data costs, verification, and other applicable fees. Determine what each report counts and whether taxes, credits, or agency charges are included. A low reported media price does not by itself establish the full cost of reaching a useful audience.

**Worked example (hypothetical):** A campaign delivers **1,000,000 counted impressions** for **$8,000 in media spend**, a media CPM of **$8**. Adding **$2,000 in platform fees** brings the total to **$10,000**, or **$10 per thousand counted impressions**; fees account for **20%** of that total. The calculation does not establish viewability or business impact.

I want the planned budget and its constraints in writing before a campaign starts. You should know which limits apply at campaign and account level, who can change them, and how quickly a pause takes effect. Confirm the settings in the actual platform rather than assuming a spreadsheet limit is enforced.

## How should you measure performance?

Define an outcome and the population before choosing metrics. Delivery measures such as impressions and spend help check execution.

Clicks and on-site events can show observed interactions. Neither automatically establishes that the campaign caused a business outcome.

Google's [Active View overview](https://support.google.com/admanager/answer/4524488?hl=en) distinguishes counted impressions from viewable impressions in its reporting. *An opportunity to see an ad is not proof of attention.*

For B2B, align campaign identifiers with CRM definitions and document what counts as a qualified lead or opportunity. Report missing identifiers, attribution windows, and differences between platform and CRM totals. A long sales cycle can make early results incomplete.

The [attribution models guide](/blog/marketing-attribution-models/) explains how different rules allocate credit. The [incrementality testing guide](/blog/incrementality-testing-in-marketing/) describes experiments that can help estimate the effect of a specific intervention when the design is appropriate.

I separate delivery validation from effectiveness analysis. If a campaign reaches the wrong geography, fix the configuration first; a later conversion report will not tell you why the targeting failed. If you compare exposed and unexposed groups without random assignment, account for selection bias and avoid presenting the difference as proven lift.

## What should a launch checklist include?

1. **Objective and audience:** Write the intended decision, market, and audience source.
2. **Inventory:** Confirm formats, publisher restrictions, and acceptable placements.
3. **Permissions:** Document the allowed use of data and downstream opt-out process.
4. **Budget:** Check spend limits, fees, dates, and the person authorized to change them.
5. **Creative:** Confirm approval requirements, landing pages, and tracking parameters.
6. **Measurement:** Define events, reporting windows, and the difference between observed attribution and causal evidence.
7. **Response:** Name the owner, escalation channel, and pause procedure.

Run a limited initial check of delivery and inspect the available reports. A small launch is a way to validate configuration, not evidence that every future placement or audience match will be correct. Expand only after the people responsible have reviewed the actual result.

## What mistakes should you avoid?

- **Assuming every programmatic deal is an open auction.** Review the actual contract and platform rules.
- **Equating a bid with delivery.** Confirm eligibility, creative approval, and reporting definitions.
- **Treating a segment label as identity proof.** Check how the audience was built.
- **Ignoring fees.** Reconcile the full budget with the reports and invoices available.
- **Confusing attribution with incrementality.** State what each method can support.
- **Forgetting downstream audiences.** Confirm how a suppression or deletion reaches each destination.
- **Launching without an owner.** Assign someone who can investigate and stop delivery.

## Sources

- [OpenRTB](https://iabtechlab.com/standards/openrtb/), IAB Tech Lab.
- [Ad selection white paper](https://support.google.com/admanager/answer/1143651?hl=en), Google Ad Manager Help.

## Frequently asked questions

### Is all programmatic advertising real-time bidding?

No. Real-time bidding is one approach; negotiated programmatic deals can use different rules and commitments.

### Does the highest bid always win?

Do not assume it does. Eligibility, publisher controls, deal terms, and the applicable auction rules can affect the outcome.

### What is the difference between a DSP and an SSP?

A DSP supports buyers managing campaigns and bids; an SSP supports publishers offering inventory. Product functions can overlap.

### Does a platform's attributed conversion prove an ad caused it?

No. Attribution assigns credit under a model; causal effect requires an appropriate design and assumptions.

### Can a private marketplace guarantee placement quality?

Not by its name alone. Check the publishers, inventory, controls, reporting, and contract for the specific deal.
