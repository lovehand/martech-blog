import { author } from "./author.ts";
import type { FAQ, FAQCategory } from "./faq-library/model.ts";
import marketingTechnology from "./faq-library/categories/marketing-technology.ts";
import marketingAutomation from "./faq-library/categories/marketing-automation.ts";
import crmSoftware from "./faq-library/categories/crm-software.ts";
import customerEngagement from "./faq-library/categories/customer-engagement.ts";
import leadManagement from "./faq-library/categories/lead-management.ts";
import seo from "./faq-library/categories/seo.ts";
import emailMarketing from "./faq-library/categories/email-marketing.ts";
import ppcAdvertising from "./faq-library/categories/ppc-advertising.ts";
import socialMediaMarketing from "./faq-library/categories/social-media-marketing.ts";
import contentMarketing from "./faq-library/categories/content-marketing.ts";
import conversionRateOptimization from "./faq-library/categories/conversion-rate-optimization.ts";
import marketingAnalytics from "./faq-library/categories/marketing-analytics.ts";
import googleAnalytics4 from "./faq-library/categories/google-analytics-4.ts";
import marketingAttribution from "./faq-library/categories/marketing-attribution.ts";
import marketingMixModeling from "./faq-library/categories/marketing-mix-modeling.ts";
import incrementalityTesting from "./faq-library/categories/incrementality-testing.ts";
import marketingReporting from "./faq-library/categories/marketing-reporting.ts";
import customerDataPlatforms from "./faq-library/categories/customer-data-platforms.ts";
import firstPartyData from "./faq-library/categories/first-party-data.ts";
import identityResolution from "./faq-library/categories/identity-resolution.ts";
import consentManagement from "./faq-library/categories/consent-management.ts";
import dataGovernance from "./faq-library/categories/data-governance.ts";
import dataIntegrity from "./faq-library/categories/data-integrity.ts";
import programmaticAdvertising from "./faq-library/categories/programmatic-advertising.ts";
import adServers from "./faq-library/categories/ad-servers.ts";
import accountBasedMarketing from "./faq-library/categories/account-based-marketing.ts";
import connectedTvAdvertising from "./faq-library/categories/connected-tv-advertising.ts";
import aiMarketing from "./faq-library/categories/ai-marketing.ts";
import marketingDataEngineering from "./faq-library/categories/marketing-data-engineering.ts";
import dataWarehouses from "./faq-library/categories/data-warehouses.ts";
import dataIntegration from "./faq-library/categories/data-integration.ts";

export type { EditorialStatus, FAQ, FAQCategory, FAQSource, PublicationStatus, ResearchSource } from "./faq-library/model.ts";

export const faqGroups = [
  {
    name: "Marketing Technology Fundamentals",
    description: "Compare core marketing systems, understand how they fit together, and plan a stack around your team's needs.",
    icon: "group-fundamentals"
  },
  {
    name: "Digital Marketing Channels",
    description: "Explore search, email, paid media, social, content, and conversion work, from channel setup to performance improvement.",
    icon: "group-channels"
  },
  {
    name: "Analytics and Measurement",
    description: "Learn how to collect, interpret, and report marketing results, including how attribution differs from causal measurement.",
    icon: "group-measurement"
  },
  {
    name: "Customer Data and Privacy",
    description: "Understand how customer data is collected, connected, governed, and used with appropriate privacy and consent controls.",
    icon: "group-privacy"
  },
  {
    name: "Advertising Technology",
    description: "See how ad buying, delivery, targeting, and measurement work across programmatic, ad-serving, account-based, and connected TV.",
    icon: "group-advertising"
  },
  {
    name: "AI and Data Infrastructure",
    description: "Explore how AI workflows and data infrastructure connect, transform, store, and safeguard marketing information.",
    icon: "group-infrastructure"
  }
];

