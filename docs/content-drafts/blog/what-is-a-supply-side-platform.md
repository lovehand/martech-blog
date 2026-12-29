---
planned_url: https://martech.blog/blog/what-is-a-supply-side-platform/
author: Kurma Prasad
author_profile: /author/kurma-prasad/
draft_updated: "2026-12-23"
editorial_components:
  byline: "Replace draft-only byline and date with src/components/ArticleByline.astro below H1"
  author_bio: "src/components/AuthorBio.astro after Sources"
schema_pattern: "Use editorialGraph(); Person author, MarTech Blog Organization publisher; set datePublished and live dateModified only at publication."
primary_keyword: what is a supply-side platform
secondary_keywords: supply-side platform definition, SSP advertising, programmatic advertising, publisher ad inventory, real-time bidding sell side, SSP vs DSP, ad exchange, header bidding, publisher monetization, yield management
title: "What Is a Supply-Side Platform? Publisher Ad Auctions"
meta_description: "A supply-side platform helps publishers offer ad inventory to buyers. Explore auctions, SSP versus DSP roles, privacy and platform selection."
h1: "What Is a Supply-Side Platform? Publisher Ad Auctions"
internal_links:
  - /blog/martech-vs-adtech/ — "Read the MarTech and ad tech comparison"
  - /blog/ad-fraud-invalid-traffic-detection/ — "Read the guide to ad fraud and invalid traffic"
  - /blog/what-is-a-demand-side-platform/ — "Read the demand-side platform explainer"
overlap_risks: The demand-side platform draft covers the buyer side of programmatic advertising; this page explains the publisher side. Existing MarTech and ad tech coverage is broader.
sources_checked:
  - "https://support.google.com/admanager/answer/7128453?hl=en — Google Ad Manager: Introduction to Open Bidding (checked 2026-12-23)"
  - "https://iabtechlab.com/standards/openrtb/ — IAB Tech Lab: OpenRTB overview and version history (checked 2026-12-23)"
  - "https://github.com/InteractiveAdvertisingBureau/openrtb2.x — IAB Tech Lab: OpenRTB 2.x repository and releases (checked 2026-12-23)"
  - "https://docs.prebid.org/overview/intro.html — Prebid: Header bidding and ad-server workflow (checked 2026-12-23)"
---

# What Is a Supply-Side Platform? Publisher Ad Auctions

By [Kurma Prasad](/author/kurma-prasad/), Founder & Lead Reviewer | Performance Marketing & MarTech Specialist (10+ Yrs Experience)

Draft updated: December 23, 2026

**A supply-side platform (SSP) offers publisher inventory to programmatic buyers.** Map the auction path and reporting definitions before drawing conclusions about delivery. *Adding demand partners does not guarantee a sale or a higher price.*

**Worked example:** Suppose a fictional publisher records **10,000 eligible ad requests** and **8,000 served impressions** under the same reporting definition. The resulting ratio is **80%**; investigate eligibility and counting rules before comparing it with another report.

SSPs work on the sell side of programmatic advertising. A demand-side platform (DSP) helps an advertiser buy impressions; an SSP helps a publisher make inventory available to buyers. An exchange may run the auction between them. The [IAB Tech Lab's OpenRTB overview](https://iabtechlab.com/standards/openrtb/) describes the real-time bidding standard and links to version information.

An SSP does not guarantee a sale, a higher price, or a particular fill rate. Results depend on the inventory, buyer demand, deal terms, auction configuration, and the publisher's other systems. [Google Ad Manager describes Open Bidding](https://support.google.com/admanager/answer/7128453?hl=en) as a way to invite third-party SSPs to compete for eligible inventory in a real-time auction.

This guide explains the SSP's role, how it differs from a DSP and an ad server, and what a publisher should check before using one. It focuses on the system and workflow, not on ranking vendors or promising revenue gains.

The auction description draws on the linked IAB standard and Google Ad Manager documentation; it is not a test of an SSP or publisher account.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "What Is a Supply-Side Platform? Publisher Ad Auctions",
  "author": {
    "@type": "Person",
    "name": "Kurma Prasad",
    "url": "https://martech.blog/author/kurma-prasad/"
  },
  "dateModified": "2026-12-23",
  "publisher": {
    "@type": "Organization",
    "name": "MarTech Blog",
    "url": "https://martech.blog/"
  },
  "description": "A supply-side platform helps publishers offer ad inventory to buyers. Explore auctions, SSP versus DSP roles, privacy and platform selection."
}
</script>

