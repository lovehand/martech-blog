import type { APIRoute } from "astro";
import sitemap from "../../public/sitemap.xml?raw";
import { getDraftPreviews } from "../lib/draft-previews";

const siteUrl = "https://martech.blog";

const posts: { title: string; description: string; path: string; category?: string }[] = [
  { title: "ABM platforms", description: "Compare account selection, advertising, CRM workflows, and costs.", path: "/best-tools/abm-platforms/" },
  { title: "Client management software", description: "Compare proposals, onboarding, projects, invoicing, and permissions.", path: "/best-tools/client-management-software/" },
  { title: "Consent management platforms", description: "Compare consent controls, integrations, and tests to run before buying.", path: "/best-tools/consent-management-platforms/" },
  { title: "Contact management software", description: "Compare shared records, follow-ups, email integration, and migration.", path: "/best-tools/contact-management-software/" },
  { title: "Content marketing software", description: "Compare publishing, analytics, governance, workflows, and costs.", path: "/best-tools/content-marketing-software/" },
  { title: "CRM for accountants", description: "Compare client records, recurring work, billing, and security.", path: "/best-tools/crm-for-accountants/" },
  { title: "CRM for manufacturing", description: "Compare account management, ERP handoffs, quotes, and implementation.", path: "/best-tools/crm-for-manufacturing/" },
  { title: "CRM for marketing agencies", description: "Compare client access, sales pipelines, automation, and delivery handoffs.", path: "/best-tools/crm-for-marketing-agencies/" },
  { title: "CRM with project management", description: "Compare sales handoff, client access, delivery workflows, and costs.", path: "/best-tools/crm-with-project-management/" },
  { title: "A/B testing software", description: "Compare experimentation tools by implementation, statistics, and team needs.", path: "/best-tools/cro-ab-testing-tools/" },
  { title: "Customer engagement platforms", description: "Compare channels, customer data, journey controls, and evaluation tests.", path: "/best-tools/customer-engagement-platforms/" },
  { title: "Ecommerce CRM", description: "Compare store connections, customer profiles, order events, and consent.", path: "/best-tools/ecommerce-crm/" },
  { title: "Enterprise CRM software", description: "Compare access controls, integration, deployment, and operating costs.", path: "/best-tools/enterprise-crm-software/" },
  { title: "Free CRM software", description: "Compare free plans, user limits, features, and upgrade costs.", path: "/best-tools/free-crm/" },
  { title: "Mobile CRM for field sales", description: "Compare offline access, record updates, visit workflows, and costs.", path: "/best-tools/mobile-field-sales-crm/" },
  { title: "Sales forecasting software", description: "Compare forecasts, scenario planning, reporting, and permissions.", path: "/best-tools/sales-forecasting-software/" },
  { title: "Sales management software", description: "Compare pipeline, forecasting, calling, and team workflows.", path: "/best-tools/sales-management-software/" },
  { title: "Sales territory mapping software", description: "Compare territory design, field visits, routes, and account coverage.", path: "/best-tools/sales-territory-mapping-software/" },
  { title: "Social media management tools", description: "Compare publishing, inbox, approvals, pricing, and team needs.", path: "/best-tools/social-media-management-tools/" },
  { title: "Webinar platforms", description: "Compare attendee limits, event formats, integrations, and accessibility.", path: "/best-tools/webinar-platforms/" },
  { title: "AI shopping agents and ecommerce marketing", description: "Prepare product pages and feeds, and check prices, availability, and policies.", path: "/blog/ai-shopping-agents-marketing/" },
  { title: "ChatGPT Ads vs Google Ads", description: "Compare availability, campaign controls, budgets, and measurement.", path: "/blog/chatgpt-ads-vs-google-ads/" },
  { title: "CRM analytics", description: "Build useful reports with clear definitions, examples, and data-quality checks.", path: "/blog/crm-analytics/" },
  { title: "CRM examples", description: "Explore hypothetical customer workflows, records, handoffs, and checks.", path: "/blog/crm-examples/" },
  { title: "CRM integration", description: "Plan field ownership, record matching, sync tests, and recovery.", path: "/blog/crm-integration/" },
  { title: "CRM manager role", description: "Explore responsibilities, skills, hiring questions, and career preparation.", path: "/blog/crm-manager-role/" },
  { title: "CRM migration", description: "Plan record mapping, reconciliation, cutover, rollback, and support.", path: "/blog/crm-migration/" },
  { title: "CRM process", description: "Map stages, owners, handoffs, and performance measures.", path: "/blog/crm-process/" },
  { title: "CRM strategy", description: "Build a customer relationship plan around goals, owners, data, and measures.", path: "/blog/crm-strategy/" },
  { title: "CRM workflow automation", description: "Plan triggers, actions, exception handling, and realistic measures.", path: "/blog/crm-workflow-automation/" },
  { title: "Ideal customer profile scoring", description: "Build a scoring rubric with examples and missing-data rules.", path: "/blog/ideal-customer-profile-scoring/" },
  { title: "MarTech budget for 2027", description: "Plan contracts, usage costs, implementation, and team capacity.", path: "/blog/martech-budget-2027/" },
  { title: "Types of CRM", description: "Compare operational, analytical, and collaborative CRM capabilities.", path: "/blog/types-of-crm/" },
  { title: "What is a customer data platform?", description: "Understand profiles, audiences, identity matching, and evaluation.", path: "/blog/what-is-a-customer-data-platform/" },
  { title: "What is marketing operations?", description: "Learn about roles, processes, systems, reporting, and handoffs.", path: "/blog/what-is-marketing-operations/" },
  { title: "CRM Benefits: What a CRM System Delivers", description: "See the concrete benefits of CRM software: cleaner customer data, pipeline visibility, team alignment, and measurable revenue outcomes.", path: "/blog/crm-benefits/" },
  { title: "CRM Database Guide: Structure, Schema, Best Practices", description: "Learn how CRM databases are structured and organized, with best practices for maintaining reliable customer data.", path: "/blog/crm-database-guide/" },
  { title: "Customer Data Management: Collect, Store, Use Responsibly", description: "Manage customer data across systems, from collection and storage to quality, privacy, and activation.", path: "/blog/customer-data-management/" },
  { title: "Email Automation Workflows: Practical Sequences", description: "Plan email automation for welcome messages, follow-ups, and campaigns; learn how to set triggers, test, and measure results.", path: "/blog/email-automation-workflows/" },
  { title: "Marketing Automation: Automate Campaigns the Right Way", description: "Choose marketing workflows to automate, measure results, and keep the human touch.", path: "/blog/marketing-automation-guide/" },
  { title: "Marketing Software Comparisons", description: "Compare marketing software side by side, including pricing, features, trade-offs, and team fit.", path: "/comparisons/" },
  { title: "ActiveCampaign alternatives", description: "Compare email, automation, ecommerce, and CRM options.", path: "/comparisons/activecampaign-alternatives/" },
  { title: "ActiveCampaign vs Mailchimp", description: "Compare email automation, contact limits, CRM costs, and plans.", path: "/comparisons/activecampaign-vs-mailchimp/" },
  { title: "Ahrefs vs Moz", description: "Compare keyword research, links, site audits, tracking, and plan limits.", path: "/comparisons/ahrefs-vs-moz/" },
  { title: "Amperity vs Segment", description: "Compare identity resolution, customer profiles, architecture, and implementation.", path: "/comparisons/amperity-vs-segment/" },
  { title: "Close vs Pipedrive: Sales CRM Comparison", description: "Compare Close and Pipedrive on calling, pipelines, automation, pricing, add-ons, and team workflows.", path: "/comparisons/close-vs-pipedrive/" },
  { title: "CRM vs help desk", description: "Compare sales and support workflows, data, costs, and integrations.", path: "/comparisons/crm-vs-help-desk/" },
  { title: "Customer engagement platform vs CRM", description: "Compare messaging, sales workflows, customer data, and integrations.", path: "/comparisons/customer-engagement-platform-vs-crm/" },
  { title: "GA4 vs Adobe Analytics", description: "Compare data models, reporting, attribution, exports, and costs.", path: "/comparisons/ga4-vs-adobe-analytics/" },
  { title: "GA4 vs Matomo", description: "Compare hosting, data access, reporting, privacy controls, and costs.", path: "/comparisons/ga4-vs-matomo/" },
  { title: "HubSpot alternatives", description: "Compare CRM options for sales, marketing, customer data, and costs.", path: "/comparisons/hubspot-alternatives/" },
  { title: "HubSpot vs Marketo: Marketing Automation Fit", description: "Compare HubSpot and Adobe Marketo Engage on CRM alignment, lead programs, administration, reporting, pricing, and implementation.", path: "/comparisons/hubspot-vs-marketo/" },
  { title: "Klaviyo vs Omnisend", description: "Compare ecommerce email, SMS, push channels, pricing, and migration.", path: "/comparisons/klaviyo-vs-omnisend/" },
  { title: "LiveRamp alternatives", description: "Compare customer identity, activation, and data collaboration options.", path: "/comparisons/liveramp-alternatives/" },
  { title: "Mailchimp alternatives", description: "Compare email sending, contact limits, automation, and ecommerce.", path: "/comparisons/mailchimp-alternatives/" },
  { title: "Mailchimp vs Brevo", description: "Compare free plans, billable contacts, sending limits, and automation.", path: "/comparisons/mailchimp-vs-brevo/" },
  { title: "Mailchimp vs Klaviyo", description: "Compare email plans, billable contacts, ecommerce data, and SMS costs.", path: "/comparisons/mailchimp-vs-klaviyo/" },
  { title: "Pipedrive alternatives", description: "Compare sales pipelines, calling, automation, and CRM costs.", path: "/comparisons/pipedrive-alternatives/" },
  { title: "Pipedrive vs HubSpot: CRM Features and Fit", description: "Compare Pipedrive and HubSpot on sales pipelines, marketing tools, automation, pricing, and administration.", path: "/comparisons/pipedrive-vs-hubspot/" },
  { title: "Segment alternatives", description: "Compare customer data workflows, identity, pricing, and team requirements.", path: "/comparisons/segment-alternatives/" },
  { title: "Segment vs mParticle", description: "Compare data collection, identity, activation, and implementation.", path: "/comparisons/segment-vs-mparticle/" },
  { title: "Segment vs RudderStack", description: "Compare event collection, profiles, warehouse workflows, and governance.", path: "/comparisons/segment-vs-rudderstack/" },
  { title: "Salesforce Marketing Cloud Alternatives", description: "Compare Salesforce Marketing Cloud alternatives, including Adobe Marketo, Braze, HubSpot, and Oracle Responsys.", path: "/comparisons/salesforce-marketing-cloud-alternatives/" },
  { title: "Semrush alternatives", description: "Compare keyword research, audits, backlink data, and pricing limits.", path: "/comparisons/semrush-alternatives/" },
  { title: "Semrush vs Moz", description: "Compare keyword research, rank tracking, site audits, and plan limits.", path: "/comparisons/semrush-vs-moz/" },
  { title: "Systeme.io vs ClickFunnels: Pricing & Fit", description: "Compare Systeme.io and ClickFunnels on free plans, pricing, contacts, funnels, email, and team needs.", path: "/comparisons/systeme-io-vs-clickfunnels/" },
  { title: "Zoho CRM vs HubSpot", description: "Compare free tiers, sales workflows, permissions, and total costs.", path: "/comparisons/zoho-crm-vs-hubspot/" },
  { title: "Marketing Software Reviews", description: "Explore software reviews covering pricing, limitations, features, and fit for different teams.", path: "/reviews/" },
  { title: "monday.com review", description: "Review work management plans, boards, automation limits, and team access.", path: "/reviews/monday-com/" },
  { title: "Webflow review", description: "Review website design, CMS, collaboration, and pricing.", path: "/reviews/webflow/" },
  { title: "Thinkific review", description: "Review course creation, assessments, pricing, and team fit.", path: "/reviews/thinkific/" },
  { title: "ElevenLabs review", description: "Review voice tools, credit pricing, and licensing.", path: "/reviews/elevenlabs/" },
  { title: "Ahrefs review", description: "Review SEO research, site audits, pricing, and usage limits.", path: "/reviews/ahrefs/" },
  { title: "Brevo review", description: "Review email plans, sending limits, automation, and costs.", path: "/reviews/brevo/" },
  { title: "Close CRM Review: Features, Pricing, and Fit", description: "Review Close CRM for outbound sales teams, including calling, email, workflows, pricing, setup, limits, and alternatives.", path: "/reviews/close-crm/" },
  { title: "Kit review", description: "Review email plans, subscriber pricing, automation, and creator commerce.", path: "/reviews/kit/" },
  { title: "Klaviyo review", description: "Review ecommerce email, SMS, pricing, and integration requirements.", path: "/reviews/klaviyo/" },
  { title: "Mailchimp review", description: "Review email plans, billable contacts, automation limits, and overages.", path: "/reviews/mailchimp/" },
  { title: "Adobe Marketo Engage review", description: "Review automation, CRM integration, implementation, and pricing questions.", path: "/reviews/marketo/" },
  { title: "Systeme.io Review: Pricing, Features & Fit", description: "See what Systeme.io includes, its free plan limits, pricing, trade-offs, and who should consider it before building a funnel.", path: "/reviews/systeme-io/" },
  { title: "Zoho CRM review", description: "Review editions, the free plan, pipelines, permissions, and implementation.", path: "/reviews/zoho-crm/" },
  { title: "CRM ROI calculator", description: "Estimate investment return using your own incremental benefit and costs.", path: "/tools/crm-roi-calculator/" },
  { title: "Email marketing ROI calculator", description: "Estimate return using incremental benefit and campaign costs.", path: "/tools/email-marketing-roi-calculator/" },
  { title: "Marketing budget planner", description: "Allocate a budget across five categories using your own shares.", path: "/tools/marketing-budget-planner/" },
  { title: "MarTech stack cost calculator", description: "Estimate monthly and annualized costs from your own tool and seat assumptions.", path: "/tools/martech-stack-cost-calculator/" },
  { title: "Bulk UTM builder", description: "Create campaign tracking links in bulk and export them as CSV.", path: "/tools/bulk-utm-builder/" },
  { title: "Email subject line preview checker", description: "Check subject lines and preview text before sending.", path: "/tools/email-subject-line-preview-checker/" },
  { title: "Redirect mapper and generator", description: "Map redirects and check for chains and loops.", path: "/tools/redirect-mapper-generator/" },
  { title: "ROAS and break-even calculator", description: "Calculate return on ad spend and break-even ROAS.", path: "/tools/roas-break-even-calculator/" },
  { title: "SaaS CAC payback and LTV calculator", description: "Estimate acquisition cost, payback, and lifetime value.", path: "/tools/saas-cac-payback-ltv-calculator/" },
  { title: "Schema markup generator", description: "Generate JSON-LD markup for supported page types.", path: "/tools/schema-markup-generator/" },
  { title: "SERP title and meta pixel checker", description: "Measure title and meta description widths and preview snippets.", path: "/tools/serp-title-meta-pixel-checker/" },
  { title: "SPF, DKIM and DMARC record checker", description: "Check email DNS records and draft SPF and DMARC values.", path: "/tools/spf-dkim-dmarc-generator/" },
  { title: "SEO software: compare tools, pricing, and team fit", description: "Compare search research, site audits, reporting, and published plan limits.", path: "/best-tools/seo-software/", category: "Search tools" },
  { title: "Types of keywords in SEO: examples for marketers", description: "Understand intent, branded and long-tail terms, and how to map them to pages.", path: "/blog/types-of-keywords-in-seo/", category: "Search research" },
  { title: "Social media campaign examples: three approaches worth studying", description: "Study participation, shareable experiences, and brand commitments.", path: "/blog/social-media-campaign-examples/", category: "Campaign analysis" },
  { title: "Content marketing statistics: what the research says", description: "Read survey findings in context and avoid overstating what they prove.", path: "/blog/content-marketing-statistics/", category: "Marketing research" },
  { title: "B2C content marketing strategy", description: "Help customers compare, choose, use, and maintain products.", path: "/blog/b2c-content-marketing-strategy/", category: "Consumer marketing" },
  { title: "SEO content writing", description: "Turn a search question into a useful, sourced page.", path: "/blog/seo-content-writing/", category: "Search writing" },
  { title: "Email content strategy", description: "Plan useful messages around a clear subscriber promise.", path: "/blog/email-content-strategy/", category: "Email editorial planning" },
  { title: "Content engagement strategy", description: "Help readers complete useful tasks and investigate friction.", path: "/blog/content-engagement-strategy/", category: "Content experience" },
  { title: "Marketing KPIs: choose numbers that help you decide", description: "Choose and define measures that support real marketing decisions.", path: "/blog/marketing-kpis/", category: "Marketing measurement" },
  { title: "SEO project plan: turn a search audit into work you can ship", description: "Prioritize search work, assign owners, and verify changes after release.", path: "/blog/seo-project-plan/", category: "Search operations" },
  { title: "SEO visibility: what your search reports do and don't show", description: "Interpret search visibility metrics and investigate changes in context.", path: "/blog/seo-visibility/", category: "Search measurement" },
  { title: "Backlink building strategy: earn relevant references", description: "Earn relevant references, recover broken links, and avoid manipulative tactics.", path: "/blog/backlink-building-strategy/", category: "Search and digital PR" },
  { title: "SEO-friendly website design: a practical launch checklist", description: "Plan navigation, mobile layouts, technical access, and safer launches.", path: "/blog/seo-friendly-website-design/", category: "Website planning" },
  { title: "SEO vs SEM: organic and paid search compared", description: "Compare organic and paid search costs, control, timing, and measurement.", path: "/blog/seo-vs-sem/", category: "Search strategy" },
  { title: "How to choose keywords for SEO", description: "Map audience questions and search queries to useful, distinct pages.", path: "/blog/how-to-choose-keywords-for-seo/", category: "Search research" },
  { title: "Content optimization: how to improve an existing page", description: "Audit and improve an existing page without guessing at the problem.", path: "/blog/content-optimization/", category: "Content maintenance" },
  { title: "How to choose a content strategy agency", description: "Compare agencies and define deliverables, ownership, and handoff.", path: "/blog/content-strategy-agency/", category: "Content services" },
  { title: "AI content marketing: a practical editorial workflow", description: "Use AI assistance with a clear brief, source checks, and human review.", path: "/blog/ai-content-marketing/", category: "Content operations" },
  { title: "Global content strategy: plan and localize for each market", description: "Adapt useful content for each market and coordinate local review.", path: "/blog/global-content-strategy/", category: "Content strategy" },
  { title: "Content marketing for professional services: a practical guide", description: "Answer client questions and show expertise while protecting confidentiality.", path: "/blog/content-marketing-for-professional-services/", category: "Professional services" },
  { title: "Benefits of content marketing: what to expect and measure", description: "Assess potential benefits, the work involved, and the evidence behind results.", path: "/blog/benefits-of-content-marketing/", category: "Content strategy" },
  { title: "Content marketing vs advertising: how to choose and combine them", description: "Compare costs, control, and measurement before choosing how to reach readers.", path: "/blog/content-marketing-vs-advertising/", category: "Marketing decisions" },
  { title: "Content marketing vs digital marketing: how they fit together", description: "See how content fits into a broader digital marketing program.", path: "/blog/content-marketing-vs-digital-marketing/", category: "Marketing strategy" },
  { title: "Content marketing campaign: how to plan and measure one", description: "Plan a focused campaign around reader needs, distribution, and measurement.", path: "/blog/content-marketing-campaign/", category: "Content campaigns" },
  { title: "Content marketing storytelling: a practical guide", description: "Use stories to explain real decisions without losing the facts.", path: "/blog/content-marketing-storytelling/", category: "Content creation" },
  { title: "Content marketing case studies: how to build credible stories", description: "Collect customer evidence, verify outcomes, and explain their limits.", path: "/blog/content-marketing-case-studies/", category: "Customer evidence" },
  { title: "CRM cost and three-year TCO calculator", description: "Compare CRM quotes, seats, contact assumptions, onboarding, and renewal scenarios.", path: "/tools/crm-cost-calculator/", category: "CRM" },
  { title: "Customer identity resolution", description: "Connect customer records for permission-aware marketing workflows.", path: "/blog/customer-identity-resolution/", category: "Customer identity" },
  { title: "Deterministic vs probabilistic identity resolution", description: "Understand matching methods and the risks of incorrect links.", path: "/blog/deterministic-vs-probabilistic-identity-resolution/", category: "Customer identity" },
  { title: "Identity resolution algorithms", description: "Explore identity graphs, clustering, and durable identifiers.", path: "/blog/identity-resolution-algorithms/", category: "Customer identity" },
  { title: "Identity resolution technology", description: "Plan data sources, infrastructure, provenance, and governance.", path: "/blog/identity-resolution-technology/", category: "Customer identity" },
  { title: "AI identity resolution", description: "Evaluate model-based matching, confidence scores, and human review.", path: "/blog/ai-identity-resolution/", category: "Customer identity" },
  { title: "Identity resolution tools", description: "Compare identity platforms by architecture and operating requirements.", path: "/best-tools/identity-resolution-tools/", category: "Customer identity" },
  { title: "Identity resolution services", description: "Evaluate managed identity, onboarding, and data services.", path: "/best-tools/identity-resolution-services/", category: "Customer identity" },
  { title: "CDP vs dedicated identity resolution platform", description: "Compare built-in CDP matching and specialized identity systems.", path: "/comparisons/cdp-vs-identity-resolution-platforms/", category: "Customer identity" },
  { title: "Deterministic vs hybrid identity resolution", description: "Compare matching approaches and operational trade-offs.", path: "/comparisons/deterministic-vs-hybrid-identity-resolution/", category: "Customer identity" },
  { title: "Twilio Segment Unify review", description: "Assess identity rules and customer data workflows.", path: "/reviews/twilio-segment-unify/", category: "Customer identity" },
  { title: "Amperity review", description: "Assess customer identity matching and data operations.", path: "/reviews/amperity/", category: "Customer identity" },
  { title: "LiveRamp review", description: "Review identity resolution and data collaboration.", path: "/reviews/liveramp/", category: "Customer identity" },
  { title: "AWS Entity Resolution review", description: "Explore AWS matching workflows, pricing, and fit.", path: "/reviews/aws-entity-resolution/", category: "Customer identity" },
  { title: "Identity resolution stack and match-risk estimator", description: "Explore matching approaches without entering customer records.", path: "/tools/identity-resolution-stack-estimator/", category: "Customer identity" },
  { title: "Ad copy and landing page message-match checker", description: "Compare ad headlines, offers, CTAs, and target keywords against landing page hero copy before launch.", path: "/tools/ad-copy-landing-page-message-match-checker/", category: "Paid media & CRO" },
  { title: "Incrementality & holdout test planner", description: "Plan holdout or geo-lift tests to isolate true paid media lift before scaling budget.", path: "/tools/incrementality-holdout-planner/", category: "Paid media & CRO" },
  { title: "A/B test significance calculator", description: "Check whether an A/B test result is statistically significant using conversion rates, lift, p-value, and confidence interval.", path: "/tools/ab-test-significance-calculator/", category: "Paid media & CRO" },
  { title: "A/B test statistical significance: how to read results", description: "Learn how to interpret conversion rates, lift, p-value, and confidence interval before declaring an A/B test winner.", path: "/blog/a-b-test-statistical-significance/", category: "Experimentation" },
  { title: "MarTech vs AdTech: what each does and how they connect", description: "Understand the difference between MarTech and AdTech, how customer data moves between them, and what to check before connecting platforms.", path: "/blog/martech-vs-adtech/" },
  { title: "Top MarTech companies and platforms to shortlist", description: "Map leading MarTech categories, compare platform trade-offs, and build a shortlist against real team requirements.", path: "/blog/top-martech-companies-platforms/" },
  { title: "How to rank in AI search results: a practical guide", description: "Apply current search fundamentals to AI features with a realistic plan for content, indexing, and measurement.", path: "/blog/how-to-rank-in-ai-search-results/" },
  { title: "Schema markup for AI search: what it does", description: "Learn what schema markup can do for search, which structured data to use, and why it cannot guarantee AI citations.", path: "/blog/schema-markup-for-ai-search/" },
  { title: "Cookieless marketing strategies: a practical guide", description: "Plan cookieless marketing with consent-aware data, useful measurement, and tested workflows.", path: "/blog/cookieless-marketing-strategies/" },
  { title: "GDPR and CCPA for marketing teams: a checklist", description: "Map marketing data, notices, choices, vendors, and request handling with privacy counsel.", path: "/blog/gdpr-ccpa-marketing-compliance/" },
  { title: "Predictive marketing analytics: from model to decision", description: "Validate marketing forecasts and use scores responsibly without confusing prediction with causation.", path: "/blog/predictive-marketing-analytics/" },
  { title: "Paid media automation tools: a practical guide", description: "Compare paid media automation by bidding, budget, creative, and reporting tasks.", path: "/blog/paid-media-automation-tools/" },
  { title: "Programmatic SEO tools: build pages that help people", description: "Evaluate programmatic SEO workflows for data quality, useful page variation, technical checks, and maintenance.", path: "/blog/programmatic-seo-tools/" },
  { title: "Enterprise email marketing platforms: how to choose one", description: "Choose an enterprise email platform by deliverability, governance, data, integrations, and realistic operating cost.", path: "/blog/enterprise-email-marketing-platforms/" },
  { title: "Customer retention software: how to choose", description: "Choose retention software by the customer problem, data, channels, measurement, and team ownership.", path: "/blog/customer-retention-software/" },
  { title: "GA4 alternatives for enterprise teams", description: "Compare analytics alternatives by data control, reporting, product analytics, privacy, implementation, and operating cost.", path: "/blog/ga4-alternatives-for-enterprise/" },
  { title: "Dark social and customer journey analytics: a practical guide", description: "Use tagged links, self-reported attribution, CRM context, and privacy-aware journey analysis without overstating the evidence.", path: "/blog/dark-social-and-journey-analytics/" },
  { title: "MarTech trends: decisions to review in your stack", description: "Review practical decisions on AI, measurement, search, customer data, and integration using industry research.", path: "/blog/martech-trends/" },
  { title: "How to evaluate a MarTech vendor before you sign", description: "Evaluate MarTech vendors using real workflows, security and data checks, full contract costs, reference calls, and a scorecard your team can explain.", path: "/blog/martech-vendor-evaluation/" },
  { title: "MarTech consulting: how to hire help without losing ownership", description: "Choose a MarTech consultant with a clear scope, deliverables, secure data access, contract terms, knowledge transfer, and a plan for measuring results.", path: "/blog/martech-consulting-guide/" },
  { title: "Webinar platforms: how to choose and run a better event", description: "Evaluate webinar and virtual event platforms by accessibility, registration, speaker workflows, privacy, recording, integrations, and operating costs.", path: "/blog/webinar-virtual-event-platforms/" },
  { title: "Influencer marketing software: how to evaluate a platform", description: "Evaluate influencer marketing software by creator discovery, disclosure, contracts, approvals, measurement, data protection, and ongoing program costs.", path: "/blog/influencer-marketing-software/" },
  { title: "Retail media networks: how to plan and measure a campaign", description: "Plan retail media campaigns with clear objectives, placement checks, attribution windows, incrementality, data access, and a realistic operating budget.", path: "/blog/retail-media-networks-strategy/" },
  { title: "MarTech consolidation: reduce overlap without breaking the work", description: "Plan MarTech consolidation by mapping workflows, contracts, data, migration risks, operating costs, and the owners responsible for each transition.", path: "/blog/martech-consolidation-strategy/" },
  { title: "Ad fraud and invalid traffic: how to investigate a suspicious campaign", description: "Investigate ad fraud and invalid traffic by reviewing measurement scope, supply paths, placement evidence, discrepancies, contracts, and remediation.", path: "/blog/ad-fraud-invalid-traffic-detection/" },
  { title: "Enterprise social media management: a practical operating guide", description: "Plan enterprise social media management around account access, approvals, customer replies, reporting, accessibility, and realistic operating costs.", path: "/blog/enterprise-social-media-management/" },
  { title: "B2B SEO and topical authority: build a useful search strategy", description: "Build a B2B SEO strategy with audience research, clear page intent, useful topic clusters, technical checks, measurement, and ongoing content reviews.", path: "/blog/b2b-seo-topical-authority/" },
  { title: "Marketing technologist skills: what the role needs and how to build them", description: "Develop marketing technologist skills through workflow mapping, data quality, integration, measurement, governance, and practical cross-team projects.", path: "/blog/marketing-technologist-skills/" },
  { title: "Customer lifetime value prediction: how to build a useful forecast", description: "Learn how to estimate customer lifetime value, choose a forecast horizon, check model accuracy, and use predictions responsibly in marketing decisions.", path: "/blog/customer-lifetime-value-prediction/" },
  { title: "Identity resolution platforms: how to evaluate customer matching", description: "Evaluate identity resolution platforms by match quality, data ownership, privacy controls, correction workflows, costs, and operational requirements.", path: "/blog/identity-resolution-platforms/", category: "Customer identity" },
  { title: "Consent management platforms: what to test before you choose one", description: "Evaluate consent management platforms by consent choices, tag controls, testing, records, integrations, accessibility, costs, and ongoing ownership.", path: "/blog/consent-management-platforms/" },
  { title: "CRO and A/B testing software: how to choose a tool you can trust", description: "Choose conversion rate optimization and A/B testing software using experiment design, implementation checks, statistical safeguards, and operating costs.", path: "/blog/cro-and-ab-testing-software/" },
  { title: "Conversational marketing platforms: how to choose without losing the human handoff", description: "Evaluate conversational marketing platforms by customer needs, routing, human handoffs, data controls, integrations, measurement, and full operating costs.", path: "/blog/conversational-marketing-platforms/" },
  { title: "Sales enablement and MarTech: fixing the handoff between teams", description: "Align sales enablement and marketing technology with shared content, reliable CRM handoffs, clear ownership, customer feedback, and useful measurement.", path: "/blog/sales-enablement-martech-alignment/" },
  { title: "Customer feedback tools: how to collect comments your team can act on", description: "Choose customer feedback tools by testing collection, accessibility, analysis, privacy, follow-up, integrations, and the work required to act on findings.", path: "/blog/customer-feedback-voice-of-customer-tools/" },
  { title: "Digital experience platforms: what to check before you choose a DXP", description: "Evaluate digital experience platforms by authoring, content delivery, integrations, accessibility, governance, implementation effort, and operating costs.", path: "/blog/digital-experience-platforms/" },
  { title: "Interactive email and SMS tools: choose the action before the feature", description: "Evaluate interactive email and SMS tools with accessible fallbacks, channel-specific permissions, reliable testing, useful measurement, and clear costs.", path: "/blog/interactive-email-and-sms-tools/" },
  { title: "Technology content marketing: how to make technical information useful", description: "Plan technology content marketing with audience research, technical review, useful examples, distribution, maintenance, and responsible measurement.", path: "/blog/technology-content-marketing/" },
  { title: "Content creation for beginners", description: "Turn a reader question into a useful first marketing asset.", path: "/blog/content-creation-for-beginners/", category: "Content creation" },
  { title: "Content marketing formats", description: "Choose formats by reader task, evidence, and maintenance.", path: "/blog/content-marketing-formats/", category: "Content creation" },
  { title: "Content repurposing", description: "Adapt existing work while preserving context and permissions.", path: "/blog/content-repurposing/", category: "Content operations" },
  { title: "Website content development", description: "Plan, connect, and maintain pages around reader tasks.", path: "/blog/website-content-development/", category: "Website content" },
  { title: "Social media content strategy", description: "Plan useful posts, reviews, and audience responses.", path: "/blog/social-media-content-strategy/", category: "Social content" },
  { title: "Content writing tips for marketers", description: "Write clear answers and edit claims against evidence.", path: "/blog/content-writing-tips-for-marketers/", category: "Content writing" },
  { title: "Video content strategy", description: "Plan accessible, accurate demonstrations and discussions.", path: "/blog/video-content-strategy/", category: "Content formats" },
  { title: "Visual content marketing", description: "Make charts, diagrams, and screenshots useful and accessible.", path: "/blog/visual-content-marketing/", category: "Content formats" },
  { title: "B2B content marketing strategy: a practical guide", description: "Build a B2B content marketing strategy around buyer questions, evidence, sales handoffs, and measurement.", path: "/blog/b2b-content-marketing-strategy/", category: "B2B content strategy" },
  { title: "SaaS content marketing: build a useful program", description: "Plan content for software evaluation, trials, onboarding, and ongoing customer use.", path: "/blog/saas-content-marketing/", category: "Software content" },
  { title: "Content marketing for small business: a plan you can maintain", description: "Answer customer questions with a manageable publishing and measurement plan.", path: "/blog/content-marketing-for-small-business/", category: "Small-business content" },
  { title: "B2B content marketing examples: four useful programs to study", description: "Study observable resource and learning programs, with clear evidence limits.", path: "/blog/b2b-content-marketing-examples/", category: "B2B content strategy" },
  { title: "B2B content research: find the questions worth answering", description: "Find buyer questions using interviews, support evidence, and search data.", path: "/blog/b2b-content-research/", category: "B2B audience research" },
  { title: "Content marketing vs product marketing: where the work meets", description: "Clarify roles, claims, and handoffs between content and product marketing.", path: "/blog/content-marketing-vs-product-marketing/", category: "Team alignment" },
  { title: "B2B vs B2C content marketing: differences that matter", description: "Compare audience decisions, evidence, and channels without stereotypes.", path: "/blog/b2b-vs-b2c-content-marketing/", category: "Content strategy" },
  { title: "Ecommerce content marketing: help shoppers choose and use products", description: "Help shoppers compare products, check details, and find useful support.", path: "/blog/ecommerce-content-marketing-strategy/", category: "Ecommerce content" },
  { title: "Content marketing for tech startups: a plan that can change with you", description: "Plan around early buyer questions, product evidence, and changing priorities.", path: "/blog/content-marketing-for-tech-startups/", category: "Startup content" },
  { title: "Content marketing strategy: a practical guide", description: "Choose an audience, set a clear direction, and build a content marketing strategy your team can maintain.", path: "/blog/content-marketing-strategy/", category: "Content strategy" },
  { title: "Content marketing plan: turn strategy into action", description: "Turn strategic priorities into owners, resources, decisions, and a workable content marketing schedule.", path: "/blog/content-marketing-plan/", category: "Content operations" },
  { title: "Content marketing goals and objectives: how to set and measure them", description: "Connect content work to measurable outcomes without mistaking activity for impact.", path: "/blog/content-marketing-goals-and-objectives/", category: "Measurement" },
  { title: "Content marketing framework: a practical operating model", description: "Use a practical sequence to scope, create, distribute, measure, and maintain content.", path: "/blog/content-marketing-framework/", category: "Content strategy" },
  { title: "Content strategy template: a practical planning worksheet", description: "Work through a reusable brief for audience, purpose, evidence, ownership, and review.", path: "/blog/content-strategy-template/", category: "Planning resource" },
  { title: "Blog content strategy: how to plan a useful blog", description: "Plan a blog around distinct reader needs, useful coverage, publishing, and upkeep.", path: "/blog/blog-content-strategy/", category: "Editorial planning" },
  { title: "Digital content strategy: coordinate content across channels", description: "Coordinate useful content across web, email, social, and other digital touchpoints.", path: "/blog/digital-content-strategy/", category: "Digital strategy" },
  { title: "Data-driven content marketing: use evidence to make better decisions", description: "Use research and performance evidence to choose, improve, or retire content.", path: "/blog/data-driven-content-marketing/", category: "Content measurement" },
  { title: "Content marketing team: roles, responsibilities, and handoffs", description: "Set clear roles, review responsibilities, and workable team handoffs.", path: "/blog/content-marketing-team/", category: "Content operations" },
  { title: "How to create a content calendar that your team can maintain", description: "Build a content calendar around audience needs, ownership, review stages, and realistic publishing dates.", path: "/blog/how-to-create-a-content-calendar/", category: "Editorial planning" },
  { title: "Content creation workflow: roles, reviews, and handoffs", description: "Design a practical content workflow with clear stages, accountable owners, useful reviews, and fewer stalled handoffs.", path: "/blog/content-creation-workflow/", category: "Content operations" },
  { title: "Content distribution strategy: choose channels and measure", description: "Choose content distribution channels by audience fit, assign owners, adapt messages, and interpret results without overclaiming.", path: "/blog/content-distribution-strategy/", category: "Content distribution" },
  { title: "Content syndication: a practical guide to distribution partnerships", description: "Plan content syndication with clear permissions, audience fit, canonical and indexing checks, governance, and a practical way to evaluate results.", path: "/blog/content-syndication/", category: "Content distribution" },
  { title: "How to measure content marketing and make better decisions", description: "Measure content marketing with a goal-to-KPI plan, Search Console and GA4 checks, and a hypothetical example that turns results into an action.", path: "/blog/content-marketing-measurement/", category: "Content measurement" },
  { title: "Content marketing ROI: a practical formula and example", description: "Estimate content marketing ROI by defining costs, separating attributable from incremental benefits, documenting assumptions, and testing timing limits.", path: "/blog/content-marketing-roi/", category: "Content measurement" },
  { title: "Content marketing for lead generation: build a useful next step", description: "Build a practical content-to-lead journey with useful offers, low-friction forms, thoughtful qualification, and sales handoffs that respect readers.", path: "/blog/content-marketing-lead-generation/", category: "Demand generation" },
  { title: "Content marketing funnel: map questions, not just stages", description: "Map buyer questions to a practical content marketing funnel, from early understanding to evaluation, without treating stages as a straight-line path.", path: "/blog/content-marketing-funnel/", category: "Content strategy" },
  { title: "Content marketing examples: four programs you can actually study", description: "Study four observable content marketing examples from HubSpot, Patagonia, LEGO Ideas, and Red Bull Media House, with lessons and limits for your team.", path: "/blog/content-marketing-examples/", category: "Content strategy" },
  { title: "B2B email marketing: build a useful program", description: "Plan a B2B email marketing program with useful signup offers, relevant messages, sound data practices, reliable delivery, and meaningful measurement.", path: "/blog/b2b-email-marketing-guide/" },
  { title: "Omnichannel marketing orchestration: a practical guide", description: "Plan omnichannel marketing orchestration around customer journeys, channel preferences, reliable handoffs, manageable frequency, and measurement.", path: "/blog/omnichannel-marketing-orchestration/" },
  { title: "Server-side tagging: planning, testing, and trade-offs", description: "Understand server-side tagging, map data flows, estimate operating costs, test consent and event quality, and plan a safe, well-monitored migration.", path: "/blog/server-side-tagging-guide/" },
  { title: "Composable and headless MarTech: a practical guide", description: "Understand composable and headless MarTech, compare architecture trade-offs, and plan ownership, integrations, costs, and a manageable initial pilot.", path: "/blog/composable-and-headless-martech/" },
  { title: "CRM and marketing automation integration: a practical guide", description: "Plan a CRM and marketing automation integration with clear field ownership, preference handling, reliable lead handoffs, testing, and monitoring.", path: "/blog/crm-marketing-automation-integration/" },
  { title: "Marketing mix modeling tools: how to evaluate them", description: "Evaluate marketing mix modeling tools by data requirements, causal assumptions, uncertainty, validation, operating costs, and decision usefulness.", path: "/blog/marketing-mix-modeling-tools/" },
  { title: "ABM software and intent data: a practical guide", description: "Evaluate account-based marketing software and intent data using clear account selection, signal definitions, sales handoffs, privacy, and measurement.", path: "/blog/abm-software-and-intent-data/" },
  { title: "AI personalization and segmentation: a practical guide", description: "Plan AI personalization and segmentation with useful customer goals, appropriate data, human review, controlled testing, and careful ongoing monitoring.", path: "/blog/ai-personalization-and-segmentation/" },
  { title: "Reverse ETL and data clean rooms: a marketer's guide", description: "Understand how reverse ETL and data clean rooms differ, where each fits, and how to assess data governance, operations, costs, and practical limitations.", path: "/blog/reverse-etl-and-data-clean-rooms/" },
  { title: "Marketing project management software: how to choose", description: "Choose marketing project management software by testing real campaign planning, approvals, dependencies, reporting, access, costs, and team adoption.", path: "/blog/marketing-project-management-software/" },
  {
    title: "Generative engine optimization: a practical guide",
    description: "Understand generative engine optimization, what Google says about AI search, and how to improve content and measure visibility without chasing shortcuts.",
    path: "/blog/generative-engine-optimization-geo/",
  },
  {
    title: "Agentic AI in marketing: uses, risks, and evaluation",
    description: "Understand agentic AI in marketing, compare agents with fixed workflows, and evaluate practical uses, permissions, testing, costs, and human oversight.",
    path: "/blog/agentic-ai-in-marketing/",
  },
  {
    title: "AI marketing governance: a practical guide",
    description: "Build an AI marketing governance process for approvals, data protection, human review, vendor assessment, incident response, and ongoing oversight.",
    path: "/blog/ai-marketing-governance-and-ethics/",
  },
  {
    title: "Prompt engineering for marketers: practical examples",
    description: "Learn how to write, test, and improve marketing prompts with practical examples, safe inputs, clear review criteria, and reliable source checks.",
    path: "/blog/prompt-engineering-for-marketers/",
  },
  {
    title: "Incrementality testing in marketing: a practical guide",
    description: "Learn how marketing incrementality tests work, compare holdouts and geographic tests, calculate lift, and interpret uncertainty before changing budgets.",
    path: "/blog/incrementality-testing-in-marketing/",
  },
  {
    title: "First-party and zero-party data: a practical guide",
    description: "Learn the difference between first-party and zero-party data, plan useful collection, manage preferences, and maintain accurate customer information.",
    path: "/blog/first-party-and-zero-party-data/",
  },
  {
    title: "MarTech ROI calculation: costs, benefits, and examples",
    description: "Calculate marketing technology ROI with a clear cost boundary, defensible benefit estimates, sensitivity analysis, and a worked example.",
    path: "/blog/martech-roi-calculation/",
  },
  {
    title: "MarTech stack audit checklist: costs, data, and workflows",
    description: "Audit your MarTech stack with a practical checklist for software inventory, contracts, workflows, data flows, access, overlap, and next steps.",
    path: "/blog/martech-stack-audit-checklist/",
  },
  {
    title: "Lifecycle marketing automation: workflows and examples",
    description: "Plan lifecycle marketing automation around customer needs, useful triggers, communication preferences, reliable handoffs, and ongoing measurement.",
    path: "/blog/lifecycle-marketing-automation/",
  },
  {
    title: "Email marketing for restaurants: a practical guide",
    description: "Plan restaurant email marketing with useful signup options, relevant messages, manageable campaigns, deliverability checks, and responsible measurement.",
    path: "/blog/email-marketing-for-restaurants/",
  },
  {
    title: "B2B marketing automation best practices: a practical guide",
    description:
      "Plan B2B marketing automation around useful customer journeys, reliable CRM data, clear sales handoffs, consent, testing, and ongoing measurement.",
    path: "/blog/b2b-marketing-automation-best-practices/",
  },
  {
    title: "Marketing attribution models: a practical guide",
    description:
      "Compare marketing attribution models, understand their limits, and learn how to choose a model, validate tracking, and report results responsibly.",
    path: "/blog/marketing-attribution-models/",
  },
  {
    title: "How to build a MarTech stack: a practical guide",
    description:
      "Build a practical MarTech stack: inventory tools, map customer workflows, plan integrations, assign owners, and measure costs and team performance.",
    path: "/blog/martech-stack-guide/",
  },
  {
    title: "What is MarTech? A practical guide to marketing technology",
    description:
      "Learn what MarTech means, how a marketing technology stack works, which tools teams use, and how to choose and manage them without unnecessary complexity.",
    path: "/blog/what-is-martech/",
  },
  {
    title: "Lead routing and enrichment: a practical guide for B2B teams",
    description:
      "Build a reliable lead routing and enrichment process: match accounts, assign owners, handle missing data, monitor failures, and improve response times.",
    path: "/blog/lead-routing-and-enrichment/",
  },
  {
    title: "RevOps tech stack: a practical guide for growing teams",
    description:
      "Build a RevOps tech stack around shared revenue workflows. Map CRM, routing, reporting, integrations, ownership, and practical rollout and governance checks.",
    path: "/blog/revops-tech-stack-guide/",
  },
  {
    title: "What is CRM? A practical guide to CRM systems",
    description:
      "Learn what CRM means, how customer relationship management systems work, which features to consider, and how to plan a practical rollout for your team.",
    path: "/blog/what-is-crm/",
  },
  {
    title: "CDP vs CRM vs DMP: how do they differ?",
    description:
      "Compare CDPs, CRMs, and DMPs by their data, users, and typical applications, then plan how the right systems should connect for your team.",
    path: "/blog/cdp-vs-crm-vs-dmp/",
  },
  {
    title: "B2B lead scoring models: a practical guide",
    description:
      "Compare B2B lead scoring models and learn how to combine fit and engagement, set thresholds, involve sales, and review results as your business changes.",
    path: "/blog/b2b-lead-scoring-models/",
  },
  {
    title: "Best CRM Software: 5 Picks Compared by Price and Fit",
    description:
      "The best CRM software, compared. HubSpot, Salesforce, Pipedrive, Zoho CRM and Freshsales ranked with real pricing, pros, cons and who each one suits.",
    path: "/best-tools/crm-software/",
  },
  {
    title: "Best Marketing Automation Software: 6 Picks Compared",
    description:
      "The best marketing automation software, compared. HubSpot, ActiveCampaign, Klaviyo, Brevo, Marketo Engage and Salesforce Marketing Cloud ranked with real pricing.",
    path: "/best-tools/marketing-automation/",
  },
  {
    title: "Best Marketing Analytics and Attribution Software: 6 Picks Compared",
    description:
      "The best marketing analytics and attribution software. Dreamdata, Google Analytics 4, Triple Whale, HubSpot, Ruler Analytics and Mixpanel compared on price, models and fit.",
    path: "/best-tools/analytics-attribution/",
  },
  {
    title: "Best Email Marketing Software: 6 Top Picks Compared by Price and Fit",
    description:
      "The best email marketing software, compared. ActiveCampaign, HubSpot, Klaviyo, MailerLite, Brevo and Mailchimp ranked with real pricing, pros, cons and who each one suits.",
    path: "/best-tools/email-marketing/",
  },
  {
    title: "Best AI Marketing Tools: 8 Picks Ranked by Real Value",
    description:
      "The best AI marketing tools, compared. ChatGPT Business, Claude, Canva, HubSpot Breeze, Semrush, Jasper, Surfer and Descript with verified pricing, scores, pros and cons.",
    path: "/best-tools/ai-marketing-tools/",
  },
  {
    title: "ActiveCampaign vs HubSpot: Pricing, Features and Which to Choose",
    description:
      "ActiveCampaign vs HubSpot compared: verified pricing by contact count and team size, automation, CRM, AI, ease of use, support and a clear verdict.",
    path: "/comparisons/activecampaign-vs-hubspot/",
  },
  {
    title: "HubSpot vs Salesforce: Pricing, Features and Which to Choose",
    description:
      "HubSpot vs Salesforce compared: verified pricing at 5 and 25 users, features, ease of use, integrations, support, pros and cons, and a clear verdict.",
    path: "/comparisons/hubspot-vs-salesforce/",
  },
  {
    title: "Semrush vs Ahrefs: Pricing, Features and Which to Choose",
    description:
      "Semrush vs Ahrefs compared: verified pricing for a solo user and a small agency, features, data, ease of use, integrations, support and a clear verdict.",
    path: "/comparisons/semrush-vs-ahrefs/",
  },
  {
    title: "ActiveCampaign Review: Features, Pricing, Pros and Cons",
    description:
      "My ActiveCampaign review: email marketing, automation, Enhanced CRM add-ons, pricing, pros, cons and alternatives.",
    path: "/reviews/activecampaign/",
  },
  {
    title: "HubSpot Review: Features, Pricing, Pros and Cons",
    description:
      "My HubSpot review: Smart CRM, Marketing, Sales, Service and Content Hub, pricing, pros, cons and alternatives.",
    path: "/reviews/hubspot/",
  },
  {
    title: "Pipedrive Review: Features, Pricing, Pros and Cons",
    description:
      "My Pipedrive review: the visual pipeline, automations, AI features, add-ons, pricing, pros, cons and alternatives.",
    path: "/reviews/pipedrive/",
  },
  {
    title: "Salesforce Review: Features, Pricing, Pros and Cons",
    description:
      "My Salesforce review: Sales Cloud, editions, Agentforce AI, Data 360, pricing, pros, cons and alternatives.",
    path: "/reviews/salesforce/",
  },
  {
    title: "Semrush Review: Features, Pricing, Pros and Cons",
    description:
      "My Semrush review: keyword research, site audits, position tracking, backlinks, plan details, pros, cons and alternatives.",
    path: "/reviews/semrush/",
  },
  {
    title: "CRM implementation checklist: a practical rollout plan",
    description:
      "A vendor-neutral CRM implementation checklist covering process design, data cleanup, configuration, migration, piloting, training, and adoption.",
    path: "/blog/crm-implementation-checklist/",
  },
  {
    title: "Google Search Console: a monthly review workflow",
    description:
      "A practical monthly Google Search Console review for marketers: compare performance, find useful queries, investigate page changes, and choose a next action.",
    path: "/blog/google-search-console-monthly-review/",
  },
  {
    title: "UTM campaign tracking: a practical naming guide",
    description:
      "Learn how to build consistent UTM campaign URLs, choose source and medium values, avoid fragmented reports, and check campaign traffic in Google Analytics.",
    path: "/blog/utm-campaign-tracking-guide/",
  },
  {
    title: "Email deliverability checklist: authenticate, send, and monitor",
    description:
      "A practical email deliverability checklist for marketers covering SPF, DKIM, DMARC, consent, unsubscribe handling, list quality, and ongoing monitoring.",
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
      title: draft.h1,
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
  const items = [...posts, ...draftPosts]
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
