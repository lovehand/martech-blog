export interface AffiliatePartner {
  name: string;
  url: string;
  reviewHref?: string;
  tagline: string;
}

export const affiliates: Record<string, AffiliatePartner> = {
  // Official destinations; no affiliate tracking has been verified for these vendors.
  segmentUnify: {
    name: "Twilio Segment Unify",
    url: "https://www.twilio.com/en-us/customer-data-platform",
    reviewHref: "/reviews/twilio-segment-unify/",
    tagline: "Customer data collection and identity-resolved profiles"
  },
  amperity: {
    name: "Amperity",
    url: "https://amperity.com/",
    reviewHref: "/reviews/amperity/",
    tagline: "Customer identity resolution and data activation"
  },
  liveramp: {
    name: "LiveRamp",
    url: "https://liveramp.com/",
    reviewHref: "/reviews/liveramp/",
    tagline: "Identity resolution and data collaboration"
  },
  awsEntityResolution: {
    name: "AWS Entity Resolution",
    url: "https://aws.amazon.com/entity-resolution/",
    reviewHref: "/reviews/aws-entity-resolution/",
    tagline: "Rule-based, machine-learning and provider-based record matching"
  },
  systeme: {
    name: "Systeme.io",
    url: "https://systeme.io/?sa=sa028794785814d38d39111a895a9f6f53967f1e48",
    reviewHref: "/reviews/systeme-io/",
    tagline: "Sales funnels, email marketing, and courses in one platform"
  },
  instantly: {
    name: "Instantly.ai",
    url: "#AFFILIATE_LINK_INSTANTLY",
    tagline: "Automated inbox rotation & warm-up pool"
  },
  smartlead: {
    name: "Smartlead",
    url: "#AFFILIATE_LINK_SMARTLEAD",
    tagline: "Unlimited mailboxes & unified master inbox"
  },
  warmy: {
    name: "Warmy.io",
    url: "#AFFILIATE_LINK_WARMY",
    tagline: "AI-driven seed network domain warm-up"
  },
  activecampaign: {
    name: "ActiveCampaign",
    url: "#AFFILIATE_LINK_ACTIVECAMPAIGN",
    reviewHref: "/reviews/activecampaign/",
    tagline: "Email automation & deliverability suite"
  },
  semrush: {
    name: "Semrush",
    url: "#AFFILIATE_LINK_SEMRUSH",
    reviewHref: "/reviews/semrush/",
    tagline: "All-in-one SEO & competitor research"
  },
  rebrandly: {
    name: "Rebrandly",
    url: "#AFFILIATE_LINK_REBRANDLY",
    tagline: "Branded custom short links & UTM link management"
  },
  bitly: {
    name: "Bitly",
    url: "#AFFILIATE_LINK_BITLY",
    tagline: "Enterprise link shortener, QR codes & click analytics"
  },
  utmio: {
    name: "UTM.io",
    url: "#AFFILIATE_LINK_UTMIO",
    tagline: "Team-wide UTM templates & parameter governance"
  },
  chartmogul: {
    name: "ChartMogul",
    url: "#AFFILIATE_LINK_CHARTMOGUL",
    tagline: "Subscription analytics, live LTV, churn, and SaaS metrics"
  },
  baremetrics: {
    name: "Baremetrics",
    url: "#AFFILIATE_LINK_BAREMETRICS",
    tagline: "Real-time Stripe & SaaS revenue metrics, forecasting, and dunning"
  },
  profitwell: {
    name: "ProfitWell Metrics (by Paddle)",
    url: "#AFFILIATE_LINK_PROFITWELL",
    tagline: "Free automated SaaS subscription reporting and retention tools"
  },
  tripleWhale: {
    name: "Triple Whale",
    url: "#AFFILIATE_LINK_TRIPLE_WHALE",
    tagline: "Real-time MER, first-party pixel & multi-touch e-commerce attribution"
  },
  hyros: {
    name: "Hyros",
    url: "#AFFILIATE_LINK_HYROS",
    tagline: "AI ad tracking & print-level attribution for high-ticket funnels & SaaS"
  },
  northbeam: {
    name: "Northbeam",
    url: "#AFFILIATE_LINK_NORTHBEAM",
    tagline: "Machine-learning media mix modeling & multi-touch ad attribution"
  },
  seRanking: {
    name: "SE Ranking",
    url: "#AFFILIATE_LINK_SE_RANKING",
    tagline: "Affordable rank tracking, site audits & keyword research suite"
  },
  mangools: {
    name: "Mangools (KWFinder)",
    url: "#AFFILIATE_LINK_MANGOOLS",
    tagline: "Beginner-friendly keyword difficulty & SERP analysis tool"
  }
};
