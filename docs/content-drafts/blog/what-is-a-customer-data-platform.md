---
planned_url: https://www.martech.blog/blog/what-is-a-customer-data-platform/
primary_keyword: customer data platform
secondary_keywords: customer data platform software; cdp customer data platform; customer data management platform; customer database platform; customer data platform examples; customer data platform solutions; customer data experience platform; customer data platform companies
title: Customer Data Platform: What It Is and How It Works
meta_description: A customer data platform unifies customer data from many sources into one profile. Learn what a CDP does, how it differs from CRM, and which teams use it.
h1: Customer Data Platform: What It Is and How It Works
internal_links:
  - /blog/cdp-vs-crm-vs-dmp/ — "Read CDP vs CRM vs DMP comparison"
  - /blog/customer-data-management/ — "Read customer data management guide"
  - /blog/first-party-and-zero-party-data/ — "Read first-party and zero-party data guide"
  - /blog/customer-identity-resolution/ — "Read customer identity resolution guide"
  - /blog/reverse-etl-and-data-clean-rooms/ — "Read reverse ETL and data clean rooms guide"
  - /blog/what-is-crm/ — "Read CRM fundamentals"
overlap_risks: /blog/cdp-vs-crm-vs-dmp compares CDP against CRM and DMP. This page defines what a CDP is, how it works, and which teams use it. /blog/customer-data-management covers data management broadly. /blog/customer-identity-resolution covers identity stitching specifically. Link between them rather than duplicating.
sources_checked:
  - https://www.segment.com — Segment CDP documentation (not opened)
  - https://www.salesforce.com — Salesforce CDP (not opened)
  - https://www.gartner.com — Gartner CDP definition (not opened)
  - https://en.wikipedia.org — Customer data platform (not opened)
  - https://www.hightouch.com — Hightouch CDP (not opened)
---

# Customer Data Platform: What It Is and How It Works

A customer data platform (CDP) is software that collects customer data from many sources, unifies it into individual customer profiles, and makes those profiles available to other systems. It is built for marketing, growth, and product teams that need a complete view of each customer across channels.

Unlike a CRM, which is built for sales and account management, a CDP is built for activation. It takes data from your website, mobile app, email platform, advertising tools, and offline systems, stitches it together into one profile per customer, and sends that profile to the tools your teams use every day.

This page explains what a CDP does, how it works, how it differs from a CRM and a DMP, which teams use it, and what to consider before buying one.

## What does a customer data platform do?

A CDP performs four core functions: collect, unify, segment, and activate.

Collect: A CDP ingests data from many sources through APIs, SDKs, and event tracking. These sources include your website, mobile app, email platform, advertising platforms, CRM, support system, and offline systems such as point-of-sale or call centers. The data includes events (page views, clicks, purchases), attributes (email, phone, location), and identifiers (email address, device ID, cookie ID).

Unify: The CDP stitches data from different sources into a single customer profile. It uses identity resolution to match records that belong to the same person, even when they arrive under different identifiers. For example, an email address from a newsletter signup and a device ID from a mobile app can be matched to one profile if the CDP can prove they belong to the same person.

Segment: Marketers create audiences in the CDP based on profile attributes and behaviors. Examples: customers who bought in the last 30 days, users who abandoned a cart, high-value customers in a specific region, or people who opened an email but did not convert.

Activate: The CDP sends profiles and audience lists to downstream tools. An email platform receives a list for a campaign. An advertising platform receives a list for retargeting. A personalization tool receives profile attributes to customize a website experience.


## How does a CDP differ from a CRM?

A CRM and a CDP store customer data, but they are built for different jobs. A CRM is a system of record for sales and account management. It tracks deals, contacts, and sales activity. A CDP is a system of activation for marketing and growth. It unifies behavioral data and sends it to engagement tools.

A sales rep uses a CRM to log a call, update a deal stage, and forecast revenue. A marketer uses a CDP to build an audience of cart abandoners and send them a discount code. The CRM knows who the decision maker is and what the contract value is. The CDP knows what pages the customer visited, which emails they opened, and which ads they clicked.

