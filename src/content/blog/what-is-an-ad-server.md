---
planned_url: https://martech.blog/blog/what-is-an-ad-server/
primary_keyword: what is an ad server
secondary_keywords: ad server definition, ad serving, ad server vs DSP, ad trafficking, line items, ad delivery
title: "What Is an Ad Server? Ad Selection, Delivery, and Setup"
meta_description: "Learn how an ad server selects and delivers ads, how it differs from a DSP, and what publishers and advertisers should verify."
h1: "What Is an Ad Server? Ad Selection, Delivery, and Measurement"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/marketing-attribution-models/ — "Read the marketing attribution models guide"
  - /blog/utm-campaign-tracking-guide/ — "Read the UTM campaign tracking guide"
  - /blog/marketing-kpis/ — "Read the marketing KPI guide"
  - /best-tools/analytics-attribution/ — "Compare analytics and attribution tools"
overlap_risks: "This article explains ad-server functions and delivery decisions, not a vendor ranking or a complete programmatic buying guide."
sources_checked:
  - "https://support.google.com/admanager/answer/1143651?hl=en — Google Ad Manager ad selection documentation (checked 2026-12-28)"
  - "https://support.google.com/admanager/answer/177279?hl=en — Google Ad Manager line item types and priorities (checked 2026-12-28)"
  - "https://iabtechlab.com/standards/openrtb/ — IAB Tech Lab OpenRTB standard overview (checked 2026-12-23)"
  - "https://docs.prebid.org/ — Prebid documentation (checked 2026-12-23)"
---

# What Is an Ad Server? Ad Selection, Delivery, and Measurement

**An ad server is software that stores or references campaigns and creatives, evaluates an ad request against targeting and delivery rules, and returns an ad; publishers can use it to manage inventory while advertisers may use separate systems to manage campaigns.** Product roles overlap, so confirm which side of the transaction a tool supports.

The operational question I use is: for a specific request, what was eligible, what won, and what evidence explains the outcome? If the team cannot trace that path, delivery and billing disputes become difficult to resolve.

## How does an ad server choose an ad?

**An ad request carries information about the placement and context.** **The server evaluates eligible campaigns or line items, applies targeting and delivery constraints, selects a creative or demand source, and returns an ad response.** *The exact sequence depends on the product, configuration, auction setup, and integrations.*

