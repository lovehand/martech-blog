export interface AffiliatePartner {
  name: string;
  url: string;
  reviewHref?: string;
  tagline: string;
}

export const affiliates: Record<string, AffiliatePartner> = {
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
  }
};
