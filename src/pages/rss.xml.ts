import type { APIRoute } from "astro";
import sitemap from "../../public/sitemap.xml?raw";
import { faqCategories, faqs, getVisibleCategories } from "../data/faqs";
import { getDraftPreviews } from "../lib/draft-previews";

const siteUrl = "https://martech.blog";
const faqPosts = [
  {
    title: "MarTech FAQs: Marketing Technology Questions and Answers",
    description: "Find answers to marketing technology questions covering CRM, automation, analytics, attribution, customer data, advertising, AI, and marketing software.",
    path: "/faqs/",
    category: "FAQs"
  },
  ...getVisibleCategories(faqCategories, faqs, false).map((category) => ({
    title: `${category.name} FAQs: Questions and Answers`,
    description: category.description,
    path: `/faqs/${category.slug}/`,
    category: "FAQs"
  }))
];

const posts: { title: string; description: string; path: string; category?: string }[] = [
  { title: "ABM Platforms: Demandbase, AdRoll and HubSpot Compared", description: "Compare Demandbase, AdRoll, HubSpot and Metadata for account-based marketing. Check account matching, CRM workflows and media costs.", path: "/best-tools/abm-platforms/" },
  { title: "Client Management Software: Moxie vs. Dubsado Pricing", description: "Compare Moxie, Dubsado and HoneyBook for service businesses. Check proposals, client access and the cost of the plans you need.", path: "/best-tools/client-management-software/" },
  { title: "Consent Management Platforms: Cookiebot vs. Osano Pricing", description: "Compare Cookiebot, Osano and OneTrust by consent controls, domain limits and pricing. Test tag behavior before choosing a platform.", path: "/best-tools/consent-management-platforms/" },
  { title: "Contact Management Software: Copper vs. Zoho CRM Tools", description: "Compare Copper, BIGContacts and Zoho CRM for shared contact records. Check follow-ups, user permissions, contact limits and costs.", path: "/best-tools/contact-management-software/" },
  { title: "Best Content Marketing Software (2027): HubSpot & Semrush", description: "Compare HubSpot, Contentful and Semrush for publishing, search research and team workflows. Check seat costs and approval controls.", path: "/best-tools/content-marketing-software/" },
  { title: "CRM for Accountants: Compare Canopy, Karbon and Moxie", description: "Compare Canopy, Karbon and Moxie for accounting client work. Check portals, recurring tasks, integrations and the cost per user.", path: "/best-tools/crm-for-accountants/" },
  { title: "Manufacturing CRM Software: Salesforce vs. Dynamics 365", description: "Compare Salesforce, Dynamics 365 Sales and Flowlu for manufacturing workflows. Check ERP handoffs, partner access and total costs.", path: "/best-tools/crm-for-manufacturing/" },
  { title: "CRM for Marketing Agencies: HighLevel vs. Copper Pricing", description: "Compare HighLevel, Copper, ActiveCampaign and Moxie for agency workflows. Check client access, sales handoffs and usage charges.", path: "/best-tools/crm-for-marketing-agencies/" },
  { title: "CRM With Project Management: Flowlu vs. Copper Pricing", description: "Compare Flowlu, Copper and Moxie for project handoffs and client access. Check seat and project limits before choosing a plan.", path: "/best-tools/crm-with-project-management/" },
  { title: "Best A/B Testing Software: Convert, Optimizely & GrowthBook", description: "Compare Convert, Optimizely and GrowthBook by experiment setup, pricing and traffic limits. Check data and reporting needs before buying.", path: "/best-tools/cro-ab-testing-tools/" },
  { title: "Customer Engagement Platforms: Braze vs. Salesforce", description: "Compare Braze, Salesforce and Segment by channels, customer data and pricing. Check message limits and integration costs before buying.", path: "/best-tools/customer-engagement-platforms/" },
  { title: "Ecommerce CRM Software: Klaviyo vs. Omnisend Pricing", description: "Compare Klaviyo, Omnisend and ActiveCampaign for store data and marketing. Check contact-based costs, integrations and consent.", path: "/best-tools/ecommerce-crm/" },
  { title: "Enterprise CRM Software: Salesforce vs. Dynamics Pricing", description: "Compare Salesforce, Dynamics 365 and Zoho CRM for enterprise sales. Check permissions, integrations and the full cost of rollout.", path: "/best-tools/enterprise-crm-software/" },
  { title: "Free CRM Software: HubSpot, Zoho and Salesforce Limits", description: "Compare free CRM plans from HubSpot, Zoho and Salesforce. Check user and record limits, activity requirements and upgrade costs.", path: "/best-tools/free-crm/" },
  { title: "Mobile CRM for Field Sales: HubSpot and Pipedrive Offline", description: "Compare HubSpot, Pipedrive, Freshsales and SPOTIO for field work. Check offline record access, sync behavior and plan eligibility.", path: "/best-tools/mobile-field-sales-crm/" },
  { title: "Sales Forecasting Software: Salesforce vs. HubSpot", description: "Compare Salesforce, HubSpot and Anaplan for sales forecasts. Check pipeline inputs, scenarios, permissions and implementation costs.", path: "/best-tools/sales-forecasting-software/" },
  { title: "Best Sales Management Software: HubSpot, Close & Salesforce", description: "Compare Salesforce, HubSpot and Close for pipeline tracking and forecasts. Check seat costs, calling fees and plan limits before buying.", path: "/best-tools/sales-management-software/" },
  { title: "Sales Territory Mapping Software: Badger vs. Maptive", description: "Compare Badger Maps, Maptive and SPOTIO for territory design, field visits and routing. Check CRM links and user limits before buying.", path: "/best-tools/sales-territory-mapping-software/" },
  { title: "Social Media Management Tools: Buffer and Sprout Pricing", description: "Compare Buffer, Sprout Social, Hootsuite, Later and Agorapulse. Check publishing, inbox access, approvals and per-seat or channel costs.", path: "/best-tools/social-media-management-tools/" },
  { title: "Webinar Platforms: Zoom, Demio & Livestorm Pricing", description: "Compare Zoom, Demio and Livestorm by room capacity, attendee credits and plan costs. Check host and replay limits before you buy.", path: "/best-tools/webinar-platforms/" },
  { title: "AI Shopping Agents: Product Data, Feeds and Measurement", description: "AI shopping agents can help shoppers find products. Review catalog accuracy, product feeds, page access and how to measure referred traffic.", path: "/blog/ai-shopping-agents-marketing/" },
  { title: "ChatGPT Ads vs. Google Ads: Eligibility and Measurement", description: "ChatGPT Ads and Google Ads differ in availability and placements. Compare campaign controls, budgets and measurement before a test.", path: "/blog/chatgpt-ads-vs-google-ads/" },
  { title: "CRM Analytics: Pipeline, Win Rates and Forecast Reports", description: "CRM analytics turns customer and sales records into useful measures. Explore pipeline value, win rates, forecasts and data quality.", path: "/blog/crm-analytics/" },
  { title: "CRM Examples: 10 Customer Workflows and Handoff Checks", description: "Explore 10 hypothetical CRM workflows, from sales follow-up to onboarding and renewals. Map records, owners and handoff checks.", path: "/blog/crm-examples/" },
  { title: "CRM Integration: Field Mapping, Sync Testing and Recovery", description: "CRM integration moves data or triggers actions between systems. Map field ownership, test sync failures and plan monitoring and recovery.", path: "/blog/crm-integration/" },
  { title: "CRM Manager Role: Responsibilities, Skills and Hiring", description: "A CRM manager coordinates customer records, workflows and users. Explore responsibilities, useful skills and questions for hiring.", path: "/blog/crm-manager-role/" },
  { title: "CRM Migration Checklist: Data Mapping and Cutover Plan", description: "A CRM migration moves customer records and workflows to a new system. Map fields, test relationships and plan cutover and rollback.", path: "/blog/crm-migration/" },
  { title: "CRM Process: Customer Stages, Handoffs and Ownership", description: "A CRM process guides customer work from first contact to renewal. Define stages, assign owners and measure handoffs between teams.", path: "/blog/crm-process/" },
  { title: "CRM Strategy: Set Goals, Data Ownership and Metrics", description: "A CRM strategy connects customer goals to people, processes and data. Define ownership, choose metrics and build a practical plan.", path: "/blog/crm-strategy/" },
  { title: "CRM Workflow Automation: Triggers, Testing and Recovery", description: "CRM automation uses events and rules to support customer work. Define triggers, test exceptions and monitor failures after launch.", path: "/blog/crm-workflow-automation/" },
  { title: "Ideal Customer Profile Scoring: Criteria and a Worked Rubric", description: "ICP scoring assesses how closely an account fits chosen criteria. Build a rubric, handle missing data and test it with sales and marketing.", path: "/blog/ideal-customer-profile-scoring/" },
  { title: "MarTech Budget 2027: Forecast Costs, Usage and Renewals", description: "Build a 2027 MarTech budget around contracts and capacity. Forecast usage, review renewals and document assumptions for finance.", path: "/blog/martech-budget-2027/" },
  { title: "Types of CRM: Operational, Analytical and Collaborative", description: "CRM capabilities are often grouped as operational, analytical or collaborative. Compare their roles, overlap and evaluation questions.", path: "/blog/types-of-crm/" },
  { title: "What Is a Customer Data Platform? Profiles and Uses", description: "A customer data platform brings customer data together for other systems to use. Explore identity matching, governance and CRM differences.", path: "/blog/what-is-a-customer-data-platform/" },
  { title: "What Is Marketing Operations? Roles, Workflows and Metrics", description: "Marketing operations organizes the people, processes, data and tools that support marketing. Explore roles, handoffs and reporting.", path: "/blog/what-is-marketing-operations/" },
  { title: "CRM Benefits: Shared Records, Follow-Ups and Reporting", description: "CRM benefits can include shared records and clearer follow-up. Explore pipeline visibility, team handoffs and the limits of CRM data.", path: "/blog/crm-benefits/" },
  { title: "CRM Database Management: Records, Access and Quality", description: "A CRM database organizes customer records for sales and service. Plan field relationships, access controls and ongoing data quality.", path: "/blog/crm-database-guide/" },
  { title: "Customer Data Management: Data Quality and Governance", description: "Customer data management covers collecting, organizing and protecting records. Assign owners, maintain quality and review access.", path: "/blog/customer-data-management/" },
  { title: "Email Automation Workflows: Triggers, Examples and Review", description: "Email automation sends messages when defined conditions are met. Plan welcome and follow-up sequences, then review timing and results.", path: "/blog/email-automation-workflows/" },
  { title: "Marketing Automation Implementation: A Campaign Guide", description: "Plan marketing automation campaigns with practical workflows, implementation steps, consent checks, and measurement.", path: "/blog/marketing-automation-guide/" },
  { title: "Marketing Software Comparisons: Pricing and Trade-Offs", description: "Compare marketing platforms side by side, including HubSpot, Salesforce, Semrush and Ahrefs. Review pricing and workflow trade-offs.", path: "/comparisons/" },
  { title: "ActiveCampaign Alternatives (2027): Email Plan Limits", description: "Compare ActiveCampaign alternatives Mailchimp, Klaviyo and Brevo by automation, audience limits and costs before moving your email list.", path: "/comparisons/activecampaign-alternatives/" },
  { title: "ActiveCampaign vs. Mailchimp (2027): Contact and Flow Limits", description: "ActiveCampaign suits teams needing deeper flows; Mailchimp suits simpler campaigns. Compare free plans, contact counts and automation limits.", path: "/comparisons/activecampaign-vs-mailchimp/" },
  { title: "Ahrefs vs. Moz (2027): Backlink Data and Plan Limits", description: "Ahrefs suits teams researching keywords and links; Moz Pro suits teams comparing tracked sites and crawls. Check users and plan limits.", path: "/comparisons/ahrefs-vs-moz/" },
  { title: "Amperity vs. Segment (2027): Identity and Data Models", description: "Amperity suits teams connecting fragmented records; Segment suits event-led customer data teams. Compare identity, data flow and pricing.", path: "/comparisons/amperity-vs-segment/" },
  { title: "Close vs. Pipedrive (2027): Calling and Pipeline Costs", description: "Close suits outbound teams making frequent calls; Pipedrive suits pipeline-led sales teams. Compare calling fees, seats and automation.", path: "/comparisons/close-vs-pipedrive/" },
  { title: "CRM vs. Help Desk (2027): Sales Records and Tickets", description: "A CRM helps sales teams manage relationships; a help desk helps support teams resolve requests. Compare records, workflows and handoffs.", path: "/comparisons/crm-vs-help-desk/" },
  { title: "Customer Engagement Platform vs. CRM (2027): Data and Sales", description: "A CRM helps sales teams manage accounts; a customer engagement platform coordinates journeys. Compare data, channels and handoffs.", path: "/comparisons/customer-engagement-platform-vs-crm/" },
  { title: "GA4 vs. Adobe Analytics (2027): Reporting and Data Costs", description: "GA4 suits teams using Google analytics tools; Adobe Analytics suits teams needing configurable reports. Compare exports and ownership.", path: "/comparisons/ga4-vs-adobe-analytics/" },
  { title: "GA4 vs. Matomo (2027): Data Hosting and Team Costs", description: "GA4 suits teams using Google-hosted analytics; Matomo suits teams considering self-hosting. Compare data access, reporting and upkeep.", path: "/comparisons/ga4-vs-matomo/" },
  { title: "HubSpot Alternatives (2027): CRM Seats and Automation", description: "Compare HubSpot alternatives Salesforce, Pipedrive and Zoho CRM by sales workflow, seats and setup before moving customer records.", path: "/comparisons/hubspot-alternatives/" },
  { title: "HubSpot vs. Marketo (2027): CRM and Nurture Workflows", description: "HubSpot suits teams connecting CRM and marketing; Marketo suits complex B2B nurture teams. Compare setup, governance and plan costs.", path: "/comparisons/hubspot-vs-marketo/" },
  { title: "Klaviyo vs. Omnisend (2027): SMS and Push Differences", description: "Klaviyo suits stores evaluating mobile app push; Omnisend suits teams needing web push. Compare SMS, contact limits and migration.", path: "/comparisons/klaviyo-vs-omnisend/" },
  { title: "LiveRamp Alternatives (2027): Identity and Activation", description: "Compare LiveRamp alternatives Amperity, Segment and Hightouch by identity workflows and destinations. Check partner access before switching.", path: "/comparisons/liveramp-alternatives/" },
  { title: "Mailchimp Alternatives (2027): Contact and Send Limits", description: "Compare Mailchimp alternatives Brevo, Klaviyo and ActiveCampaign by contacts, automation and sending costs before migrating your list.", path: "/comparisons/mailchimp-alternatives/" },
  { title: "Mailchimp vs. Brevo (2027): Free Plans and Send Limits", description: "Mailchimp suits smaller lists; Brevo suits teams weighing stored contacts against daily sends. Compare free limits and paid plan costs.", path: "/comparisons/mailchimp-vs-brevo/" },
  { title: "Mailchimp vs. Klaviyo (2027): Contact Billing and SMS", description: "Mailchimp suits teams managing email audiences; Klaviyo suits stores using customer profiles. Compare billing definitions, flows and SMS.", path: "/comparisons/mailchimp-vs-klaviyo/" },
  { title: "Pipedrive Alternatives (2027): Calling and CRM Costs", description: "Compare Pipedrive alternatives Close, Freshsales and HubSpot for calling, pipelines and sales handoffs. Check seat and usage costs.", path: "/comparisons/pipedrive-alternatives/" },
  { title: "Pipedrive vs. HubSpot (2027): Pipeline and CRM Costs", description: "Pipedrive suits pipeline-led sales teams; HubSpot suits teams connecting sales and marketing. Compare seats, add-ons and handoffs.", path: "/comparisons/pipedrive-vs-hubspot/" },
  { title: "Segment Alternatives (2027): Warehouse and CDP Choices", description: "Compare Segment with RudderStack, Hightouch and Amperity for data pipelines, warehouse activation and identity before switching tools.", path: "/comparisons/segment-alternatives/" },
  { title: "Segment vs. mParticle (2027): CDP Data and Pricing", description: "Segment suits teams evaluating event pipelines and profiles; mParticle suits teams assessing customer data inputs. Compare plan scopes.", path: "/comparisons/segment-vs-mparticle/" },
  { title: "Segment vs. RudderStack (2027): Data and CDP Costs", description: "Segment suits teams evaluating event pipelines and profiles; RudderStack suits warehouse-focused teams. Compare limits and data flows.", path: "/comparisons/segment-vs-rudderstack/" },
  { title: "Salesforce Marketing Cloud Alternatives (2027): 4 Top Picks", description: "Compare Salesforce Marketing Cloud alternatives Braze, Marketo and HubSpot by journeys, data and migration work before switching.", path: "/comparisons/salesforce-marketing-cloud-alternatives/" },
  { title: "Semrush Alternatives (2027): SEO Data and Plan Limits", description: "Compare Semrush alternatives Ahrefs, Moz Pro and Search Console for keyword data, backlinks and site audits. Check seats and usage caps.", path: "/comparisons/semrush-alternatives/" },
  { title: "Semrush vs. Moz (2027): Keyword Data and Plan Limits", description: "Semrush suits teams tracking keywords daily; Moz Pro suits teams weighing crawl capacity. Compare seats, data and pricing before buying.", path: "/comparisons/semrush-vs-moz/" },
  { title: "Systeme.io vs. ClickFunnels (2027): Funnel and Email Costs", description: "Systeme.io suits small teams starting free; ClickFunnels suits teams comparing higher entry allowances. Check funnel and email limits.", path: "/comparisons/systeme-io-vs-clickfunnels/" },
  { title: "Zoho CRM vs. HubSpot (2027): Free Plans and CRM Costs", description: "Zoho CRM suits teams comparing user roles and editions; HubSpot suits teams connecting sales and marketing. Check free tiers and seats.", path: "/comparisons/zoho-crm-vs-hubspot/" },
  { title: "Marketing Software Reviews: Pricing, Strengths and Limits", description: "Explore independent reviews of CRM, email, analytics and marketing tools. Compare pricing, capabilities and limitations before buying.", path: "/reviews/" },
  { title: "monday.com Review (2027): Work Plans and Seat Limits", description: "monday.com suits teams organizing projects; its free plan has two seats and three boards, while paid costs depend on seats and features.", path: "/reviews/monday-com/" },
  { title: "Webflow Review (2027): CMS Plans and Workspace Costs", description: "Webflow suits teams building CMS sites; Basic is $15/month annually but excludes CMS items. Check workspace seats and site-plan limits.", path: "/reviews/webflow/" },
  { title: "Thinkific Review (2027): Course Plans and SCORM Limits", description: "Thinkific suits course creators; Start is $109/month or $82/month annually, while SCORM is listed under Plus. Check the full quote.", path: "/reviews/thinkific/" },
  { title: "ElevenLabs Review (2027): Voice Credits and Licensing", description: "ElevenLabs suits teams creating voice content; Starter is $6/month for 30,000 credits, while the free tier lacks a commercial license.", path: "/reviews/elevenlabs/" },
  { title: "Ahrefs Review (2027): Backlink Data and Credit Limits", description: "Ahrefs supports keyword and backlink research; Starter is $29/month, but credits and extra-user costs can constrain teams. Check limits.", path: "/reviews/ahrefs/" },
  { title: "Brevo Review (2027): Email Sending and Contact Limits", description: "Brevo suits teams comparing email sends and contacts; Starter begins at $9/month, while the free plan caps daily sends. Check automation.", path: "/reviews/brevo/" },
  { title: "Close CRM Review (2027): Calling and Per-Seat Costs", description: "Close suits outbound sales teams; Solo starts at $9/month annually, while calling and SMS usage can add charges. Compare seat costs.", path: "/reviews/close-crm/" },
  { title: "Kit Review (2027): Creator Email and Free Plan Limits", description: "Kit suits creators building newsletters; its free plan supports 10,000 subscribers, but sending limits need confirmation. Compare plans.", path: "/reviews/kit/" },
  { title: "Klaviyo Review (2027): Email Costs and Profile Limits", description: "Klaviyo suits ecommerce teams; Email starts at $20/month for 500 profiles, and SMS usage costs vary. Check profile and send limits.", path: "/reviews/klaviyo/" },
  { title: "Mailchimp Review (2027): Free Plan and Contact Limits", description: "Mailchimp suits smaller email audiences; its free plan allows 250 contacts, while paid costs vary by audience. Check send and billing limits.", path: "/reviews/mailchimp/" },
  { title: "Adobe Marketo Engage Review (2027): Nurture and Costs", description: "Marketo suits mature B2B nurture teams; pricing requires a quote, and integrations and marketing operations add work. Check API limits.", path: "/reviews/marketo/" },
  { title: "Systeme.io Review (2027): Funnel and Free Plan Limits", description: "Systeme.io suits creators starting a funnel for free; the plan includes 2,000 contacts but limits automation and lifetime sales. Compare tiers.", path: "/reviews/systeme-io/" },
  { title: "Zoho CRM Review (2027): Free Users and Sales Workflows", description: "Zoho CRM suits small sales teams; its free edition supports three users, but record, email and automation limits need checking. Compare plans.", path: "/reviews/zoho-crm/" },
  { title: "Free CRM ROI Calculator: Estimate Your Net CRM Return", description: "Enter your estimated incremental benefit and CRM investment cost to calculate net benefit and ROI for your scenario. No signup required.", path: "/tools/crm-roi-calculator/" },
  { title: "Free Email Marketing ROI Calculator: Estimate Your Return", description: "Enter estimated incremental benefit and email investment cost to calculate net benefit and ROI for your campaign. No signup required.", path: "/tools/email-marketing-roi-calculator/" },
  { title: "Free Marketing Budget Planner: Allocate Your Budget", description: "Enter your total budget and five category shares to calculate an allocation for each category in your plan. No signup required.", path: "/tools/marketing-budget-planner/" },
  { title: "Free MarTech Stack Cost Calculator: Estimate Your Spend", description: "Enter tool counts, base charges and paid seats to estimate monthly and annual stack costs from your inputs. No signup required.", path: "/tools/martech-stack-cost-calculator/" },
  { title: "Free Bulk UTM Builder: Create Campaign Tracking Links", description: "Enter destination URLs and campaign parameters to generate tagged links you can copy or export as a single CSV. No signup required.", path: "/tools/bulk-utm-builder/" },
  { title: "Free Email Subject Line Tester: Preview Text and Width", description: "Enter a subject line and preview text to check sample pixel widths, character counts and an inbox preview. No signup required.", path: "/tools/email-subject-line-preview-checker/" },
  { title: "Free Redirect Mapper: Generate Apache and Nginx Rules", description: "Enter source and destination paths to generate Apache or Nginx 301 rules and check for duplicate sources. No signup required.", path: "/tools/redirect-mapper-generator/" },
  { title: "Free ROAS Calculator: Calculate Return and Break-Even", description: "Enter your ad spend, attributed revenue and gross margin to calculate ROAS, gross profit and break-even ROAS. No signup required.", path: "/tools/roas-break-even-calculator/" },
  { title: "Free SaaS CAC Calculator: Estimate Payback and LTV", description: "Enter acquisition costs, new customers, revenue, margin and churn to estimate CAC, payback and LTV ratios. No signup required.", path: "/tools/saas-cac-payback-ltv-calculator/" },
  { title: "Free Schema Markup Generator: Create JSON-LD Drafts", description: "Choose a schema type and enter page details to generate a JSON-LD draft you can copy and validate before publishing. No signup required.", path: "/tools/schema-markup-generator/" },
  { title: "Free SERP Pixel Checker: Measure Titles and Descriptions", description: "Enter a title and meta description to see sample pixel widths, character counts and an illustrative search preview. No signup required.", path: "/tools/serp-title-meta-pixel-checker/" },
  { title: "Free SPF, DKIM and DMARC Checker: Look Up DNS Records", description: "Enter a sending domain and optional DKIM selector to look up DNS records or draft SPF and DMARC TXT values. No signup required.", path: "/tools/spf-dkim-dmarc-generator/" },
  { title: "Best SEO Software (2027): Semrush, Ahrefs & Moz Compared", description: "Compare Semrush, Ahrefs and Moz for keyword research, site audits and backlinks. Check seats and usage caps before choosing a plan.", path: "/best-tools/seo-software/", category: "Search tools" },
  { title: "Types of Keywords in SEO: Search Intent and Examples", description: "SEO keyword types describe different searches and needs. Compare informational, commercial and transactional terms, then map them to pages.", path: "/blog/types-of-keywords-in-seo/", category: "Search research" },
  { title: "Social Media Campaign Examples: Apple, Spotify and Dove", description: "Study campaigns from Apple, Spotify and Dove to explore participation and sharing. Adapt the ideas and measure outcomes without overclaiming.", path: "/blog/social-media-campaign-examples/", category: "Campaign analysis" },
  { title: "Content Marketing Statistics: What Research Surveys Show", description: "Content marketing surveys report what respondents say, not guaranteed results. Review findings on strategy, formats and measurement.", path: "/blog/content-marketing-statistics/", category: "Marketing research" },
  { title: "B2C Content Marketing Strategy: Questions and Channels", description: "B2C content helps customers choose and use products. Plan answers to buyer questions, pick formats and measure the experience.", path: "/blog/b2c-content-marketing-strategy/", category: "Consumer marketing" },
  { title: "SEO Content Writing: From Search Intent to Publication", description: "SEO content writing answers a searcher's question with useful, clear content. Build a brief, check evidence and review your page before launch.", path: "/blog/seo-content-writing/", category: "Search writing" },
  { title: "Email Content Strategy: Audience, Messages and Frequency", description: "An email content strategy matches useful messages to subscriber needs. Plan message types, sending frequency, accessibility and review.", path: "/blog/email-content-strategy/", category: "Email editorial planning" },
  { title: "Content Engagement Strategy: Reader Tasks and Friction", description: "Content engagement improves when readers can complete useful tasks. Find friction, plan interactions and test changes with relevant measures.", path: "/blog/content-engagement-strategy/", category: "Content experience" },
  { title: "Marketing KPIs: Definitions, Data Quality and Dashboards", description: "Marketing KPIs connect objectives to decisions. Define each measure, check data quality and use a dashboard to guide your next action.", path: "/blog/marketing-kpis/", category: "Marketing measurement" },
  { title: "SEO Project Plan: Priorities, Owners and Launch Checks", description: "An SEO project plan turns findings into assigned work. Set priorities, identify dependencies and test changes before and after release.", path: "/blog/seo-project-plan/", category: "Search operations" },
  { title: "SEO Visibility: How to Measure Impressions and Rankings", description: "SEO visibility describes a site's presence in search results. Compare impressions, clicks and position while accounting for data limits.", path: "/blog/seo-visibility/", category: "Search measurement" },
  { title: "Backlink Building Strategy: Outreach, Relevance and Risks", description: "A backlink strategy gives relevant sites a reason to reference your work. Review existing links, reclaim broken ones and plan outreach.", path: "/blog/backlink-building-strategy/", category: "Search and digital PR" },
  { title: "SEO-Friendly Website Design: Navigation and Launch Checks", description: "SEO-friendly design helps people and crawlers find useful pages. Check site navigation, mobile layouts, URLs and launch behavior.", path: "/blog/seo-friendly-website-design/", category: "Website planning" },
  { title: "SEO vs. SEM: Organic and Paid Search Costs and Timing", description: "SEO improves organic search visibility; paid search buys ad placements. Compare costs, timing, control and how the approaches work together.", path: "/blog/seo-vs-sem/", category: "Search strategy" },
  { title: "How to Choose Keywords for SEO: Intent and Page Mapping", description: "Choose SEO keywords by the questions people ask and the intent behind them. Group related queries, map pages and set priorities.", path: "/blog/how-to-choose-keywords-for-seo/", category: "Search research" },
  { title: "Content Optimization: Audit, Edit and Measure a Page", description: "Content optimization improves an existing page for its readers. Diagnose the answer, check evidence and links, then evaluate the update.", path: "/blog/content-optimization/", category: "Content maintenance" },
  { title: "Content Strategy Agency: Briefs, Deliverables and Costs", description: "A content strategy agency can help research and plan editorial work. Compare briefs, deliverables, agreements and who owns implementation.", path: "/blog/content-strategy-agency/", category: "Content services" },
  { title: "AI Content Marketing: Briefs, Fact-Checking and Review", description: "AI can assist content work, but people still need to verify claims. Plan safe inputs, useful briefs, editorial checks and measurement.", path: "/blog/ai-content-marketing/", category: "Content operations" },
  { title: "Global Content Strategy: Market Selection and Localization", description: "Global content strategy adapts useful information to each market. Choose audiences, assign local reviewers and plan distribution.", path: "/blog/global-content-strategy/", category: "Content strategy" },
  { title: "Content Marketing for Professional Services: Client Evidence", description: "Professional services content can answer client questions and demonstrate expertise. Plan evidence, expert input and a useful next step.", path: "/blog/content-marketing-for-professional-services/", category: "Professional services" },
  { title: "Benefits of Content Marketing: Discovery and Measurement", description: "Useful content can support discovery and customer decisions. Explore potential benefits, required work and ways to assess what happened.", path: "/blog/benefits-of-content-marketing/", category: "Content strategy" },
  { title: "Content Marketing vs. Advertising: Costs and Measurement", description: "Content marketing and advertising can work together or separately. Compare when each fits, the work involved, costs and measurement limits.", path: "/blog/content-marketing-vs-advertising/", category: "Marketing decisions" },
  { title: "Content Marketing vs. Digital Marketing: Key Differences", description: "Content marketing creates useful material; digital marketing spans digital channels. Compare their scope, overlap and measurement.", path: "/blog/content-marketing-vs-digital-marketing/", category: "Marketing strategy" },
  { title: "Content Marketing Campaign: Brief, Assets and Measurement", description: "A content campaign coordinates useful assets around an audience and goal. Plan the brief, distribution, ownership and measurement.", path: "/blog/content-marketing-campaign/", category: "Content campaigns" },
  { title: "Content Marketing Storytelling: Evidence and Editing", description: "Marketing storytelling explains a situation, choices and outcomes. Find useful stories, check evidence and edit without losing context.", path: "/blog/content-marketing-storytelling/", category: "Content creation" },
  { title: "Content Marketing Case Studies: Interviews and Evidence", description: "A useful case study explains a situation and substantiated outcomes. Plan permissions, customer interviews and evidence checks.", path: "/blog/content-marketing-case-studies/", category: "Customer evidence" },
  { title: "Free CRM Cost Calculator: Compare Three-Year Costs", description: "Enter seats, contacts and your CRM quote details to compare year-one and three-year costs across vendors. No signup required.", path: "/tools/crm-cost-calculator/", category: "CRM" },
  { title: "What Is Customer Identity Resolution? Matching and Data", description: "Customer identity resolution links records that may refer to the same person. Explore identifiers, matching quality, privacy and pilot tests.", path: "/blog/customer-identity-resolution/", category: "Customer identity" },
  { title: "Deterministic vs. Probabilistic Identity Resolution", description: "Deterministic matching uses rules; probabilistic matching weighs evidence. Compare thresholds, precision, recall and safeguards.", path: "/blog/deterministic-vs-probabilistic-identity-resolution/", category: "Customer identity" },
  { title: "Identity Resolution Algorithms: Scoring and Match Errors", description: "Identity algorithms compare records and decide which may belong together. Explore candidate selection, scoring and quality checks.", path: "/blog/identity-resolution-algorithms/", category: "Customer identity" },
  { title: "What Is Identity Resolution Technology? Matching and Data", description: "Identity resolution technology links records that may refer to the same entity. Explore matching, integrations and governance controls.", path: "/blog/identity-resolution-technology/", category: "Customer identity" },
  { title: "AI Identity Resolution: Model Validation and Match Errors", description: "AI can help identify possible record matches, but scores need validation. Test matching errors, data quality and governance before rollout.", path: "/blog/ai-identity-resolution/", category: "Customer identity" },
  { title: "Identity Resolution Tools: Segment, Amperity & AWS", description: "Compare Segment, Amperity and AWS on matching rules, data flows and pricing. Check how your team can review and correct bad matches.", path: "/best-tools/identity-resolution-tools/", category: "Customer identity" },
  { title: "Identity Resolution Services: Segment, LiveRamp & AWS", description: "Compare Segment, LiveRamp and AWS identity services by data flow, matching and costs. Check provider access, governance and ownership.", path: "/best-tools/identity-resolution-services/", category: "Customer identity" },
  { title: "CDP vs. Identity Resolution (2027): Profiles and Match Rules", description: "A CDP helps teams manage profiles and activation; identity resolution links records. Compare data flows, match controls and ownership.", path: "/comparisons/cdp-vs-identity-resolution-platforms/", category: "Customer identity" },
  { title: "Deterministic vs. Hybrid Identity Resolution: Match Rules", description: "Deterministic matching suits teams with reliable IDs; hybrid matching adds signals for harder cases. Compare review controls and risks.", path: "/comparisons/deterministic-vs-hybrid-identity-resolution/", category: "Customer identity" },
  { title: "Twilio Segment Unify Review (2027): Identity Rules & Limits", description: "Honest look at Twilio Segment Unify: how deterministic vs. probabilistic identity resolution works, key profile limits, and pricing realities.", path: "/reviews/twilio-segment-unify/", category: "Customer identity" },
  { title: "Amperity Review (2027): Stitch Matching and Quote Costs", description: "Amperity suits teams connecting customer records; pricing is usage-based and quote-led, while identity rules need ongoing oversight.", path: "/reviews/amperity/", category: "Customer identity" },
  { title: "LiveRamp Review (2027): RampID and Partner Coverage", description: "LiveRamp suits cross-channel identity teams; RampID pricing needs a quote, and partner coverage varies. Check data rights and destinations.", path: "/reviews/liveramp/", category: "Customer identity" },
  { title: "AWS Entity Resolution Review (2027): Matching Costs", description: "AWS Entity Resolution suits AWS data teams; rule-based matching costs $0.25 per 1,000 records, excluding storage and other workflow costs.", path: "/reviews/aws-entity-resolution/", category: "Customer identity" },
  { title: "Free Identity Resolution Planner: Matching Guidance", description: "Select identifier types, data environment and privacy constraints to get matching and architecture guidance. No signup required.", path: "/tools/identity-resolution-stack-estimator/", category: "Customer identity" },
  { title: "Free Ad-to-Landing Page Checker: Spot Message Gaps", description: "Paste ad headlines and landing page copy to identify message, offer and CTA gaps in a browser-based text audit. No signup required.", path: "/tools/ad-copy-landing-page-message-match-checker/", category: "Paid media & CRO" },
  { title: "Free Holdout Test Planner: Estimate Sample and Duration", description: "Enter baseline conversion, lift, traffic and holdout assumptions to estimate test sample size and duration. No signup required.", path: "/tools/incrementality-holdout-planner/", category: "Paid media & CRO" },
  { title: "Free A/B Test Calculator: Check Significance and Lift", description: "Enter visitors and conversions for control and treatment to calculate lift, p-value and confidence interval. No signup required.", path: "/tools/ab-test-significance-calculator/", category: "Paid media & CRO" },
  { title: "A/B Testing Statistical Significance: P-Values and Stopping", description: "A significance result depends on the test design and stopping rule. Interpret p-values, confidence intervals and sample size.", path: "/blog/a-b-test-statistical-significance/", category: "Experimentation" },
  { title: "MarTech vs. AdTech: Data, Ownership and Measurement", description: "MarTech and AdTech support different parts of marketing and advertising. Compare data flows, ownership, measurement and privacy controls.", path: "/blog/martech-vs-adtech/" },
  { title: "MarTech Companies and Platforms: How to Build a Shortlist", description: "MarTech companies solve different jobs, from CRM to analytics. Compare categories, integration requirements and total costs before a pilot.", path: "/blog/top-martech-companies-platforms/" },
  { title: "How to Rank in AI Search Results: An Indexing Checklist", description: "AI search visibility starts with accessible, useful pages, not guaranteed citations. Check indexing, evidence, page structure and measurement.", path: "/blog/how-to-rank-in-ai-search-results/" },
  { title: "Schema Markup for AI Search: Types, Testing and Limits", description: "Schema describes page content for search engines but cannot guarantee AI citations. Choose types, validate markup and monitor changes.", path: "/blog/schema-markup-for-ai-search/" },
  { title: "Cookieless Marketing Strategies: Data and Measurement", description: "Cookieless marketing reduces reliance on third-party cookies. Plan first-party data, contextual campaigns and measurement with consent.", path: "/blog/cookieless-marketing-strategies/" },
  { title: "GDPR and CCPA for Marketing: Data Mapping and Requests", description: "GDPR and California privacy rules differ by activity and jurisdiction. Map data flows, review notices and handle requests with counsel.", path: "/blog/gdpr-ccpa-marketing-compliance/" },
  { title: "Predictive Marketing Analytics: Model Validation and Uses", description: "Predictive analytics estimates outcomes such as churn or purchase likelihood. Explore use cases, model validation and drift monitoring.", path: "/blog/predictive-marketing-analytics/" },
  { title: "Paid Media Automation Tools: Bidding, Controls and Testing", description: "Paid media automation can adjust bids, budgets or creative. Check conversion signals, spending controls and test design before launch.", path: "/blog/paid-media-automation-tools/" },
  { title: "Programmatic SEO Tools: Data, Templates and Quality Checks", description: "Programmatic SEO uses repeatable systems to produce pages. Assess data quality, useful templates, launch checks and ongoing maintenance.", path: "/blog/programmatic-seo-tools/" },
  { title: "Enterprise Email Marketing Platforms: Governance and Costs", description: "Enterprise email selection depends on data, sending controls and team needs. Evaluate deliverability, governance, migrations and costs.", path: "/blog/enterprise-email-marketing-platforms/" },
  { title: "Customer Retention Software: Data, Workflows and Costs", description: "Retention software helps teams coordinate customer retention work. Compare data needs, workflows, privacy safeguards, vendor fit and costs.", path: "/blog/customer-retention-software/" },
  { title: "GA4 Alternatives for Enterprise: Data, Privacy and Costs", description: "Enterprise teams can compare GA4 alternatives by data control and privacy. Assess implementation, pilot metrics, total cost and migration.", path: "/blog/ga4-alternatives-for-enterprise/" },
  { title: "Dark Social and Journey Analytics: UTMs and Survey Data", description: "Dark social refers to sharing without a useful referrer. Combine tagged links, optional surveys and CRM context without guessing sources.", path: "/blog/dark-social-and-journey-analytics/" },
  { title: "MarTech Trends for 2027: AI, Budgets and Measurement", description: "What 2026 research suggests for MarTech in 2027: AI operations, usage pricing, composable tools, advertising forecasts and search measurement.", path: "/blog/martech-trends/" },
  { title: "MarTech Vendor Evaluation: Requirements, Pilots and Costs", description: "A vendor evaluation starts with a defined problem. Set requirements, compare full costs, test a pilot and review terms before signing.", path: "/blog/martech-vendor-evaluation/" },
  { title: "MarTech Consulting: Scope, Access and Knowledge Transfer", description: "A MarTech consultant can help with a defined system or workflow challenge. Set scope, review access and plan knowledge transfer.", path: "/blog/martech-consulting-guide/" },
  { title: "How to Plan a Webinar: Registration, Accessibility & Costs", description: "Webinar planning starts with the event's purpose. Compare registration, accessibility, speaker preparation, follow-up and platform costs.", path: "/blog/webinar-virtual-event-platforms/" },
  { title: "Influencer Marketing Software: Creator Discovery and Costs", description: "Influencer software can support creator discovery and campaign coordination. Evaluate disclosures, approvals, measurement and costs.", path: "/blog/influencer-marketing-software/" },
  { title: "Retail Media Networks: Campaign Planning and Measurement", description: "Retail media networks sell ads connected to shopping experiences. Plan placements and budgets, then assess attribution and incrementality.", path: "/blog/retail-media-networks-strategy/" },
  { title: "MarTech Consolidation Strategy: Tool Costs and Migration", description: "MarTech consolidation removes unnecessary tool overlap or complexity. Map dependencies, compare costs and plan a safe migration.", path: "/blog/martech-consolidation-strategy/" },
  { title: "Ad Fraud and Invalid Traffic: Signals and Investigation", description: "Invalid traffic and ad fraud require careful investigation, not guesses. Check signals, supply paths, detection coverage and response plans.", path: "/blog/ad-fraud-invalid-traffic-detection/" },
  { title: "Enterprise Social Media Management: Roles and Approvals", description: "Enterprise social management coordinates publishing and customer replies. Define account access, approval workflows and reporting.", path: "/blog/enterprise-social-media-management/" },
  { title: "B2B SEO and Topical Authority: Topics, Links and Measurement", description: "B2B SEO helps buyers find answers to relevant questions. Plan topic clusters, assign page intent and measure search performance.", path: "/blog/b2b-seo-topical-authority/" },
  { title: "Marketing Technologist Skills: Data, APIs and Governance", description: "Marketing technologists connect workflows, data and teams. Explore integration skills, governance, communication and a practical starter project.", path: "/blog/marketing-technologist-skills/" },
  { title: "Customer Lifetime Value Prediction: Data and Forecasts", description: "Customer lifetime value forecasts estimate future customer value. Choose a decision, review data, compare methods and validate the forecast.", path: "/blog/customer-lifetime-value-prediction/" },
  { title: "Identity Resolution Platforms: Match Rules and Costs", description: "Identity resolution links records that may belong together. Compare matching methods, privacy controls, match quality and platform costs.", path: "/blog/identity-resolution-platforms/", category: "Customer identity" },
  { title: "Consent Management Platforms: Choices, Tags and Testing", description: "A consent management platform records choices and communicates them to systems. Map tags, test changes and assign ongoing owners.", path: "/blog/consent-management-platforms/" },
  { title: "CRO and A/B Testing Software: Design, Costs and Results", description: "CRO software supports experiments, but credible results need sound design. Check test implementation, interpretation, capabilities and costs.", path: "/blog/cro-and-ab-testing-software/" },
  { title: "Conversational Marketing Platforms: Routing and Handoffs", description: "Conversational marketing tools manage customer exchanges across channels. Evaluate routing, human handoffs, privacy and pilot costs.", path: "/blog/conversational-marketing-platforms/" },
  { title: "Sales Enablement and MarTech: Handoffs, Data and Content", description: "Sales enablement and MarTech alignment makes handoffs and shared content easier to manage. Map field ownership, feedback and measures.", path: "/blog/sales-enablement-martech-alignment/" },
  { title: "Customer Feedback Tools: Collection, Analysis and Costs", description: "Feedback tools collect customer input for teams to act on. Plan accessible collection, analysis, privacy controls and response ownership.", path: "/blog/customer-feedback-voice-of-customer-tools/" },
  { title: "What Is a Digital Experience Platform? DXP Use Cases", description: "A DXP helps teams manage digital experiences across channels. Explore architecture, integrations and the costs of a platform rollout.", path: "/blog/digital-experience-platforms/" },
  { title: "Interactive Email and SMS Tools: Testing and Fallbacks", description: "Interactive messages help recipients take a useful action. Plan email fallbacks, SMS replies, permissions and tests across devices.", path: "/blog/interactive-email-and-sms-tools/" },
  { title: "Technology Content Marketing: Research and Review Steps", description: "Technology content marketing explains complex products and decisions. Research reader needs, verify technical claims and plan reviews.", path: "/blog/technology-content-marketing/" },
  { title: "Content Creation for Beginners: Research to Publishing", description: "Content creation starts with a useful audience question. Choose a format, research the answer and check your first asset before publishing.", path: "/blog/content-creation-for-beginners/", category: "Content creation" },
  { title: "Content Marketing Formats: Guides, Videos and Checklists", description: "Choose a content format for the reader's task, not its popularity. Compare guides, checklists, case studies and video requirements.", path: "/blog/content-marketing-formats/", category: "Content creation" },
  { title: "Content Repurposing: Choose Assets, Formats and Rights", description: "Content repurposing adapts useful work for another format or audience. Check permissions, accessibility and results before repeating the process.", path: "/blog/content-repurposing/", category: "Content operations" },
  { title: "Website Content Development: Briefs, Review and Publishing", description: "Website content development turns reader questions into useful pages. Plan briefs, verify claims and assign owners before publishing.", path: "/blog/website-content-development/", category: "Website content" },
  { title: "Social Media Content Strategy: Channels, Posts and Review", description: "Social content strategy connects audience questions with useful posts. Choose channels, assign review and manage responses and accessibility.", path: "/blog/social-media-content-strategy/", category: "Social content" },
  { title: "Content Writing Tips for Marketers: Evidence and Editing", description: "Clear marketing content answers a reader's question with evidence. Organize for scanning, use specific examples and edit before publishing.", path: "/blog/content-writing-tips-for-marketers/", category: "Content writing" },
  { title: "Video Content Strategy: Formats, Briefs and Accessibility", description: "A video strategy starts with what viewers need to do. Choose a format, plan captions and transcripts, then review and maintain the video.", path: "/blog/video-content-strategy/", category: "Content formats" },
  { title: "Visual Content Marketing: Charts, Diagrams and Access", description: "Visual content helps readers understand information or complete a task. Plan accurate charts, accessible alternatives and usage rights.", path: "/blog/visual-content-marketing/", category: "Content formats" },
  { title: "B2B Content Marketing Strategy: Research and Planning", description: "B2B content strategy answers questions across a buying decision. Research audiences, choose formats and coordinate marketing and sales.", path: "/blog/b2b-content-marketing-strategy/", category: "B2B content strategy" },
  { title: "SaaS Content Marketing: Product, Trial and Customer Needs", description: "SaaS content can help buyers evaluate a product and customers use it. Plan topics, trial guidance, measurement and ongoing updates.", path: "/blog/saas-content-marketing/", category: "Software content" },
  { title: "Content Marketing for Small Business: Topics and Budget", description: "Small-business content should answer customer questions within a manageable budget. Choose topics, formats, channels and review measures.", path: "/blog/content-marketing-for-small-business/", category: "Small-business content" },
  { title: "B2B Content Marketing Examples: HubSpot and Salesforce", description: "Study four B2B content programs from HubSpot, Salesforce, Stripe and Webflow. Compare resource libraries, guided practice and lessons.", path: "/blog/b2b-content-marketing-examples/", category: "B2B content strategy" },
  { title: "B2B Content Research: Buyer Questions, Interviews and Data", description: "B2B content research finds the questions buyers need answered. Combine interviews, support evidence and search data to set priorities.", path: "/blog/b2b-content-research/", category: "B2B audience research" },
  { title: "Content Marketing vs. Product Marketing: Roles and Handoffs", description: "Content marketing serves audience questions; product marketing shapes positioning. Compare responsibilities, shared research and handoffs.", path: "/blog/content-marketing-vs-product-marketing/", category: "Team alignment" },
  { title: "B2B vs. B2C Content Marketing: Audiences and Evidence", description: "B2B and B2C content both serve readers, but buying contexts can differ. Compare audience research, evidence, formats and distribution.", path: "/blog/b2b-vs-b2c-content-marketing/", category: "Content strategy" },
  { title: "Ecommerce Content Marketing Strategy: Product Page Checklist", description: "Ecommerce content helps shoppers choose and use products. Plan product and category pages, accurate feeds and post-purchase guides.", path: "/blog/ecommerce-content-marketing-strategy/", category: "Ecommerce content" },
  { title: "Content Marketing for Tech Startups: Research and Planning", description: "Startup content should answer a specific audience question with available evidence. Plan early topics, distribution and review capacity.", path: "/blog/content-marketing-for-tech-startups/", category: "Startup content" },
  { title: "Content Marketing Strategy: Audience, Topics and Channels", description: "A content marketing strategy connects audience needs to a business goal. Set priorities, choose channels and assign ownership.", path: "/blog/content-marketing-strategy/", category: "Content strategy" },
  { title: "Content Marketing Plan: Assignments, Workflow and Review", description: "A content marketing plan turns strategy into assigned work. Set priorities, owners, approval steps, distribution and review dates.", path: "/blog/content-marketing-plan/", category: "Content operations" },
  { title: "Content Marketing Goals and Objectives: Set and Measure", description: "Content goals describe desired outcomes; objectives make progress evaluable. Connect business goals to indicators, outcomes and review.", path: "/blog/content-marketing-goals-and-objectives/", category: "Measurement" },
  { title: "Content Marketing Framework: Six Editorial Decisions", description: "A content framework organizes editorial decisions from scope to maintenance. Explore six decision points, evidence, distribution and review.", path: "/blog/content-marketing-framework/", category: "Content strategy" },
  { title: "Content Strategy Template: Audience, Topics and Owners", description: "Use a copyable content strategy worksheet to record audience needs and priorities. Define topics, owners, review and maintenance.", path: "/blog/content-strategy-template/", category: "Planning resource" },
  { title: "Blog Content Strategy: Topics, Briefs and Maintenance", description: "A blog strategy connects audience questions to an editorial plan. Choose topics, write briefs and maintain posts after publication.", path: "/blog/blog-content-strategy/", category: "Editorial planning" },
  { title: "Digital Content Strategy: Website, Channels and Ownership", description: "Digital content strategy organizes useful information across a website and channels. Plan user needs, accessibility, ownership and review.", path: "/blog/digital-content-strategy/", category: "Digital strategy" },
  { title: "Data-Driven Content Marketing: Research and Testing", description: "Data-driven content marketing uses evidence to guide editorial decisions. Learn to assess data quality, form hypotheses and test changes.", path: "/blog/data-driven-content-marketing/", category: "Content measurement" },
  { title: "Content Marketing Team: Roles, Ownership and Handoffs", description: "Content teams need clear owners to research, publish and maintain useful work. Plan responsibilities, review handoffs and capacity.", path: "/blog/content-marketing-team/", category: "Content operations" },
  { title: "How to Create a Content Calendar: Fields and Cadence", description: "A content calendar coordinates planned work and deadlines. Choose useful fields, set a realistic cadence and keep the schedule current.", path: "/blog/how-to-create-a-content-calendar/", category: "Editorial planning" },
  { title: "Content Creation Workflow: Roles, Reviews and Handoffs", description: "A content workflow assigns work from brief to publication. Define decision owners, review stages, handoffs and checks for blocked work.", path: "/blog/content-creation-workflow/", category: "Content operations" },
  { title: "Content Distribution Strategy: Channels and Measurement", description: "Content distribution helps intended readers find useful work. Compare owned, earned and paid channels, then plan promotion and measurement.", path: "/blog/content-distribution-strategy/", category: "Content distribution" },
  { title: "Content Syndication: Partners, Permissions and Canonicals", description: "Content syndication republishes material through another partner. Review permissions, canonical handling, operating terms and results.", path: "/blog/content-syndication/", category: "Content distribution" },
  { title: "Content Marketing Measurement: Goals, KPIs and Reporting", description: "Content measurement connects a goal to metrics and a decision. Choose KPIs, use Search Console and Analytics, and record data limits.", path: "/blog/content-marketing-measurement/", category: "Content measurement" },
  { title: "Content Marketing ROI: Formula, Costs and Worked Example", description: "Content ROI compares estimated benefits with program costs. Use a hypothetical calculation and examine attribution and time windows.", path: "/blog/content-marketing-roi/", category: "Content measurement" },
  { title: "Content Marketing Lead Generation: Offers and Sales Handoffs", description: "Content-led lead generation connects a useful answer to a relevant next step. Plan offers, accessible forms and sales handoffs.", path: "/blog/content-marketing-lead-generation/", category: "Demand generation" },
  { title: "Content Marketing Funnel: Map Questions to Useful Content", description: "A content funnel maps reader questions to relevant answers, not a fixed journey. Identify gaps, connect pages and review the map over time.", path: "/blog/content-marketing-funnel/", category: "Content strategy" },
  { title: "Content Marketing Examples: HubSpot, LEGO and Patagonia", description: "Study four observable content programs, including HubSpot, LEGO and Patagonia. Compare resource discovery, community and useful lessons.", path: "/blog/content-marketing-examples/", category: "Content strategy" },
  { title: "B2B Email Marketing: Lists, Sequences and Sales Handoffs", description: "B2B email programs need useful messages and maintained lists. Plan audience segments, a simple sequence, sales handoffs and deliverability.", path: "/blog/b2b-email-marketing-guide/" },
  { title: "Omnichannel Marketing Orchestration: Journey Rules and Data", description: "Orchestration coordinates customer actions across channels. Plan journey rules, preferences and exception handling before launch.", path: "/blog/omnichannel-marketing-orchestration/" },
  { title: "Server-Side Tagging: Event Testing, Consent and Costs", description: "Server-side tagging routes selected data through a server before destinations. Plan event quality, consent signals and operating costs.", path: "/blog/server-side-tagging-guide/" },
  { title: "Composable and Headless MarTech: Costs and Integrations", description: "Composable MarTech combines separate components; headless separates content from its display. Compare integrations, ownership and costs.", path: "/blog/composable-and-headless-martech/" },
  { title: "CRM Marketing Automation Integration: Data and Handoffs", description: "A reliable CRM-to-marketing connection depends on clear data ownership. Plan record matching, consent and sales handoffs before testing.", path: "/blog/crm-marketing-automation-integration/" },
  { title: "Marketing Mix Modeling Tools: Data, Assumptions and Tests", description: "Marketing mix modeling estimates relationships between activity and outcomes. Compare data requirements, model assumptions and validation.", path: "/blog/marketing-mix-modeling-tools/" },
  { title: "ABM Software and Intent Data: Signals and Sales Handoffs", description: "ABM software helps teams coordinate account work, while intent signals need context. Evaluate sources, matching and sales handoffs.", path: "/blog/abm-software-and-intent-data/" },
  { title: "AI Personalization and Segmentation: Data and Testing", description: "AI personalization can tailor experiences using customer data. Define a useful segment, set boundaries and test outcomes before scaling.", path: "/blog/ai-personalization-and-segmentation/" },
  { title: "Reverse ETL vs. Data Clean Rooms: Data Flows and Uses", description: "Reverse ETL moves approved data to operational tools; clean rooms support controlled analysis. Compare use cases, testing and ownership.", path: "/blog/reverse-etl-and-data-clean-rooms/" },
  { title: "Marketing Project Management Software: Workflows and Costs", description: "Marketing project tools coordinate tasks, dependencies and approvals. Map your workflow, compare access and reports, and plan rollout.", path: "/blog/marketing-project-management-software/" },
  {
    title: "Generative Engine Optimization: Indexing and Evidence",
    description: "Generative engine optimization aims to make content useful and accessible to AI search systems. Check indexing, sources and measurement.",
    path: "/blog/generative-engine-optimization-geo/",
  },
  {
    title: "Agentic AI in Marketing: Uses, Controls and Human Review",
    description: "Marketing agents can carry out bounded tasks with varying autonomy. Compare use cases, approval points and tests before deploying one.",
    path: "/blog/agentic-ai-in-marketing/",
  },
  {
    title: "AI Marketing Governance: Approvals, Risk and Human Review",
    description: "AI governance defines how marketing teams select, use and monitor tools. Plan data controls, human review and incident response.",
    path: "/blog/ai-marketing-governance-and-ethics/",
  },
  {
    title: "Prompt Engineering for Marketers: Four Examples and Review",
    description: "Marketing prompts give an AI system a defined task and context. Adapt four examples, protect inputs and verify claims before use.",
    path: "/blog/prompt-engineering-for-marketers/",
  },
  {
    title: "Incrementality Testing in Marketing: Holdouts and Lift",
    description: "Incrementality testing estimates results beyond what would happen without marketing. Compare holdouts, calculate lift and assess uncertainty.",
    path: "/blog/incrementality-testing-in-marketing/",
  },
  {
    title: "First-Party vs. Zero-Party Data: Collection and Use",
    description: "First-party data comes from direct interactions; zero-party data is shared intentionally. Plan collection, preferences and accuracy.",
    path: "/blog/first-party-and-zero-party-data/",
  },
  {
    title: "MarTech ROI Calculation: Costs, Benefits and Examples",
    description: "MarTech ROI compares selected benefits with investment costs. Use a worked example, document assumptions and measure results after launch.",
    path: "/blog/martech-roi-calculation/",
  },
  {
    title: "MarTech Stack Audit Checklist: Costs, Data and Workflows",
    description: "A MarTech stack audit examines tools and their work together. Inventory contracts, trace workflows, review access and prioritize findings.",
    path: "/blog/martech-stack-audit-checklist/",
  },
  {
    title: "Lifecycle Marketing Automation: Triggers and Workflows",
    description: "Lifecycle automation responds to customer moments from signup to retention. Plan triggers, preferences and measurement before sending.",
    path: "/blog/lifecycle-marketing-automation/",
  },
  {
    title: "Email Marketing for Restaurants: Campaigns and Signup",
    description: "Restaurant email can share useful menu updates and events. Plan subscriber signup, automated messages and a manageable sending schedule.",
    path: "/blog/email-marketing-for-restaurants/",
  },
  {
    title: "B2B Marketing Automation: Data, Workflows and Sales Handoffs",
    description:
      "B2B automation uses rules to support buyer and customer journeys. Plan CRM data, communication preferences and sales handoffs.",
    path: "/blog/b2b-marketing-automation-best-practices/",
  },
  {
    title: "Marketing Attribution Models: Credit Rules and Their Limits",
    description:
      "Attribution models assign conversion credit to tracked interactions, not proven causes. Compare model rules, tracking gaps and tests.",
    path: "/blog/marketing-attribution-models/",
  },
  {
    title: "How to Build a MarTech Stack: Workflows and Integration",
    description:
      "Build a MarTech stack around team workflows, not a tool list. Inventory software, map data flows and budget for ongoing ownership.",
    path: "/blog/martech-stack-guide/",
  },
  {
    title: "What Is MarTech? Marketing Technology and Stack Examples",
    description:
      "MarTech is the software and systems that support marketing work. Explore common tools, stack connections and the difference from AdTech.",
    path: "/blog/what-is-martech/",
  },
  {
    title: "Lead Routing and Enrichment: Rules, Testing and Handoffs",
    description:
      "Lead routing assigns inquiries; enrichment adds context. Map rules and account matching, handle exceptions and test the sales handoff.",
    path: "/blog/lead-routing-and-enrichment/",
  },
  {
    title: "RevOps Tech Stack: CRM Handoffs, Data and Governance",
    description:
      "A RevOps stack coordinates systems across customer-facing teams. Map CRM handoffs, field ownership, integrations and reporting.",
    path: "/blog/revops-tech-stack-guide/",
  },
  {
    title: "What Is CRM? Customer Records, Workflows and Examples",
    description:
      "CRM means customer relationship management. Learn how shared records support follow-up, what systems do and how to get started.",
    path: "/blog/what-is-crm/",
  },
  {
    title: "CDP vs. CRM vs. DMP: Data, Audiences and Team Uses",
    description:
      "CRMs manage relationships, CDPs organize customer data, and DMPs support audiences. Compare their uses, overlap and connections.",
    path: "/blog/cdp-vs-crm-vs-dmp/",
  },
  {
    title: "B2B Lead Scoring Models: Fit, Intent and Sales Handoffs",
    description:
      "B2B lead scoring helps teams prioritize leads using defined signals. Compare four models, data quality and sales feedback before launch.",
    path: "/blog/b2b-lead-scoring-models/",
  },
  {
    title: "Best CRM Software (2027): HubSpot, Salesforce & 3 Top Picks",
    description:
      "Choosing between HubSpot, Salesforce, and lighter CRMs? Compare real seat pricing, setup effort, and pipeline automation across 5 top tools.",
    path: "/best-tools/crm-software/",
  },
  {
    title: "Best Marketing Automation Software (2027): HubSpot & Klaviyo",
    description:
      "Compare HubSpot, Klaviyo and ActiveCampaign by workflow depth, contact limits and onboarding costs before choosing your plan.",
    path: "/best-tools/marketing-automation/",
  },
  {
    title: "Best Marketing Attribution Software: Dreamdata & GA4",
    description:
      "Dreamdata links B2B touchpoints to pipeline; GA4 covers web and app data. Compare six tools by attribution model, costs and limits.",
    path: "/best-tools/analytics-attribution/",
  },
  {
    title: "Best Email Marketing Software (2027): Klaviyo & Brevo",
    description:
      "Compare Klaviyo, Brevo and ActiveCampaign by automation, contact tiers and sending limits before list growth drives up your bill.",
    path: "/best-tools/email-marketing/",
  },
  {
    title: "Best AI Marketing Tools: ChatGPT, Claude & Canva Pricing",
    description:
      "Compare ChatGPT, Claude and Canva for writing and design. Check seat minimums, usage limits and data terms before adding subscriptions.",
    path: "/best-tools/ai-marketing-tools/",
  },
  {
    title: "ActiveCampaign vs. HubSpot (2027): Email and CRM Costs",
    description:
      "ActiveCampaign suits email-led teams; HubSpot suits shared sales and marketing records. Compare contact limits, CRM add-ons and costs.",
    path: "/comparisons/activecampaign-vs-hubspot/",
  },
  {
    title: "HubSpot vs. Salesforce (2027): CRM Pricing and Setup",
    description:
      "HubSpot suits teams sharing sales and marketing records; Salesforce suits complex sales processes. Compare seats, setup and costs.",
    path: "/comparisons/hubspot-vs-salesforce/",
  },
  {
    title: "Semrush vs. Ahrefs (2027): SEO Data and Seat Costs",
    description:
      "Semrush suits agencies needing broader marketing reports; Ahrefs suits link-focused SEOs. Compare research limits, seats and pricing.",
    path: "/comparisons/semrush-vs-ahrefs/",
  },
  {
    title: "ActiveCampaign Review (2027): Automation and CRM Costs",
    description:
      "ActiveCampaign suits email-led teams; Starter is $15/month annually for 1,000 contacts, but CRM pipelines cost extra. Check plan limits.",
    path: "/reviews/activecampaign/",
  },
  {
    title: "HubSpot Review (2027): CRM Seats and Onboarding Costs",
    description:
      "HubSpot connects sales and marketing with free tools for two users; paid seats and onboarding can raise costs. Compare your required Hubs.",
    path: "/reviews/hubspot/",
  },
  {
    title: "Pipedrive Review (2027): Pipeline Tools and Add-On Costs",
    description:
      "Pipedrive suits sales-led teams; annual plans start at $14 per seat monthly, but campaigns and visitor tracking cost extra. Compare plans.",
    path: "/reviews/pipedrive/",
  },
  {
    title: "Salesforce Review (2027): Sales CRM Costs and Setup",
    description:
      "Salesforce suits teams needing CRM customization; Starter is $25/user/month, but advanced editions and administration cost more. Compare plans.",
    path: "/reviews/salesforce/",
  },
  {
    title: "Semrush Review (2027): SEO Data and Extra User Costs",
    description:
      "Semrush combines SEO research and site audits; its SEO plan starts at $139/month, with extra costs for users and toolkits. Compare plans.",
    path: "/reviews/semrush/",
  },
  {
    title: "CRM Implementation Checklist: 9 Steps From Data to Launch",
    description:
      "A CRM rollout needs clear ownership, usable data and tested workflows. Follow nine steps covering migration, training and launch.",
    path: "/blog/crm-implementation-checklist/",
  },
  {
    title: "Google Search Console Monthly Review: A 30-Minute Checklist",
    description:
      "A monthly Search Console review helps surface changes worth investigating. Compare dates, check pages and queries, then record actions.",
    path: "/blog/google-search-console-monthly-review/",
  },
  {
    title: "UTM Campaign Tracking: Naming Rules and URL Examples",
    description:
      "UTM tags identify visits from campaign links. Set consistent source and medium names, review URL examples and test links before launch.",
    path: "/blog/utm-campaign-tracking-guide/",
  },
  {
    title: "Email Deliverability Checklist: SPF, DKIM, DMARC and Lists",
    description:
      "Email deliverability depends on authentication, list quality and sender practices. Check SPF, DKIM, DMARC, unsubscribes and monitoring.",
    path: "/blog/email-deliverability-checklist/",
  },
];

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return character;
    }
  });