export const faqCategories: FAQCategory[] = [
  { slug: "marketing-technology", name: "Marketing Technology", group: faqGroups[0].name, description: "Core concepts, software categories, and platform choices.", icon: "marketing-technology", status: "Published" },
  { slug: "marketing-automation", name: "Marketing Automation", group: faqGroups[0].name, description: "Workflows, lead nurture, campaign operations, and automation tools.", icon: "marketing-automation", status: "Published" },
  { slug: "crm-software", name: "CRM Software", group: faqGroups[0].name, description: "CRM selection, implementation, data, workflows, and reporting.", icon: "crm-software", status: "Published" },
  { slug: "customer-engagement", name: "Customer Engagement Platforms", group: faqGroups[0].name, description: "Customer journeys, engagement channels, and unified profiles.", icon: "customer-engagement", status: "Published" },
  { slug: "lead-management", name: "Lead Management and Scoring", group: faqGroups[0].name, description: "Lead capture, qualification, scoring, routing, and enrichment.", icon: "lead-management", status: "Published" },
  { slug: "seo", name: "Search Engine Optimization", group: faqGroups[1].name, description: "Organic search strategy, technical SEO, and measurement.", icon: "seo", status: "Published" },
  { slug: "email-marketing", name: "Email Marketing", group: faqGroups[1].name, description: "Email strategy, automation, deliverability, and performance.", icon: "email-marketing", status: "Published" },
  { slug: "ppc-advertising", name: "PPC Advertising", group: faqGroups[1].name, description: "Paid search, campaign setup, bids, attribution, and optimization.", icon: "ppc-advertising", status: "Published" },
  { slug: "social-media-marketing", name: "Social Media Marketing", group: faqGroups[1].name, description: "Social strategy, publishing, engagement, and channel reporting.", icon: "social-media-marketing", status: "Published" },
  { slug: "content-marketing", name: "Content Marketing", group: faqGroups[1].name, description: "Planning, production, distribution, measurement, and reuse.", icon: "content-marketing", status: "Published" },
  { slug: "conversion-rate-optimization", name: "Conversion Rate Optimization", group: faqGroups[1].name, description: "Testing, landing pages, measurement, and conversion analysis.", icon: "conversion-rate-optimization", status: "Published" },
  { slug: "marketing-analytics", name: "Marketing Analytics", group: faqGroups[2].name, description: "Campaign data, dashboards, KPI design, and analysis.", icon: "marketing-analytics", status: "Published" },
  { slug: "google-analytics-4", name: "Google Analytics 4", group: faqGroups[2].name, description: "GA4 setup, events, attribution, reporting, and analysis.", icon: "google-analytics-4", status: "Published" },
  { slug: "marketing-attribution", name: "Marketing Attribution", group: faqGroups[2].name, description: "Attribution models, measurement limits, and channel evaluation.", icon: "marketing-attribution", status: "Published" },
  { slug: "marketing-mix-modeling", name: "Marketing Mix Modeling", group: faqGroups[2].name, description: "Aggregate media measurement, model inputs, and interpretation.", icon: "marketing-mix-modeling", status: "Published" },
  { slug: "incrementality-testing", name: "Incrementality Testing", group: faqGroups[2].name, description: "Experiments, holdouts, causal measurement, and test design.", icon: "incrementality-testing", status: "Published" },
  { slug: "marketing-reporting", name: "Marketing Data and Reporting", group: faqGroups[2].name, description: "Reliable reports, reporting definitions, and data operations.", icon: "marketing-reporting", status: "Published" },
  { slug: "customer-data-platforms", name: "Customer Data Platforms", group: faqGroups[3].name, description: "Customer profiles, identity, activation, and platform evaluation.", icon: "customer-data-platforms", status: "Published" },
  { slug: "first-party-data", name: "First-Party Data", group: faqGroups[3].name, description: "First-party collection, consent, quality, and activation.", icon: "first-party-data", status: "Published" },
  { slug: "identity-resolution", name: "Identity Resolution", group: faqGroups[3].name, description: "Customer identifiers, matching methods, graphs, and privacy.", icon: "identity-resolution", status: "Published" },
  { slug: "consent-management", name: "Consent and Privacy Management", group: faqGroups[3].name, description: "Consent collection, preference handling, and privacy controls.", icon: "consent-management", status: "Published" },
  { slug: "data-governance", name: "Data Governance and Quality", group: faqGroups[3].name, description: "Ownership, definitions, controls, lineage, and data quality.", icon: "data-governance", status: "Published" },
  { slug: "data-integrity", name: "Data Integrity", group: faqGroups[3].name, description: "Accuracy, consistency, validation, and protection of reliable data.", icon: "data-integrity", status: "Published" },
  { slug: "programmatic-advertising", name: "Programmatic Advertising", group: faqGroups[4].name, description: "Bidding, exchanges, audience targeting, measurement, and supply.", icon: "programmatic-advertising", status: "Published" },
  { slug: "ad-servers", name: "Ad Servers and AdTech", group: faqGroups[4].name, description: "Ad delivery, tracking, measurement, and advertising systems.", icon: "ad-servers", status: "Published" },
  { slug: "account-based-marketing", name: "Account-Based Marketing", group: faqGroups[4].name, description: "Account selection, targeting, orchestration, and ABM measurement.", icon: "account-based-marketing", status: "Published" },
  { slug: "connected-tv-advertising", name: "Connected TV Advertising", group: faqGroups[4].name, description: "CTV buying, audience targeting, measurement, and attribution.", icon: "connected-tv-advertising", status: "Published" },
  { slug: "ai-marketing", name: "AI in Marketing", group: faqGroups[5].name, description: "Responsible AI use, workflows, automation, and marketing tools.", icon: "ai-marketing", status: "Published" },
  { slug: "marketing-data-engineering", name: "Marketing Data Engineering", group: faqGroups[5].name, description: "Pipelines, transformations, monitoring, and reusable data systems.", icon: "marketing-data-engineering", status: "Published" },
  { slug: "data-warehouses", name: "Data Warehouses and Data Lakes", group: faqGroups[5].name, description: "Storage architecture, schemas, access, governance, and cost.", icon: "data-warehouses", status: "Published" },
  { slug: "data-integration", name: "Data Integration and Pipelines", group: faqGroups[5].name, description: "Connecting sources, transformations, synchronization, and operations.", icon: "data-integration", status: "Published" }
];

