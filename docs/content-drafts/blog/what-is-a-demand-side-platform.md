---
planned_url: https://martech.blog/blog/what-is-a-demand-side-platform/
author: Kurma Prasad
author_profile: /author/kurma-prasad/
draft_updated: "2026-12-23"
editorial_components:
  byline: "Replace draft-only byline and date with src/components/ArticleByline.astro below H1"
  author_bio: "src/components/AuthorBio.astro after Sources"
schema_pattern: "Use editorialGraph(); Person author, MarTech Blog Organization publisher; set datePublished and live dateModified only at publication."
primary_keyword: what is a demand-side platform
secondary_keywords: demand-side platform definition, DSP advertising, programmatic advertising, real-time bidding, ad exchange, DSP vs SSP, buy side platform, DSP pricing, how DSPs work
title: "What Is a Demand-Side Platform? Auctions and Ad Buying"
meta_description: "A demand-side platform helps buyers purchase digital ad inventory. Learn about auctions, DSP and SSP roles, inventory checks and costs."
h1: "What Is a Demand-Side Platform? Auctions and Ad Buying"
internal_links:
  - /blog/martech-vs-adtech/ — "Read the MarTech vs AdTech guide"
  - /blog/martech-stack-guide/ — "Review the marketing technology stack guide"
  - /blog/paid-media-automation-tools/ — "Compare paid media automation workflows"
  - /blog/ad-fraud-invalid-traffic-detection/ — "Investigate ad fraud and invalid traffic"
  - /blog/what-is-a-supply-side-platform/ — "Read the supply-side platform explainer"
overlap_risks: /blog/martech-vs-adtech/ explains the broader difference between marketing and advertising technology. This page focuses on the DSP's role in buying ad impressions.
sources_checked:
  - "https://iabtechlab.com/standards/openrtb/ — IAB Tech Lab: OpenRTB / Real-Time Bidding (checked 2026-12-23)"
  - https://support.google.com/displayvideo/answer/3423616?hl=en — Google Display & Video 360 inventory source documentation (checked 2026-12-23)
  - https://support.google.com/displayvideo/answer/7067656?hl=en — Google Display & Video 360 programmatic guaranteed documentation (checked 2026-12-23)
---

# What Is a Demand-Side Platform? Auctions and Ad Buying

By [Kurma Prasad](/author/kurma-prasad/), Founder & Lead Reviewer | Performance Marketing & MarTech Specialist (10+ Yrs Experience)

Draft updated: December 23, 2026

**A demand-side platform (DSP) helps advertisers evaluate and bid on digital ad impressions across connected supply sources.** It brings campaign settings, audience criteria, budgets, and reporting into a buyer-side interface. *Available inventory and auction paths depend on the platform and agreements.*

**Worked example:** Suppose a fictional campaign receives **10,000 eligible bid opportunities** and bids on **2,000**. That is a **20%** bid rate for those opportunities, not a win rate or a measure of campaign success.

DSPs operate on the buying side of programmatic advertising. Supply-side platforms (SSPs) help publishers offer inventory, while exchanges and other transaction systems connect buyers and sellers. The exact path depends on the publisher's and buyer's setup. For the publisher side, see my [supply-side platform explainer](/blog/what-is-a-supply-side-platform/).