Google’s [Ad Manager ad selection white paper](https://support.google.com/admanager/answer/1143651?hl=en) describes its system’s matching and allocation process. Its [line item types and priorities](https://support.google.com/admanager/answer/177279?hl=en) explain how configured priorities guide selection. Those rules are specific to Google Ad Manager; do not assume another platform uses the same hierarchy.

*Eligibility and selection are different.* A campaign may match targeting but not win because of delivery goals, priority, price, or another rule. Keep enough logs and configuration history to explain both.

**Worked example (hypothetical):** Of **10,000 ad requests**, suppose **6,000** meet a campaign's targeting rules and **2,000** are selected for it. The campaign wins **one-third** of its eligible requests (2,000 ÷ 6,000); the other **4,000** require investigation, not an assumption that targeting failed. Selection is separate from rendering and viewability.

## What is the difference between an ad server, DSP, and SSP?

**An ad server manages or delivers ads against inventory and campaign rules.** A demand-side platform (DSP) helps buyers evaluate and bid on inventory.

**A supply-side platform (SSP) helps publishers offer inventory to demand sources.** In programmatic transactions, these systems may exchange bid requests and responses through standards and integrations.

| System | Typical participant | Main task |
|---|---|---|
| Publisher ad server | Publisher or media owner | Manage inventory, direct campaigns, and eligible demand |
| DSP | Advertiser or agency | Evaluate opportunities and submit bids |
| SSP | Publisher or supply partner | Make inventory available to demand sources |
| Ad verification or measurement tool | Buyer, seller, or auditor | Assess delivery, viewability, fraud, or campaign reporting |

The lines between products vary. IAB Tech Lab’s [OpenRTB overview](https://iabtechlab.com/standards/openrtb/) describes a standard for automated trading communications; it does not define every ad server’s behavior.

Prebid’s [documentation](https://docs.prebid.org/) describes an open-source header bidding framework. Check the specific integration and responsibilities rather than relying on vendor category labels.

## What should publishers configure before trafficking campaigns?

Start with inventory structure, placement definitions, targeting, creative requirements, and campaign priorities. Set delivery dates, pacing or impression goals, frequency rules, and fallback behavior. For each direct-sold campaign, confirm the contract’s targeting and reporting expectations are represented accurately.

I check that a placement has a clear owner and that its dimensions and supported formats match what the page actually renders. You should also validate privacy signals and any geographic or contextual restrictions before the request is sent to demand partners.

For complex demand paths, record where fees, auctions, and decision rules apply. A publisher should be able to explain which system makes each decision, how floor or priority rules interact, and what happens if a dependency times out.

Keep trafficking changes reviewable. Record who changed targeting, dates, creative, or priority and when the change took effect. When delivery moves unexpectedly, that history helps distinguish a configuration update from a change in eligible inventory or demand.

Preview creative on the real placement and device sizes. Confirm click-through destinations, tracking parameters, and fallback behavior, then check that the creative is not clipped or blocked by the page. A successful preview still does not guarantee that every browser, network path, or demand partner will return the same result in production.

Map dependencies that sit outside the ad server as well. Consent signals, content security policies, lazy loading, client-side timeouts, and page performance can affect whether a request is made or a response is rendered. Assign owners to the site code and ad configuration so a delivery issue is not sent back and forth between teams without a reproducible test.

Keep test and production inventory distinguishable. Use a controlled test placement or preview mode, and confirm test impressions cannot enter billing or campaign performance reports. When an integration changes, compare the request and response behavior before and after the release rather than relying only on aggregate delivery totals.

## What should advertisers verify?

Confirm campaign objectives, audience definitions, creative versions, exclusions, conversion events, and the reporting source of truth. Make sure impression, click, and conversion tracking are configured for the intended channels and that time zones and attribution windows are understood.

Ad server delivery does not ensure a person saw or attended to an ad. Impression counting, viewability, invalid traffic, and conversion measurement are related but different questions. Include the method and limitations in the report.

Google's [Active View overview](https://support.google.com/admanager/answer/4524488?hl=en) explains the distinction between counted and viewable impressions in its reporting. *A viewable impression is an opportunity to see an ad*, not proof of attention.

For campaign analysis, align the outcome definitions with the [marketing attribution models guide](/blog/marketing-attribution-models/), and keep campaign identifiers consistent with the [UTM tracking guide](/blog/utm-campaign-tracking-guide/). Use the [marketing KPI guide](/blog/marketing-kpis/) to define measures before comparing results.

If your evaluation also includes analytics reporting, the [analytics and attribution tools guide](/best-tools/analytics-attribution/) can help frame that separate purchase decision.

## What can cause underdelivery or unexpected delivery?

- **Targeting too narrowly.** Combined geography, device, audience, and placement rules can leave little eligible inventory.
- **Conflicting line items.** Priorities, pacing, dates, and guarantees may compete; inspect actual product behavior.
- **Creative rejection or mismatch.** Check size, format, policy status, and destination requirements.
- **Stale audience or conversion signals.** Confirm data freshness and the identity or consent conditions for activation.
- **Misread reporting.** Compare delivery logs, platform reports, and independent measurement using aligned definitions.
- **Unclear fallback rules.** Test what happens when the selected demand partner does not return a usable response.

When a campaign misses its goal, inspect eligibility and delivery settings before increasing budgets. Changing several targeting conditions at once makes it harder to identify the cause.

## How should you evaluate an ad server?

Map the jobs it must handle: inventory or campaign setup, targeting, creative review, prioritization, delivery, integrations, reporting, permissions, and audit history. Ask who owns each job and which external systems remain necessary. Confirm fees, support, limits, and data export options in the vendor’s current documentation and contract.

Use a representative test case. Include a direct campaign, competing demand, an excluded user or placement, a rejected creative, and a missing or delayed response. Ask the vendor to show the selection trace and the reporting fields available to your team.

Evaluate operational controls as well as features. A system that has useful decision logs, clear permissions, and safe fallback behavior can be easier to run than one with a longer feature list but little diagnostic detail.

Ask how reports handle invalid traffic, time zone boundaries, makegoods, and discrepancies between served impressions and third-party measurement. Write down which report is authoritative for billing and which is used for campaign optimization. If the answers differ, establish a reconciliation process before a contract or launch depends on them.

I ask the team to keep one traceable example of a request, including the placement identifier, targeting values, response, and delivery record. This helps operations isolate whether the issue begins in page code, ad-server configuration, a demand partner, or reporting. Protect any user-level data in that trace and retain it only as long as the investigation requires.

Agree on an incident path for a broken or misdirected creative. The person who notices the problem should know how to pause the campaign or placement, who approves a replacement, and how to confirm the fix. A fallback ad can protect page behavior, but it should not conceal a contract or targeting issue that still needs review.

## Sources

- [Ad selection white paper](https://support.google.com/admanager/answer/1143651?hl=en) — Google Ad Manager selection process.
- [Line item types and priorities](https://support.google.com/admanager/answer/177279?hl=en) — Google Ad Manager-specific priority information.
- [OpenRTB](https://iabtechlab.com/standards/openrtb/) — IAB Tech Lab standard overview.
- [Prebid documentation](https://docs.prebid.org/) — documentation for the Prebid open-source project.

## Frequently asked questions

### What does an ad server do in simple terms?

It evaluates an ad request against campaign and inventory rules, selects an eligible ad or demand response, and returns it for delivery.

### Is an ad server the same as a DSP?

No. A DSP generally helps buyers evaluate and bid on inventory.

An ad server manages or delivers campaigns and ads. Some platforms combine functions.

### Do publishers and advertisers use the same ad server?

Not always. Publishers commonly use a server to manage inventory and selling; advertisers may use systems for campaign management, creative delivery, and measurement.

### Does an ad server prove an ad caused a conversion?

No. It can report delivery and configured conversions, but attribution is not by itself causal evidence. Use a suitable experiment when estimating incremental impact.

### What should I check when an ad campaign underdelivers?

Inspect eligibility, dates, priorities, pacing, inventory, creative status, integrations, and reporting definitions. Change one factor at a time where possible.