export function getFaqSubtopicDescription(categoryName: string, subtopic: string): string {
  const label = subtopic.toLowerCase();
  const category = categoryName.toLowerCase();

  if (label === "core concepts") return `Start with the terms and distinctions that define ${category} and its role.`;
  if (/related systems|related concepts/.test(label)) return `Compare nearby concepts and platforms, including where their responsibilities differ.`;
  if (/retrieval/.test(label)) return `Understand how source information is retrieved as context and why data access and quality matter.`;
  if (/intent|targeting|audience|segmentation|keywords|account|qualification|scoring|enrichment/.test(label)) {
    return `Understand how audiences, identifiers, and targeting signals are selected and applied.`;
  }
  if (/profiles|personalization|activation|collection and use/.test(label)) {
    return `Explore how customer and campaign information is selected and used in marketing experiences.`;
  }
  if (/test|experiment/.test(label)) return `Understand how to design and run tests, including the choices that affect reliable comparisons.`;
  if (/content|creative|publishing|design|distribution|production|format/.test(label)) {
    return `Plan how content or creative is produced, delivered, and improved for its intended audience.`;
  }
  if (/measurement|reporting|metrics|results|analytics|attribution|analysis|interpretation|verification/.test(label)) {
    return `Learn what to measure for ${category}, how to interpret the results, and where the measures have limits.`;
  }
  if (/privacy|consent|permission|compliance|retention|protection|security|access/.test(label)) {
    return `Review how privacy expectations, permissions, and safeguards affect the collection and use of information.`;
  }
  if (/governance and tools/.test(label)) {
    return `Compare governance tools and how they support ownership, definitions, and controls.`;
  }
  if (/governance/.test(label)) {
    return `Clarify the rules, ownership, and controls that keep ${category} consistent and accountable.`;
  }
  if (label === "architecture and fit") {
    return `Compare architecture options against the data model, existing stack, and operating constraints.`;
  }
  if (/tool|platform|service/.test(label)) {
    return `Compare the platforms and tools used for ${category}, including their fit and trade-offs.`;
  }
  if (/migration|setup|implementation|operation|workflow|orchestration|integration|pipeline|process|ownership|role|handoff|adoption|triggers|journey|automation/.test(label)) {
    return `Plan how to set up, connect, and operate ${category} within existing processes.`;
  }
  if (/planning|strategy|research|selection|evaluation|decision|diagnosis|comparison|fit|method|use case/.test(label)) {
    return `Connect goals and audience needs to practical choices for ${category}.`;
  }
  if (/quality|integrity|validation|definition|metadata|records|collection|capture|identifier|preparation/.test(label)) {
    return `See how information for ${category} is collected, organized, checked, and kept reliable.`;
  }
  if (/cost|budget|roi|resource/.test(label)) {
    return `Assess the costs, budgets, and resource trade-offs tied to ${category}.`;
  }
  if (/architecture|model|warehouse|database|transformation|freshness|bigquery/.test(label)) {
    return `Explore the structures, models, and data flows that support ${category}.`;
  }
  if (/buying|bidding|inventory|deal|campaign|channel|paid social|delivery|creative/.test(label)) {
    return `Follow how campaigns are planned, bought, delivered, and measured across the channel.`;
  }
  if (label === "technical seo") return `Review the site and crawl requirements that support search visibility.`;
  if (label === "authority and links") return `Understand how useful links and credible references support search discovery.`;
  if (label === "specialized search") return `Explore how search works in specialized contexts and what changes in its optimization.`;
  if (label === "audits and consolidation") return `Assess the existing stack, identify overlap, and decide which systems to consolidate.`;
  if (label === "community management") return `Focus on moderation, response practices, and the day-to-day work of managing a social community.`;
  if (label === "deliverability and sending") return `Review sender setup and delivery practices that affect whether email reaches the intended inbox.`;
  if (label === "events and parameters") return `Learn how events and parameters record interactions and add context to analytics reports.`;
  if (label === "experience improvements") return `Use research and testing to identify page barriers and improve the conversion experience.`;
  if (label === "protecting marketing data") return `Review controls that reduce risks to marketing data access, accuracy, and continuity.`;
  if (label === "routing") return `Follow how qualified leads are assigned, tracked, and handed to the right owner or system.`;
  if (label === "techniques and patterns") return `Compare data movement patterns and the timing and system constraints that shape their use.`;
  if (label === "video advertising standards") return `Understand the video ad formats and standards that help compatible players interpret creative.`;

  return `Questions on ${subtopic.toLowerCase()} explain the main options, trade-offs, and decisions for ${category}.`;
}

