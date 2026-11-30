import type { APIRoute } from "astro";

const siteUrl = "https://martech.blog";

const posts = [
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
      "What is a CRM system? Learn how CRM software works, why your sales team needs one, and what to look for when choosing a CRM platform.",
    path: "/blog/what-is-crm/",
  },
  {
    title: "CDP vs CRM vs DMP: Which one do you actually need?",
    description:
      "What's the difference between CDP, CRM, and DMP? This breakdown explains what each tool actually does, when you need them, and how to integrate them without data chaos.",
    path: "/blog/cdp-vs-crm-vs-dmp/",
  },
  {
    title: "B2B lead scoring models: Stop wasting time on bad leads",
    description:
      "Lead scoring separates buyers from tire-kickers. Learn 4 B2B lead scoring models, how to build one, and the common mistakes that tank your conversion rates.",
    path: "/blog/b2b-lead-scoring-models/",
  },
  {
    title: "Best CRM Software 2026: 5 Picks Compared by Price and Fit",
    description:
      "The best CRM software in 2026, compared. HubSpot, Salesforce, Pipedrive, Zoho CRM and Freshsales ranked with real pricing, pros, cons and who each one suits.",
    path: "/best-tools/crm-software/",
  },
  {
    title: "Best Marketing Automation Software: 6 Picks Compared (2026)",
    description:
      "The best marketing automation software in 2026, compared. HubSpot, ActiveCampaign, Klaviyo, Brevo, Marketo Engage and Salesforce Marketing Cloud ranked with real pricing.",
    path: "/best-tools/marketing-automation/",
  },
  {
    title: "Best Marketing Analytics and Attribution Software: 6 Picks Compared",
    description:
      "The best marketing analytics and attribution software in 2026. Dreamdata, Google Analytics 4, Triple Whale, HubSpot, Ruler Analytics and Mixpanel compared on price, models and fit.",
    path: "/best-tools/analytics-attribution/",
  },
  {
    title: "Best Email Marketing Software: 6 Top Picks Compared by Price and Fit",
    description:
      "The best email marketing software in 2026, compared. ActiveCampaign, HubSpot, Klaviyo, MailerLite, Brevo and Mailchimp ranked with real pricing, pros, cons and who each one suits.",
    path: "/best-tools/email-marketing/",
  },
  {
    title: "Best AI Marketing Tools: 8 Picks Ranked by Real Value",
    description:
      "The best AI marketing tools in 2026, compared. ChatGPT Business, Claude, Canva, HubSpot Breeze, Semrush, Jasper, Surfer and Descript with verified pricing, scores, pros and cons.",
    path: "/best-tools/ai-marketing-tools/",
  },
  {
    title: "ActiveCampaign vs HubSpot: Pricing, Features and Which to Choose",
    description:
      "ActiveCampaign vs HubSpot compared for 2026: verified pricing by contact count and team size, automation, CRM, AI, ease of use, support and a clear verdict.",
    path: "/comparisons/activecampaign-vs-hubspot/",
  },
  {
    title: "HubSpot vs Salesforce: Pricing, Features and Which to Choose",
    description:
      "HubSpot vs Salesforce compared for 2026: verified pricing at 5 and 25 users, features, ease of use, integrations, support, pros and cons, and a clear verdict.",
    path: "/comparisons/hubspot-vs-salesforce/",
  },
  {
    title: "Semrush vs Ahrefs: Pricing, Features and Which to Choose",
    description:
      "Semrush vs Ahrefs compared for 2026: verified pricing for a solo user and a small agency, features, data, ease of use, integrations, support and a clear verdict.",
    path: "/comparisons/semrush-vs-ahrefs/",
  },
  {
    title: "ActiveCampaign Review: Features, Pricing, Pros and Cons",
    description:
      "Our ActiveCampaign review for 2026: email marketing, automation builder, Enhanced CRM add ons, Active Intelligence AI, deliverability, real pricing by plan, pros, cons and alternatives.",
    path: "/reviews/activecampaign/",
  },
  {
    title: "HubSpot Review: Features, Pricing, Pros and Cons",
    description:
      "Our HubSpot review for 2026: Smart CRM, Marketing, Sales, Service and Content Hub, Breeze AI, real pricing with seats and onboarding fees, pros, cons and alternatives.",
    path: "/reviews/hubspot/",
  },
  {
    title: "Pipedrive Review: Features, Pricing, Pros and Cons",
    description:
      "Our Pipedrive review for 2026: the visual pipeline, automations, Nova and AI Sales Assistant, add-ons, real pricing from $14 per seat, pros, cons and alternatives.",
    path: "/reviews/pipedrive/",
  },
  {
    title: "Salesforce Review: Features, Pricing, Pros and Cons",
    description:
      "Our Salesforce review for 2026: Sales Cloud, Starter and Pro Suites, Core, Advanced and Max editions, Agentforce AI, Data 360, real pricing, pros, cons and alternatives.",
    path: "/reviews/salesforce/",
  },
  {
    title: "Semrush Review: Features, Pricing, Pros and Cons",
    description:
      "Our Semrush review for 2026: keyword research, Site Audit, Position Tracking, backlinks, AI Visibility, the new SEO, Starter, Pro+ and Advanced plans, add ons, pros, cons and alternatives.",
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

export const GET: APIRoute = () => {
  const items = posts
    .map((post) => {
      const url = `${siteUrl}${post.path}`;

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.description)}</description>
    </item>`;
    })
    .join("\n");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
      <title>Martech.blog Editorial</title>
    <link>${siteUrl}/blog/</link>
      <description>Marketing software reviews, comparisons, buying guides, and practical operations articles from Martech.blog.</description>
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