The two systems complement each other. The CRM holds the sales relationship. The CDP holds the behavioral relationship. When integrated, the CDP can enrich the CRM with behavioral data, and the CRM can enrich the CDP with deal and account data.


## How does a CDP differ from a DMP?

A data management platform (DMP) and a CDP both collect audience data, but they differ in identity, purpose, and data lifespan.

A DMP works primarily with anonymous and pseudonymous data: cookies, device IDs, and IP addresses. It is built for advertising. It builds audiences for ad targeting and sends them to ad platforms. DMP data is short-lived; cookies expire, and profiles are often refreshed every 30 to 90 days.

A CDP works primarily with known customer data: email addresses, phone numbers, and logged-in user IDs. It is built for marketing, growth, and product teams. It builds persistent customer profiles that last as long as the customer relationship. CDP data is used for email, personalization, customer service, and product decisions, not just ads.

A DMP answers: which anonymous users should see this ad? A CDP answers: which known customers should receive this email, and what should it say?


## Which teams use a CDP?

Marketing is the primary user of a CDP. Marketers build audiences, run campaigns, and measure results. They use the CDP to send the right message to the right customer on the right channel.

Growth teams use a CDP to run experiments, personalize onboarding, and win back at-risk customers. They use behavioral data to identify which actions lead to retention and which lead to churn.

Product teams use a CDP to understand how customers use the product. They use feature adoption data to prioritize roadmap items and identify power customers.

Customer success uses a CDP to see a customer's full history: purchases, support tickets, product usage, and email engagement. This context helps them manage renewals and expansion.

Data teams use a CDP to centralize customer data and reduce the engineering burden of building custom integrations. Instead of writing code to send data to every tool, they configure the CDP once and let it distribute data downstream.


## What data does a CDP collect?

A CDP collects three types of data: first-party, second-party, and third-party.

First-party data is data you collect directly from your customers: website visits, app events, email opens, purchases, support tickets, and survey responses. This is the most valuable data because you own it and it is accurate.

Second-party data is another company's first-party data shared with you: partner data, co-marketing data, or data from a data marketplace. It is useful when you want to reach customers who are similar to yours but do not yet know your brand.

Third-party data is data aggregated by external providers: demographic, firmographic, and intent data from data brokers. It is increasingly limited by privacy regulations and browser restrictions on cookies.

A CDP focuses primarily on first-party data because it is the most reliable and the least restricted by privacy rules. Second- and third-party data can supplement it, but they should not be the foundation.


## How does identity resolution work in a CDP?

Identity resolution is the process of matching data records that belong to the same person across different sources. It is the core technical function of a CDP, and it is what separates a CDP from a simple data warehouse.

Identity resolution works in two ways: deterministic and probabilistic.

Deterministic matching uses exact identifiers: email address, phone number, or logged-in user ID. If two records share the same email address, they are matched to the same profile. This is accurate but limited to cases where you have a known identifier.

Probabilistic matching uses signals such as device ID, IP address, browser fingerprint, and location to estimate whether records belong to the same person. It is less accurate but works when you do not have an exact identifier. Most CDPs use a combination of both methods.

For example, a customer signs up for a newsletter with their email address. Later, they visit your website on their phone without logging in. The CDP matches the phone visit to the email signup using device ID and behavioral signals, creating one unified profile.

Identity resolution requires a privacy-compliant approach. You need customer consent to track and match their data, and you need to honor deletion requests under GDPR and CCPA.


## What are common CDP use cases?

Here are five common CDP use cases with concrete examples.

Use case 1: Cart abandonment email. A customer adds items to their cart but does not complete the purchase. The CDP captures the cart abandonment event, matches it to the customer's profile, and sends the email address to your email platform. The customer receives a discount code within an hour.

Use case 2: Lookalike advertising. A marketer creates an audience of high-value customers in the CDP. The CDP sends that audience to an advertising platform as a custom audience. The platform finds similar users and serves them ads.