The [IAB Tech Lab OpenRTB standard](https://iabtechlab.com/standards/openrtb/) describes real-time bidding as an auction for an individual ad impression. A DSP can take part in that process, but DSPs may also support other buying arrangements. For a broader view of the categories, see my [MarTech vs AdTech guide](/blog/martech-vs-adtech/). This page focuses on the DSP's buyer-side role and what to check before selecting one.

The auction description follows the linked IAB standard and Google documentation; this explainer does not report a hands-on DSP trial or campaign results.

<script type="application/ld+json">
{
 "@context": "https://schema.org",
 "@type": "Article",
 "headline": "What Is a Demand-Side Platform? Auctions and Ad Buying",
 "description": "A demand-side platform helps buyers purchase digital ad inventory. Learn about auctions, DSP and SSP roles, inventory checks and costs.",
 "mainEntityOfPage": "https://martech.blog/blog/what-is-a-demand-side-platform/",
 "dateModified": "2026-12-23",
 "author": {
   "@type": "Person",
   "name": "Kurma Prasad",
   "url": "https://martech.blog/author/kurma-prasad/"
 },
 "publisher": {
   "@type": "Organization",
   "name": "MarTech Blog",
   "url": "https://martech.blog/"
 }
}
</script>

## How does a demand-side platform work?

A DSP can participate in real-time bidding (RTB). When a page or app offers an ad impression, the seller sends a bid request through the transaction path. An exchange may pass details about the impression, such as the site or app, format, device, and signals permitted for that request.

The DSP checks the request against campaign rules. Those rules can include geography, format, budget, audience criteria, content exclusions, and bid limits. The platform may return a bid or decline the opportunity. The exchange or seller applies the auction rules, including eligibility and deal terms, to select an outcome. The highest nominal bid does not necessarily win every transaction.

This process can happen repeatedly across available inventory. The DSP reports campaign activity, but an advertiser still needs to check which events the platform records and how attribution is configured. *A reported conversion is not automatically proof that an ad caused the outcome.*

Targeting can use different signals, depending on platform access, inventory, consent, and applicable rules. First-party data may be matched where the advertiser and platform can lawfully do so. Contextual targeting uses information about the page or app. Frequency controls can limit repeated exposures when the platform can recognize them.

**Not every transaction uses an open auction.** Depending on the platform and publisher, buyers may access private marketplace deals, preferred deals, or programmatic guaranteed arrangements.

*Each has different terms for access, price, and delivery.* Ask the platform and publisher what inventory is included and which deal rules apply rather than assuming all DSP purchases use the same auction.

The practical benefit is centralized campaign management across supported sources. The trade-off is that the buyer must understand the platform's inventory, fees, targeting limits, measurement, and controls. A DSP does not remove the need to review where ads run or how results are counted.

## Does a DSP only buy through open auctions?

No. Open RTB is one route for buying an impression. Depending on the DSP and seller, a buyer may also access private marketplace inventory, preferred arrangements, or programmatic guaranteed deals. The DSP can provide a common interface for several routes, but each transaction keeps its own terms.

An open auction generally makes an impression available to eligible bidders under exchange rules. A private marketplace restricts access to selected buyers or sellers.

A preferred deal may give a buyer an opportunity to purchase inventory at agreed terms without the same open competition. Programmatic guaranteed combines automated execution with an agreed commitment for inventory. Vendors and publishers may use different names or configurations, so confirm the details for each offer.

These routes trade off availability, control, and commitment. A buyer evaluating a deal should ask which publisher and placements are included, whether the price is fixed or auction-based, what delivery is promised, and how the seller handles underdelivery.

Do not assume that a "private" or "guaranteed" label means a placement will meet every brand or performance requirement. Google's [Display & Video 360 inventory guide](https://support.google.com/displayvideo/answer/3423616?hl=en) and [programmatic guaranteed guide](https://support.google.com/displayvideo/answer/7067656?hl=en) show how one platform handles deal types and setup; those details are product-specific.

## What should buyers ask about a DSP's inventory?

**Ask for examples of the inventory that would be available to your account, not only a broad list of channels.** A platform may support video or connected TV in general while lacking the publisher, geography, or deal type your campaign needs.

Clarify how inventory is filtered and reported. Ask what site, app, placement, and supply-path details appear in reports; whether the platform identifies resellers; and how exclusions apply across open-auction and deal inventory. Request a sample report using the fields your team will need to review.

Then confirm how audience data enters the workflow. Ask whether the source is first-party, vendor-provided, contextual, or based on another signal, and what permissions and retention terms apply. Check how the platform handles unavailable or restricted signals. These questions help separate a product's advertised coverage from the access your account will actually receive.

## What is the difference between a DSP and an SSP?

**A DSP and an SSP serve different sides of programmatic transactions.** A DSP helps advertisers and agencies evaluate and buy impressions. An SSP helps publishers and app owners offer and manage their inventory.

The DSP applies campaign settings, bidding rules, and budget controls. The SSP represents the seller's inventory and applies publisher-side settings. An exchange or other system may connect the two and execute the transaction.

One company can offer products on more than one side, and transaction paths vary. The useful distinction is the product's role in a given workflow: is it helping the advertiser buy inventory or the publisher sell it?

## What are the core features of a DSP?

Most DSPs share a core set of features. Inventory access determines which exchanges, publishers, and ad formats the platform can reach: display, video, mobile, native, connected TV, and sometimes audio. Not every DSP accesses every exchange or premium publisher, so inventory coverage matters.

Targeting and audience management let advertisers define who sees an ad. Options include demographics, location, device, behavior, interest segments, contextual categories, and retargeting based on the advertiser's own data. The quality and freshness of audience data affect how precisely the DSP can bid.

Bidding and optimization automate how much to bid for each impression. Advertisers set goals such as cost per click, cost per acquisition, or return on ad spend, and the DSP adjusts bids in real time. Some platforms offer fully automated bidding, while others let advertisers set manual bid caps and rules.

Reporting and analytics show impressions, clicks, spend, reach, frequency, and conversions by campaign, placement, audience, and creative. Attribution windows and viewability metrics help advertisers understand whether an ad actually influenced an outcome.

Integrations connect the DSP to ad servers, data management platforms (DMPs), customer data platforms (CDPs), and measurement partners. These connections determine what data can flow into targeting and what results can flow out for analysis.

| Feature | What it does | Why it matters |
|---------|--------------|----------------|
| Inventory access | Connects to exchanges and publishers | Determines where ads can run |
| Targeting and audiences | Defines who sees each impression | Controls relevance and reach |
| Bidding and optimization | Sets bid price per impression | Manages cost and performance |
| Reporting and analytics | Measures spend, reach, conversions | Shows what worked |
| Integrations | Links to ad servers, DMPs, CDPs | Enables data flow and measurement |

Feature availability varies by platform, inventory source, contract, and campaign. Ask for the exact integrations, formats, targeting controls, and reporting access included in the proposed plan.

## What are the types of demand-side platforms?

**DSP arrangements differ in who operates campaigns and how much of the platform the buyer controls.** Common labels include self-serve, managed service, and white-label, but vendors may define these differently.

A self-serve DSP lets the advertiser's team configure campaigns and manage settings directly. It requires staff who can handle buying, creative requirements, troubleshooting, and measurement. Ask which support and training are included.

A managed-service arrangement adds vendor or agency staff to campaign planning or operation. It may help a team with limited buying capacity, but the buyer should confirm who controls settings, owns the account, approves changes, and receives the data.

A white-label arrangement allows a reseller to present a platform under its own brand. It can suit agencies or media businesses building a managed offer, but requires clear responsibilities for billing, support, data, and platform maintenance.

Platforms also differ in supported inventory, such as display, video, connected TV, audio, mobile, or retail media. Verify access for the channels you need. A broad inventory list does not guarantee that a specific publisher, audience signal, or placement is available to your account.

## How do you choose a demand-side platform?

**Start with the campaign goal and the team that will operate the platform.** Define the inventory, audience, measurement, and support needs before comparing vendor demonstrations.

Check inventory coverage. Confirm the DSP connects to the exchanges and publishers your audience uses. If you want connected TV or retail media, verify those specific sources are supported rather than assuming general display coverage.

Evaluate targeting and data. Determine whether you need first-party data matching, third-party segments, contextual targeting, or retargeting. Check whether the DSP can ingest your CRM or website data and whether it works with your DMP or CDP.

Assess the total commercial terms. A proposal may separate media cost, platform fees, service fees, data, verification, and creative production. There is no single public price that applies across DSPs, inventory, and service arrangements. Request a written breakdown, including minimum commitments, cancellation terms, and which charges vary with spend.

Test reporting and support. Ask for a demonstration using a representative workflow. Confirm what the report counts, how conversion attribution works, whether placement and fee data are available, and which team responds to operational issues.

**If you run a pilot, agree on the audience, budget limit, conversion definition, exclusions, reporting access, and stop conditions before launch.** A pilot can show whether the setup meets your requirements; it cannot guarantee later performance at a larger budget.

## How do you run and optimize a DSP campaign?

**Running a DSP campaign starts with a clear objective: awareness, traffic, leads, or sales.** The objective determines the bid strategy and the metric you optimize toward. Awareness campaigns optimize for impressions and reach; sales campaigns optimize for conversions or return on ad spend.

Set up the campaign in the DSP. Choose the inventory sources and formats, set the budget and flight dates, apply targeting, and upload creatives. Most DSPs require creatives to meet size and format specifications for each channel, so prepare display banners, video files, or native assets accordingly.

For a pilot, agree on a bounded budget, the dates, exclusions, and stop conditions before launch. Monitor spend pacing, delivery, and placement reports. Do not move budget based only on platform-reported conversions; those reports describe the platform's attribution rules, not necessarily incremental impact. My [paid media automation guide](/blog/paid-media-automation-tools/) covers campaign controls and measurement choices.

Monitor pacing against the campaign's dates and approved budget. Ask how the platform forecasts delivery and what controls the team has if spend runs ahead of schedule or inventory is limited.

Measure against the objective. Track impressions, clicks, click-through rate, cost per click, conversions, cost per acquisition, and return on ad spend. Compare these against your baseline and against other channels. A DSP campaign that looks efficient on clicks but produces no conversions is not delivering business value.

**Before launch, agree on what each report means.** Confirm whether impressions are billed or viewable, which conversion events are included, what attribution window applies, and whether the same event appears in another channel's report. Without those definitions, a dashboard can make unlike campaigns look comparable.

## What should you test in a DSP demonstration?

**Bring one real campaign brief to the demonstration.** Ask the vendor to show how the team would select inventory, set exclusions and spend limits, apply an audience, upload creative, and inspect results. Note which steps require vendor support and which the advertiser can change.

Use the demonstration to test questions rather than score a polished interface. Can the team identify where an ad ran? Can it separate media cost from fees? Can it review a rejected creative or a delivery issue? Can it export the data it needs? If an answer depends on a higher tier, integration, or managed service, include that dependency in the written proposal.

For a pilot, define a bounded spend and a stop condition before launch. The pilot should test a specific assumption, such as whether the platform can access a required publisher or provide a needed report. It should not be treated as proof of performance across channels or at a different budget.

## How much does a DSP cost?

**DSP pricing varies by platform and agreement.** A proposal may include platform fees, a share of media spend, service charges, or other line items. Do not rely on generic percentage ranges; ask each vendor for its current written rate card and minimum commitment.

Media may be priced using cost per thousand impressions (CPM), but the total cost depends on the inventory and the contract. Ask whether quoted rates include data, verification, exchange fees, and other intermediaries.

**Before signing, ask for a sample invoice or fee schedule.** Separate the amount spent on media from platform and service charges, then check what happens if you pause, underspend, change inventory, or terminate the agreement.

## What are the limits and risks?

Brand suitability and placement control require attention. Ask how the platform applies exclusions, what inventory reporting it provides, and whether third-party verification is available. These controls can reduce some risks but do not guarantee that every placement will meet your standards. My [guide to investigating ad fraud and invalid traffic](/blog/ad-fraud-invalid-traffic-detection/) explains how to examine a suspicious discrepancy without treating one metric as proof.

Invalid traffic can distort impression and click reports. Ask how the vendor identifies suspicious activity, what reports or credits are available, and which measurement partner is used. Do not assume a platform's fraud claim replaces independent review.

Data use depends on the signals, consent, jurisdictions, and platform terms involved. Review the data-processing terms and confirm which identifiers or audience segments the campaign uses. Do not assume that a data source is permitted or available because a platform lists it.

Inventory access differs across closed advertising platforms and independent exchanges. Confirm directly whether the DSP can buy the placements you need and which targeting or reporting capabilities are available for them.

Fee transparency also varies. Ask for spend breakdowns and supply-path reporting so you can understand which costs are media, platform, data, or service charges.

## How does a DSP fit with a DMP and an ad server?

**A DSP, a data management platform (DMP), and an ad server play different roles in programmatic advertising.** The DSP evaluates impressions and submits bids. A DMP can organize and activate audience data used in targeting. An ad server stores and delivers creative assets and records ad delivery.

In a setup that uses all three, the DMP may make audience segments available to the DSP. After an eligible bid wins, the transaction can call on an ad server to return the selected creative and record delivery. Actual data flows depend on the products and integrations involved.

| Component | Role | Example responsibility |
|-----------|------|------------------------|
| DSP | Buys impressions | Bids on inventory, manages budget, optimizes bids |
| DMP | Manages audience data | Builds segments, stores third-party data |
| Ad server | Delivers creatives | Stores assets and records ad delivery |

Some platforms combine two or all three functions, while others are specialized. The right combination depends on your existing stack and how much data you want to manage in-house.

## Frequently asked questions

### What is a demand-side platform in simple terms?

A demand-side platform is software that lets advertisers buy digital ad inventory across exchanges in real time, using targeting and automated bidding instead of negotiating with each publisher.

### How is a DSP different from an SSP?

A DSP is buy-side: it helps advertisers purchase impressions. An SSP is sell-side: it helps publishers sell inventory. An ad exchange sits between them and runs the auction.

### What is real-time bidding?

Real-time bidding is an auction for an individual ad impression. A DSP can evaluate the bid request and respond under the exchange's rules and deadline; the transaction does not always award the impression to the highest nominal bid.

### How much does a DSP cost?

Costs depend on the platform, inventory, and service agreement. Ask for a written breakdown of media, platform, data, verification, service, and minimum-commitment charges.

### How do you choose a DSP?

Start with your budget and goals, check inventory coverage and targeting options, evaluate pricing and minimums, and test reporting and support with real campaigns before signing.

### What are the main risks of using a DSP?

Brand safety, ad fraud, data privacy limits, walled-garden data access, and fee transparency are the main risks. Use brand-safety tools, verification partners, and detailed fee reporting to manage them.

## Sources

- [IAB Tech Lab: OpenRTB and real-time bidding](https://iabtechlab.com/standards/openrtb/) (checked 2026-12-23)
- [Google Display & Video 360: add an inventory source](https://support.google.com/displayvideo/answer/3423616?hl=en) (checked 2026-12-23)
- [Google Display & Video 360: programmatic guaranteed deals](https://support.google.com/displayvideo/answer/7067656?hl=en) (checked 2026-12-23)
- [MarTech vs AdTech guide](/blog/martech-vs-adtech/)
- [Marketing technology stack guide](/blog/martech-stack-guide/)
- [Paid media automation tools guide](/blog/paid-media-automation-tools/)
- [Ad fraud and invalid traffic guide](/blog/ad-fraud-invalid-traffic-detection/)

## Editorial note

This explainer describes the category, not a product test. Product documentation illustrates particular implementations; it does not establish that every DSP offers the same inventory, deal types, fees, or support.

Overlap risks:
- /blog/martech-vs-adtech/ covers the broader category distinction. This page focuses on a DSP's buying role.