export const GET: APIRoute = async () => {
  const publishableDrafts = (await Promise.all([
    getDraftPreviews("blog"),
    getDraftPreviews("best-tools")
  ])).flat().filter((draft) => draft.publicationReady);
  const draftPosts = publishableDrafts
    .map((draft) => ({
      title: draft.title,
      description: draft.description,
      path: new URL(draft.canonical).pathname,
      category: draft.section === "blog" ? "Guides" : "Buying guides"
    }))
    .filter((draft) => !posts.some((post) => post.path === draft.path));
  const sitemapDates = new Map(
    [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)].map(([, url, entry]): [string, string | undefined] => [
      url,
      entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    ]),
  );
  const items = [...posts, ...draftPosts, ...faqPosts]
    .map((post) => {
      const url = `${siteUrl}${post.path}`;
      if (!sitemapDates.has(url)) throw new Error(`RSS URL missing from sitemap: ${url}`);
      const modified = sitemapDates.get(url);

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.description)}</description>
${post.category ? `      <category>${escapeXml(post.category)}</category>\n` : ""}${modified ? `      <dcterms:modified>${escapeXml(modified)}</dcterms:modified>\n` : ""}    </item>`;
    })
    .join("\n");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dcterms="http://purl.org/dc/terms/">
  <channel>
      <title>MarTech Blog Editorial</title>
    <link>${siteUrl}/blog/</link>
      <description>Marketing software reviews, comparisons, buying guides, and practical operations articles from MarTech Blog.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