Use case 3: Website personalization. A returning customer visits your homepage. The CDP recognizes them from their profile, sees they previously browsed running shoes, and tells your personalization tool to feature running gear on the homepage.

Use case 4: Churn prediction. A product team uses the CDP to identify customers whose usage has dropped by 50 percent over two weeks. The CDP sends that list to customer success, who reaches out with an offer to help.

Use case 5: Cross-sell campaign. A marketer creates an audience of customers who bought product A but not product B. The CDP sends that list to the email platform, which sends a targeted cross-sell offer.


## What are the benefits of using a CDP?

A CDP delivers three main benefits: a complete customer view, faster campaign execution, and reduced engineering burden.

A complete customer view means every team sees the same profile. Marketing knows what support tickets a customer has filed. Support knows what emails a customer has opened. Sales knows what product features a customer uses. This consistency prevents fragmented customer experiences.

Faster campaign execution means marketers can build and launch audiences without waiting for engineering. Instead of requesting a SQL query and waiting days for results, a marketer creates a segment in the CDP UI and activates it immediately.

Reduced engineering burden means data teams do not need to build custom integrations for every downstream tool. They configure the CDP once, and it distributes data to email, advertising, personalization, and analytics platforms.

## What are the limitations of a CDP?

A CDP is not a solution for every data problem. It has limitations you should understand before buying.

A CDP does not fix bad data. If your source systems contain duplicates, missing fields, or inconsistent naming, the CDP will propagate those problems. You need data quality processes before and alongside CDP implementation.

A CDP does not replace a CRM or a help desk. It does not track deals, manage support tickets, or log sales calls. It complements those systems by adding behavioral data and audience activation.

A CDP requires ongoing maintenance. Sources change, schemas evolve, and privacy regulations update. You need someone to own the CDP configuration and keep it current.

A CDP can be expensive. Licensing costs, implementation fees, and ongoing staff time add up. You should evaluate whether the benefits justify the cost for your business size and data maturity.


| Factor | CRM | CDP | DMP |
|--------|-----|-----|-----|
| Primary user | Sales, account management | Marketing, growth, product | Advertising, media buying |
| Core data | Contact records, deals | Customer profiles, behaviors | Anonymous audiences, cookies |
| Main output | Pipeline, forecasts | Audiences, profiles | Ad segments |
| Identity | Known (email, phone) | Known (email, phone, ID) | Anonymous (cookie, device ID) |
| Data lifespan | Long-term | Long-term | Short-term (30-90 days) |
| Channels | Email, phone, meetings | Email, push, SMS, in-app, ads | Ads only |

## How do you choose a CDP?

Start with your use cases. If you only need to send email campaigns, a CDP may be more than you need. If you need to unify data from ten sources and activate it across five channels, a CDP is worth considering.

Evaluate data sources. The CDP should connect to the tools you already use: your website, mobile app, email platform, CRM, advertising platforms, and analytics. Ask vendors for a list of pre-built connectors.

Evaluate identity resolution. Ask how the CDP matches records across sources. Does it use deterministic matching, probabilistic matching, or both? What identifiers does it support? How does it handle consent and privacy?

Evaluate activation destinations. The CDP should send data to the tools your teams use: email platform, advertising platform, personalization tool, and data warehouse. Ask which destinations are pre-built and which require custom engineering.

Evaluate cost and complexity. Consider licensing, implementation, and ongoing staff time. A CDP requires someone to own configuration, maintain connectors, and update schemas. Make sure you have that person before you buy.

## How do you implement a CDP?

Phase 1: Define use cases. Pick two or three high-value use cases: cart abandonment emails, lookalike advertising, or website personalization. Do not try to do everything at once.

Phase 2: Map data sources. List every system that holds customer data: website, app, email, CRM, support, advertising, offline. Identify the identifiers in each system: email, device ID, cookie, user ID.

Phase 3: Set up identity resolution. Configure deterministic matching on email and user ID. Configure probabilistic matching on device ID and IP address if needed. Test with a sample of records.

Phase 4: Build audiences. Create segments based on attributes and behaviors. Test that segments populate correctly and update in real time.