## How does a supply-side platform work?

**An SSP makes eligible publisher inventory available to connected demand sources, often through an auction.** In a common setup, an ad request carries information about the site or app and the impression being offered. The exchange or bidding system can then send the opportunity to buyers. The fields shared and the systems involved vary by implementation.

The SSP or exchange applies the auction rules and any eligible deal terms. Buyers may bid, decline, or return an ineligible response. The selected ad is then passed through the publisher's serving setup. Do not assume every impression goes through the same chain or that the highest raw bid always wins; the auction, eligibility rules, and ad-server configuration affect the outcome.

[Google's Open Bidding documentation](https://support.google.com/admanager/answer/7128453?hl=en) says its service lets third-party SSPs compete for inventory in one real-time auction and reports measures such as impressions, net revenue, bid requests, and responses. That describes Google's product, not every SSP or auction. Publishers should confirm which events and revenue figures their own reports include.

An SSP may support inventory rules, audience or contextual signals, and controls such as price floors. Those options are not universal, and they may be set in the SSP, ad server, consent platform, or another system. Before sharing data, identify which fields leave the site or app, who receives them, and which user choices govern that transfer.

Inventory may also be offered through private auctions, preferred deals, or guaranteed campaigns. *The names, mechanics, and eligibility rules can vary by platform.* Check how a proposed deal interacts with open-auction demand, reserved campaigns, and the publisher's ad server before relying on it.

## What is the difference between an SSP and a DSP?

**An SSP helps a publisher offer inventory; a DSP helps an advertiser evaluate and buy impressions.** The OpenRTB standard describes the interface between suppliers and competitive buyers, while the platform handling each auction may differ.

From my paid-acquisition perspective, I distinguish an advertiser's buying controls from the publisher's supply-side rules. Before comparing reports, ask which system counted the request, bid, win, and served impression.

An SSP can connect inventory to demand, apply configured rules, and report activity. A DSP can evaluate bid requests against an advertiser's targeting, budget, and campaign settings. *Neither platform guarantees that an impression will be bought or that a campaign will meet its goal.*

A transaction can involve both. The publisher's supply-side system makes an opportunity available, buyers respond through their bidding systems, and the serving setup selects an eligible ad under its rules. Exchanges and other intermediaries may be part of that path.

Some companies offer products on both sides, so check the specific product and contract. The useful distinction is the job: an SSP serves the publisher's sale of inventory; a DSP serves the advertiser's purchase.

## What are the core features of an SSP?

SSP capabilities vary. A publisher should check which inventory formats and demand partners a specific service supports, rather than assuming every SSP offers the same coverage.

Some platforms offer yield controls, price floors, deal management, or rules for different inventory. These controls can affect both price and the chance that an impression sells; publishers should review their impact against actual reporting.

Auction features depend on the product and implementation. Header bidding and server-to-server bidding are different ways to connect demand; they can have different latency, integration, and reporting trade-offs. Google's description of Open Bidding explains its own server-to-server approach and compares it with header bidding.

Reporting may include requests, responses, impressions, revenue, and partner performance. Confirm how a platform defines each metric and whether figures are gross or net of fees.

Some SSPs support audience or contextual packaging. Whether buyers can use those signals, and whether they change demand, depends on the platform, permissions, and market.

A table of core features appears below.

| Feature | What it does | Typical use case |
|---------|--------------|------------------|
| Inventory access | Connects to exchanges and demand partners | Expanding buyer reach |
| Yield management | Applies configured floors and yield rules | Reviewing price and fill trade-offs |
| Auction management | Runs real-time bidding and deals | Offering eligible impressions |
| Reporting and analytics | Measures revenue and fill | Yield optimization |
| Audience packaging | Groups inventory by data or context | Describing inventory to buyers |
| Header bidding | Can collect bids before the ad-server decision | Comparing a parallel-bidding setup |

**Feature availability and fees depend on the product and agreement.** Ask for the exact formats, integrations, reporting fields, controls, and support included in the proposed setup. Match those terms to the inventory you actually sell.

## What are common SSP workflows?

A publisher may use several transaction types. Availability and setup depend on its ad server, SSP, and buyer agreements.

I would document the deal ID, eligibility, and fallback before a campaign relies on a private deal. Ask the publisher and buyer to agree how they will investigate a mismatch rather than assuming every request will produce a bid.

Open auction. Eligible inventory is made available to participating buyers under the auction's rules. The publisher should check how the system selects an eligible bid and reports the resulting revenue.

Private auction or marketplace deal. A publisher makes specified inventory available to selected buyers under agreed terms. Check the buyer list, deal ID, eligibility, and how the auction interacts with other demand.

Preferred deal. A buyer may receive an opportunity to purchase specified inventory under agreed terms. Confirm the price model, priority, and fallback behavior with the platform and both parties.

Programmatic guaranteed. A publisher and advertiser agree on delivery terms in advance, with the ad server or related systems managing delivery. Google's [Display & Video 360 guide](https://support.google.com/displayvideo/answer/7067656?hl=en) documents its own setup; confirm which system owns pacing, make-goods, and reporting in your arrangement.

Header bidding. A publisher can use a wrapper to request bids from multiple demand partners before the ad server makes its decision. More bidders do not guarantee higher revenue; the publisher also needs to manage timeouts, integration changes, and page performance.

Review request and response data, deal delivery, and the user experience on a schedule. If fill or revenue changes, check floors, demand coverage, consent signals, latency, and reporting definitions before changing settings.

## How is an SSP different from an ad server?

**An ad server manages ad requests and delivery rules; an SSP connects publisher inventory to programmatic demand.** Some products combine functions, while others integrate separate systems. Check which product handles campaign reservations, auction decisions, creative delivery, and reporting.

In an integrated setup, the ad server and SSP exchange information about inventory and eligible demand. The exact request path and which system selects or serves the creative depend on the implementation.

Before adding another platform, map what the current ad server already does and which functions a separate SSP would add. Confirm that the systems can pass the required fields and report the same transaction consistently.

## What are the benefits of using an SSP?

**An SSP can connect a publisher's inventory to additional demand sources.** Whether that expands the set of eligible buyers depends on the platform and the publisher's agreements.

It can automate parts of selling and reporting. The publisher still needs to set rules, manage agreements, review quality, and resolve exceptions.

It provides controls for testing yield. Price floors, deal types, and auction settings can affect outcomes, but none guarantees more revenue. Compare results with a baseline and account for changes in traffic, seasonality, and demand.

It can provide reporting on requests, bids, impressions, and revenue. Check the definitions and any reporting gaps before using those figures for business decisions.

It may reduce manual steps in a defined workflow. The publisher still needs people to monitor integrations, content quality, buyer relationships, privacy controls, and revenue.

## What are common SSP mistakes?

Selling without a strategy. A publisher connects to an SSP, then realizes nobody has defined which inventory to sell programmatically versus directly. The tool sits underused because the packaging does not exist. Define the inventory strategy first, then configure the SSP to support it.

Setting floors too high. Floor prices protect revenue, but floors set above market value reduce fill rate and leave inventory unsold. Set floors based on historical data and adjust as market conditions change.

Ignoring user experience. Too many ads, slow-loading creatives, or intrusive formats hurt engagement and retention. Balance revenue with page speed and reader experience.

Neglecting data quality. Inaccurate audience signals and mislabeled inventory misprice impressions. Clean and verify data before packaging and review it on a schedule.

Setting and forgetting. Auctions need review. A floor price that never changes, or a demand partner that stops bidding, reduces revenue. Review auction results quarterly and refresh rules, partners, and packaging.

Forgetting direct sales. Programmatic is one way to sell inventory, not the only one. Compare direct deals and programmatic demand using their terms, workload, and net revenue rather than assuming one pays more.

## How do you choose an SSP?

Start with your inventory and audience. A publisher with mostly display inventory and a general audience needs basic auction and reporting. A publisher with video, connected TV, or premium audiences needs advanced packaging, deal support, and buyer access.

List the demand partners you need. If your buyers use specific DSPs, check that the SSP connects to them. Coverage gaps mean lost revenue.

Check integrations. The SSP should connect to your ad server, analytics, and identity or data platforms. Native integrations reduce setup time, while API access covers custom systems.

Evaluate ease of use. A clear dashboard, deal management, and reporting reduce the learning curve. If the platform requires an engineer for every change, the ad ops team will not use it.

Compare the full commercial terms. Ask whether charges use a revenue share, platform fee, or another model, and how the report distinguishes gross from net revenue. Confirm support, integrations, and any additional costs in writing.

Ask whether the vendor can demonstrate the workflow with approved test data or a controlled test. Confirm what access, inventory, integrations, and buyer agreements are required before any live test.

## How do you measure SSP success?

**Measure whether the SSP improves publisher revenue and yield, not just how many impressions it processes.**

I compare like-for-like inventory and reporting periods before interpreting a revenue change. Keep gross and net figures separate, and check traffic mix and buyer demand before attributing the difference to one setting.

Revenue and eCPM. Track total revenue and revenue per thousand impressions over time. A change can reflect demand, inventory mix, pricing, or reporting changes; compare like with like before inferring a cause.

Fill rate. Define the denominator and measure it consistently. A low rate can prompt checks of floors, eligible demand, inventory, and timeouts, but it does not identify the cause by itself.

Viewability and quality. Track viewable impressions and invalid traffic using the reporting definitions in your contracts and tools. Whether these measures affect a buyer's access or price depends on the partner and deal.

Demand-partner performance. Measure which buyers bid, win, and pay the most. Use this to prioritize partnerships and drop underperforming sources.

User experience. Monitor page load time, ad density, and engagement. Revenue gains that come at the cost of reader experience are not sustainable.

Review these metrics monthly with ad ops and editorial or product teams together. An SSP is a shared system, and its success depends on both revenue and audience experience.

## How does header bidding work?

**Header bidding can let multiple demand partners submit bids before the ad server makes its decision.** In a sequential waterfall, demand partners are called in order, so an earlier partner may get an opportunity before later partners are asked. Exact decision rules depend on the publisher's configuration.

In a common [Prebid workflow](https://docs.prebid.org/overview/intro.html), the wrapper collects bids before the ad server is called, and the ad server makes the final decision using its configured rules. Some Prebid implementations can instead run as a complete bidding library. Header bidding can expose an impression to multiple partners in parallel, but it does not guarantee higher revenue or that every partner will bid.

The setup has trade-offs. More bidders mean more requests, which can slow page load if not managed. Publishers must configure timeout rules so the auction does not block content. They also must manage bidder lists, adapters, and consent signals. Many publishers use a managed wrapper or an SSP's header bidding service to reduce complexity.

## How do SSPs handle identity and privacy?

**An SSP may pass contextual or audience information to buyers, depending on the publisher's setup and permissions.** Do not assume a platform requires or should receive direct identifiers. Document the purpose and destination of each field, and limit data to what the approved transaction needs.

I map which signals leave each system and who receives them before evaluating targeting options. Your privacy and technical owners should verify the permitted flow and test the behavior of each relevant choice.

Privacy and consent requirements depend on the people, data, purpose, and jurisdictions involved. A consent platform may pass signals to an SSP, but the publisher must test that the signal reaches each relevant destination and that the configured behavior matches its obligations.

Publishers should document the data flow and seek qualified advice where needed. A vendor feature does not, by itself, establish that a publisher's data collection or sharing is lawful.

## What types of SSPs exist?

**SSPs may support different inventory types, such as web, mobile app, video, or audio.** Do not assume a platform supports a format or integration because it supports another one. Confirm the requirements for your site, app, or player.

Demand coverage and support vary by provider. A publisher should compare its actual buyer requirements, integration work, contract terms, and reporting before choosing one or more services.

A table of SSP types appears below.

| SSP type | Common context | Key consideration |
|----------|-----------------|-------------------|
| Display and native | Web publishers | Breadth of demand partners |
| Video and connected TV | Video publishers | Format support and measurement |
| Mobile app | App developers | SDK integration and latency |
| Audio | Podcasters and streamers | Audio-specific demand |
| Managed service | Small publishers | Less control, more support |

## What are common SSP metrics and terminology?

**Publishers use metrics such as revenue, eCPM, fill rate, win rate, viewability, and invalid traffic to review yield.** Definitions and denominators can vary by platform. Confirm whether a fill-rate report counts requests, impressions, or another unit, and whether revenue is gross or net.

Other terms matter too. A floor price is the minimum bid a publisher will accept. A deal ID identifies a private marketplace or preferred deal. A bid request is the message sent to demand partners describing an impression. A timeout is the maximum wait time for bids before the auction closes.

These metrics can help identify questions, but they do not prove a cause. For example, a change in fill rate may reflect different inventory, buyer demand, auction rules, or measurement. Investigate the relevant reports and configuration before changing a floor or partner.

## How do SSPs fit into the publisher tech stack?

An SSP does not work alone. It sits alongside the ad server, analytics, consent management, and data platforms. The ad server detects impressions and calls the SSP. Analytics tracks page views, engagement, and revenue. Consent management captures user choices. Data platforms store first-party audience data.

Integration quality matters. A slow or broken integration can interrupt auction requests or create errors. Check logs and compare eligible requests, bids, and revenue before attributing an impact. If a consent signal does not reach a destination, configured tag behavior may differ from what the publisher intended; test the data flow and applicable controls.

Some publishers use products that combine functions; others connect specialized systems. Map the responsibilities and data flows before consolidating or adding a tool.

## Frequently asked questions

### What is a supply-side platform in simple terms?

A supply-side platform helps publishers offer ad inventory to programmatic buyers. Depending on the setup, it may connect demand sources, apply auction or deal rules, and report activity.

### What does a supply-side platform do?

It can connect publisher inventory to demand sources and support auctions, deal rules, and reporting. The exact functions depend on the SSP and the publisher's ad-serving setup.

### Is an SSP the same as a DSP?

No. An SSP represents publishers that sell inventory. A DSP represents advertisers that buy inventory. They are opposite sides of the same marketplace.

### Do small publishers need an SSP?

Not always. A small publisher with direct sales may not need a separate SSP. Compare the demand access, operating work, integration needs, and fees with the publisher's current setup.

### How do you choose a supply-side platform?

Start with your inventory and required demand partners. Check ad-server integrations, reporting, commercial terms, and what a controlled test would require before committing.

### How do you measure SSP success?

Track revenue, eCPM, fill rate, viewability, demand-partner performance, and user experience. Confirm metric definitions and review changes alongside auction and inventory conditions.

## Sources

- [Google Ad Manager: Introduction to Open Bidding](https://support.google.com/admanager/answer/7128453?hl=en) — third-party SSP participation, auction setup, reporting, and Google-specific implementation (checked 2026-12-23)
- [IAB Tech Lab: OpenRTB](https://iabtechlab.com/standards/openrtb/) — RTB overview and links to version history (checked 2026-12-23)
- [IAB Tech Lab: OpenRTB 2.x repository](https://github.com/InteractiveAdvertisingBureau/openrtb2.x) — specification and release history (checked 2026-12-23)
- [Prebid: Introduction to Prebid](https://docs.prebid.org/overview/intro.html) — header-bidding workflow and ad-server role (checked 2026-12-23)
- [MarTech and ad tech: how the categories differ](/blog/martech-vs-adtech/) — related background
- [Detecting ad fraud and invalid traffic](/blog/ad-fraud-invalid-traffic-detection/) — related quality controls

## Editorial note

This is a category explainer, not a vendor comparison or a report of hands-on testing. The auction path and feature names vary by provider. The IAB Tech Lab's OpenRTB page links to 2.x release history and lists its v3.0 document as a March 2022 specification; this draft makes no claim that a particular version is current. Verify version-specific implementation details before adding them. Add `datePublished` only when the page is live.

TODO-VERIFY items:
- Confirm the current OpenRTB version before adding version-specific technical examples.
- Verify a named provider's pricing, integrations, and supported inventory before adding a product-specific claim.