export function isPublishedFaq(faq: FAQ): boolean {
  const approvalDate = faq.approval?.date;
  return faq.publicationStatus === "Published" &&
    faq.editorialStatus === "Approved" &&
    faq.approval?.by === author.name &&
    typeof approvalDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(approvalDate) &&
    !Number.isNaN(Date.parse(`${approvalDate}T00:00:00Z`)) &&
    new Date(`${approvalDate}T00:00:00Z`).toISOString().startsWith(approvalDate);
}

export function getPublishedCategories(categories: FAQCategory[], answers: FAQ[]): FAQCategory[] {
  return categories.filter((category) =>
    category.status === "Published" &&
    answers.some((faq) => faq.category === category.slug && isPublishedFaq(faq))
  );
}

export function isVisibleFaq(faq: FAQ, localPreview: boolean): boolean {
  return isPublishedFaq(faq) || (localPreview && faq.publicationStatus !== "Published");
}

export function getVisibleFaqs(answers: FAQ[], localPreview: boolean): FAQ[] {
  return answers.filter((faq) => isVisibleFaq(faq, localPreview));
}

export function getVisibleCategories(categories: FAQCategory[], answers: FAQ[], localPreview: boolean): FAQCategory[] {
  if (!localPreview) return getPublishedCategories(categories, answers);
  const visibleIds = new Set(getVisibleFaqs(answers, true).map((faq) => faq.category));
  return categories.filter((category) => visibleIds.has(category.slug));
}

export function getFaqsForArticle(pathname: string, answers: FAQ[], localPreview: boolean): FAQ[] {
  const path = pathname.replace(/\/?$/, "/");
  return getVisibleFaqs(answers, localPreview).filter((faq) =>
    faq.relatedArticles.includes(path) || faq.relatedReviews.includes(path) || faq.relatedComparisons.includes(path)
  );
}

const faqsByCategory: Record<string, FAQ[]> = {
  "marketing-technology": marketingTechnology,
  "marketing-automation": marketingAutomation,
  "crm-software": crmSoftware,
  "customer-engagement": customerEngagement,
  "lead-management": leadManagement,
  "seo": seo,
  "email-marketing": emailMarketing,
  "ppc-advertising": ppcAdvertising,
  "social-media-marketing": socialMediaMarketing,
  "content-marketing": contentMarketing,
  "conversion-rate-optimization": conversionRateOptimization,
  "marketing-analytics": marketingAnalytics,
  "google-analytics-4": googleAnalytics4,
  "marketing-attribution": marketingAttribution,
  "marketing-mix-modeling": marketingMixModeling,
  "incrementality-testing": incrementalityTesting,
  "marketing-reporting": marketingReporting,
  "customer-data-platforms": customerDataPlatforms,
  "first-party-data": firstPartyData,
  "identity-resolution": identityResolution,
  "consent-management": consentManagement,
  "data-governance": dataGovernance,
  "data-integrity": dataIntegrity,
  "programmatic-advertising": programmaticAdvertising,
  "ad-servers": adServers,
  "account-based-marketing": accountBasedMarketing,
  "connected-tv-advertising": connectedTvAdvertising,
  "ai-marketing": aiMarketing,
  "marketing-data-engineering": marketingDataEngineering,
  "data-warehouses": dataWarehouses,
  "data-integration": dataIntegration
};

export const faqs: FAQ[] = faqCategories.flatMap((category) => faqsByCategory[category.slug] ?? []);