Phase 5: Connect activation destinations. Send audience lists to your email platform, advertising platform, and personalization tool. Verify that data arrives and campaigns work.

Phase 6: Govern and maintain. Assign a CDP owner. Review data quality quarterly. Update connectors as sources change. Honor privacy requests and consent changes.

## How does cart abandonment work with a CDP?

An online retailer sells home goods. A customer browses three coffee makers, adds one to their cart, and leaves without buying. Without a CDP, this data lives in separate systems: the website records the browse, the ecommerce platform records the cart, and the email platform holds the customer's address. No one connects them.

With a CDP, the flow works like this:

1. The customer views coffee maker pages on the website. The CDP captures these page view events through its website tracking code.
2. The customer adds a coffee maker to their cart. The CDP captures the cart event through its ecommerce integration.
3. The customer leaves without checking out. The CDP recognizes the cart abandonment event.
4. The CDP matches the website visitor to an existing customer profile using the email address from a past purchase. Identity resolution creates one unified profile.
5. The CDP adds the customer to a "cart abandonment" segment automatically.
6. The CDP sends the segment to the email platform. The customer receives a cart abandonment email with a 10 percent discount code within 30 minutes.
7. The customer returns, completes the purchase, and the CDP updates the profile with the order data.
8. The CDP removes the customer from the cart abandonment segment and adds them to a "recent purchaser" segment, preventing further abandonment emails.

This example shows how a CDP connects data across systems, resolves identity, builds an audience, and activates it, all without manual data transfers or custom code.


## How do CDPs handle privacy and compliance?

A CDP stores personal data, so privacy and compliance are central to how it works. You must handle customer data in line with GDPR, CCPA, and other applicable regulations.

Consent management: A CDP should respect customer consent preferences. If a customer opts out of marketing, the CDP should stop including them in marketing audiences. If a customer opts in to analytics, the CDP should include them in behavioral tracking. Consent status should be stored as a profile attribute and honored across all activation destinations.

Data subject rights: Under GDPR and CCPA, customers have the right to access, correct, and delete their data. A CDP should support data subject access requests: you can export a customer's profile, correct inaccurate fields, and delete the profile when requested. Deletion should propagate to downstream tools where possible.

Data minimization: Collect only the data you need. A CDP makes it easy to collect everything, but you should limit collection to data that serves a clear purpose. Unnecessary data increases privacy risk and storage cost.

Data retention: Define how long you keep customer data. A CDP should allow you to set retention policies and automatically delete profiles that exceed them.


## Frequently asked questions

### What is the difference between a CDP and a CRM?

A CRM tracks sales activity, deals, and customer relationships for sales and account management teams. A CDP unifies customer data from many sources and activates it for marketing, growth, and product teams. The CRM knows who the decision maker is and what the contract value is. The CDP knows what pages the customer visited and which emails they opened.

### What is the difference between a CDP and a DMP?

A DMP works primarily with anonymous cookie and device data for advertising. It builds short-lived audiences for ad targeting. A CDP works primarily with known customer data such as email and phone numbers. It builds persistent customer profiles for email, personalization, and customer service.

### Does a CDP replace a data warehouse?

No. A data warehouse stores and analyzes large volumes of structured data. A CDP focuses on customer profiles and activation. Many companies use both: the warehouse stores raw data, and the CDP builds customer profiles from that data and sends them to engagement tools.

### Do I need engineering resources to run a CDP?

Yes. A CDP requires someone to configure connectors, maintain identity resolution rules, update schemas, and monitor data quality. You do not need a large team, but you do need a dedicated owner.

### Can a small business use a CDP?

A CDP is most valuable for businesses with multiple data sources and significant customer volume. A small business with one website and a simple email list may not need a CDP. As data sources and customer volume grow, a CDP becomes more valuable.

### How does a CDP handle privacy?

A CDP should support consent management, data subject access requests, and data retention policies. It should respect customer opt-outs and propagate deletion requests to downstream tools where possible.

### What data sources does a CDP connect to?

A CDP connects to websites, mobile apps, email platforms, CRMs, advertising platforms, support systems, and offline systems such as point-of-sale or call centers. It uses APIs, SDKs, and event tracking to collect data.

## Sources

- https://www.segment.com — Segment CDP documentation (not opened)
- https://www.salesforce.com — Salesforce CDP (not opened)
- https://www.gartner.com — Gartner CDP definition (not opened)
- https://en.wikipedia.org — Customer data platform (not opened)
- https://www.hightouch.com — Hightouch CDP (not opened)
- /blog/cdp-vs-crm-vs-dmp/ — CDP vs CRM vs DMP comparison (existing)
- /blog/customer-data-management/ — Customer data management guide (existing)
- /blog/first-party-and-zero-party-data/ — First-party and zero-party data guide (existing)
- /blog/customer-identity-resolution/ — Customer identity resolution guide (existing)
- /blog/reverse-etl-and-data-clean-rooms/ — Reverse ETL and data clean rooms guide (existing)
- /blog/what-is-crm/ — CRM fundamentals (existing)

## Editorial note

**Publication hold:** Sources were not opened, and the draft overstates identity accuracy, universal product features, tracking permissions, legal requirements, and marketing outcomes. Profiles may be incomplete or incorrect; email addresses and device signals do not prove identity. The cart example assumes unverified recognition, consent, timing, and delivery. Rewrite and verify before conversion.

TODO-VERIFY items:
- Segment CDP collection, unification, segmentation, and activation capabilities | https://www.segment.com
- Salesforce CDP and CRM capabilities and how they differ | https://www.salesforce.com
- Gartner definitions of CDP and DMP and how they differ | https://www.gartner.com
- Customer data platform definition and use cases | https://en.wikipedia.org
- Hightouch CDP data collection and activation capabilities | https://www.hightouch.com
- Segment CDP cart abandonment and audience activation capabilities | https://www.segment.com
- Customer data platform privacy and compliance considerations | https://en.wikipedia.org

TODO-EXPERIENCE items:
- Set up a CDP trial account and connect a website data source
- Build an audience segment and activate it to an email platform
- Test identity resolution with deterministic and probabilistic matching

Overlap risks:
- /blog/cdp-vs-crm-vs-dmp compares CDP against CRM and DMP. This page defines what a CDP is, how it works, and which teams use it. Link between them rather than duplicating.
- /blog/customer-data-management covers data management broadly. This page focuses specifically on CDP software. Link between them.
- /blog/customer-identity-resolution covers identity stitching specifically. This page covers identity resolution as one CDP function. Link between them.
- /blog/reverse-etl-and-data-clean-rooms covers data activation infrastructure. This page covers CDP activation as one use case. Link between them.

Open questions:
- Should this page include a CDP vendor evaluation checklist?
- Should a separate page cover CDP implementation for B2B versus B2C businesses?

Moved TODO items from body:

- TODO-VERIFY: https://www.segment.com` — confirm Segment CDP collection, unification, segmentation, and activation capabilities.
- TODO-VERIFY: https://www.salesforce.com` — confirm Salesforce CDP and CRM capabilities and how they differ.
- TODO-VERIFY: https://www.gartner.com` — confirm Gartner definitions of CDP and DMP and how they differ.
- TODO-VERIFY: https://en.wikipedia.org` — confirm customer data platform definition and use cases.
- TODO-VERIFY: https://www.hightouch.com` — confirm Hightouch CDP data collection and activation capabilities.
- TODO-VERIFY: https://www.segment.com` — confirm Segment CDP identity resolution methods and privacy controls.
- TODO-VERIFY: https://www.gartner.com` — confirm CDP use cases and market adoption patterns.
- TODO-VERIFY: https://www.hightouch.com` — confirm CDP pricing models and implementation complexity.
- TODO-VERIFY: https://www.segment.com` — confirm Segment CDP cart abandonment and audience activation capabilities.
- TODO-VERIFY: https://en.wikipedia.org` — confirm customer data platform privacy and compliance considerations.
