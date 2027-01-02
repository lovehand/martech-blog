import { author } from "../author.ts";

export type EditorialStatus = "Draft" | "Needs Review" | "Approved" | "Published";
export type PublicationStatus = "Draft" | "Ready" | "Published";
export type FAQSource = { title: string; url: string; publisher: string; checkedOn: string };
export type ResearchSource = "Semrush" | "MarTech Blog content" | "Authoritative documentation";

export type FAQCategory = {
  slug: string;
  name: string;
  group: string;
  description: string;
  icon: string;
  status: "Published" | "Planned";
};

export type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: string;
  subtopic: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  semrushVolume: number | null;
  semrushDifficulty: number | null;
  researchSource: ResearchSource;
  sourceFile?: string;
  sources: FAQSource[];
  researchStatus: "Imported" | "Researched" | "Needs Verification";
  editorialStatus: EditorialStatus;
  publicationStatus: PublicationStatus;
  approval?: { by: string; date: string };
  relatedArticles: string[];
  relatedReviews: string[];
  relatedComparisons: string[];
  relatedFaqCategories: string[];
  anchorId: string;
  lastReviewed: string | null;
};

export const semrushSourceFile = "research/semrush-faqs/FAQs for MarTech Blog.csv";
const checkedOn = "2026-12-31";
const approvalDate = "2027-01-02";

export function source(title: string, url: string, publisher: string, checked = checkedOn): FAQSource {
  return { title, url, publisher, checkedOn: checked };
}

export const sources = {
  nistIntegrity: source("Data integrity", "https://csrc.nist.gov/glossary/term/data_integrity", "NIST CSRC"),
  awsIntegrity: source("What is data integrity?", "https://aws.amazon.com/what-is/data-integrity/", "Amazon Web Services"),
  s3Checksums: source("Checking object integrity in Amazon S3", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html", "Amazon Web Services"),
  microsoftPipelines: source("Extract, transform, load (ETL)", "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl", "Microsoft Learn"),
  cdpInstitute: source("What is a Customer Data Platform?", "https://www.cdpinstitute.org/what-is-a-cdp/", "CDP Institute"),
  googleSearch: source("SEO Starter Guide", "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", "Google Search Central"),
  googleAiSearch: source("Google's Guide to Optimizing for Generative AI Features on Google Search", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", "Google Search Central", "2027-01-02"),
  gaAttribution: source("Get started with attribution", "https://support.google.com/analytics/answer/10596866?hl=en", "Google Analytics Help"),
  gaLookbackWindow: source("Change the key event lookback window", "https://support.google.com/analytics/answer/16291704?hl=en", "Google Analytics Help", "2027-01-02"),
  nistAi: source("Artificial Intelligence Risk Management Framework: Generative AI Profile", "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf", "NIST"),
  vast: source("Video Ad Serving Template (VAST)", "https://iabtechlab.com/standards/vast/", "IAB Tech Lab"),
  automation: source("What is marketing automation?", "https://www.salesforce.com/marketing/automation/guide/", "Salesforce"),
  crm: source("What is a CRM system?", "https://www.salesforce.com/crm/what-is-crm/crm-systems/", "Salesforce"),
  engagement: source("What is customer engagement?", "https://www.salesforce.com/service/digital-customer-engagement-platform/what-is-customer-engagement/", "Salesforce"),
  leadScoring: source("What is lead scoring?", "https://www.salesforce.com/blog/sales/lead-scoring/", "Salesforce"),
  emailGuidance: source("Email sender guidelines", "https://support.google.com/mail/answer/81126", "Gmail Help"),
  appleMailPrivacy: source("Use Mail Privacy Protection on Mac", "https://support.apple.com/en-au/guide/mail/mlhlp1205/mac", "Apple Support", "2027-01-02"),
  hubspotStaticSegments: source("Create active or static lists", "https://knowledge.hubspot.com/segments/create-active-or-static-lists", "HubSpot", "2027-01-01"),
  hubspotWorkflowTriggers: source("Set your workflow enrollment triggers", "https://knowledge.hubspot.com/workflows/set-your-workflow-enrollment-triggers", "HubSpot", "2027-01-01"),
  hubspotWorkflowAbTesting: source("Automate A/B email testing with workflows", "https://knowledge.hubspot.com/workflows/automate-ab-emails-with-workflows", "HubSpot", "2027-01-02"),
  shopifyAbandonedCheckout: source("Switching to the abandoned checkout automation in Shopify Messaging", "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout", "Shopify Help Center", "2027-01-02"),
  adsConversions: source("Set up your web conversions", "https://support.google.com/google-ads/answer/16560108?hl=en", "Google Ads Help"),
  gaEvents: source("About events", "https://support.google.com/analytics/answer/9322688?hl=en", "Google Analytics Help"),
  meridian: source("Meridian: marketing mix modeling", "https://developers.google.com/meridian/mmm", "Google for Developers"),
  googleExperiments: source("About the Google Ads Experiments page", "https://support.google.com/google-ads/answer/16856494", "Google Ads Help"),
  geoExperiments: source("Implement campaigns for geo experiments", "https://support.google.com/google-ads/answer/18073432?hl=en", "Google Ads Help"),
  cmi: source("What is content marketing?", "https://contentmarketinginstitute.com/what-is-content-marketing", "Content Marketing Institute"),
  edpbConsent: source("Guidelines 05/2020 on consent under Regulation 2016/679", "https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en", "European Data Protection Board"),
  gdprRegulation: source("Regulation (EU) 2016/679 (General Data Protection Regulation)", "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02016R0679-20160504", "EUR-Lex", "2027-01-02"),
  ftcCanSpam: source("CAN-SPAM Act: A Compliance Guide for Business", "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business", "Federal Trade Commission", "2027-01-02"),
  ftcCoppa: source("Children's Online Privacy Protection Rule: A Six-Step Compliance Plan for Your Business", "https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business", "Federal Trade Commission", "2027-01-02"),
  cppaPrivacyFaq: source("Frequently Asked Questions", "https://cppa.ca.gov/faq.html", "California Privacy Protection Agency", "2027-01-02"),
  googleConsentMode: source("Consent mode overview", "https://developers.google.com/tag-platform/security/concepts/consent-mode", "Google for Developers", "2027-01-02"),
  iabTcf: source("GDPR Transparency and Consent Framework", "https://iabtechlab.com/standards/gdpr-transparency-and-consent-framework/", "IAB Tech Lab", "2027-01-02"),
  gaDataRetention: source("Data retention", "https://support.google.com/analytics/answer/7667196?hl=en", "Google Analytics Help", "2027-01-02"),
  googleStructuredData: source("Intro to structured data markup", "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data", "Google Search Central", "2027-01-02"),
  googleConversionLift: source("About Conversion Lift", "https://support.google.com/google-ads/answer/12003020?hl=en", "Google Ads Help", "2027-01-02"),
  iabCtvMeasurement: source("Standardized Measurement Guide for CTV", "https://www.iab.com/guidelines/standardized-measurement-guide-for-ctv/", "IAB", "2027-01-02"),
  salesforceMarketplace: source("Salesforce AppExchange", "https://appexchange.salesforce.com/", "Salesforce", "2027-01-02"),
  hubspotMarketplace: source("HubSpot App Marketplace", "https://ecosystem.hubspot.com/marketplace/apps", "HubSpot", "2027-01-02"),
  nistPrivacy: source("Getting Started with the NIST Privacy Framework", "https://www.nist.gov/document/getting-started-nist-privacy-framework-guide-small-and-medium-businesses", "NIST"),
  openrtb: source("OpenRTB (Real-Time Bidding)", "https://iabtechlab.com/standards/openrtb/", "IAB Tech Lab"),
  abm: source("What is account-based marketing?", "https://www.demandbase.com/faq/account-based-marketing-101/", "Demandbase"),
  ftcAds: source("Advertising and Marketing", "https://www.ftc.gov/business-guidance/advertising-marketing", "Federal Trade Commission", "2027-01-02"),
  usCopyright: source("What is Copyright?", "https://www.copyright.gov/what-is-copyright/", "U.S. Copyright Office", "2027-01-02"),
  ftcAi: source("AI Companies: Uphold Your Privacy and Confidentiality Commitments", "https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/01/ai-companies-uphold-your-privacy-confidentiality-commitments", "Federal Trade Commission"),
  metaBlueprint: source("Meta Blueprint", "https://www.facebookblueprint.com/", "Meta"),
  dataWarehouse: source("Exploring the Modern Data Warehouse", "https://learn.microsoft.com/en-us/data-engineering/playbook/solutions/modern-data-warehouse/", "Microsoft Learn"),
  awsRag: source("What is RAG (Retrieval-Augmented Generation)?", "https://aws.amazon.com/what-is/retrieval-augmented-generation/", "Amazon Web Services")
} satisfies Record<string, FAQSource>;

type SharedInput = {
  id: string;
  category: string;
  subtopic: string;
  question: string;
  answer: string;
  anchorId?: string;
  articles?: string[];
  reviews?: string[];
  comparisons?: string[];
  related?: string[];
  sources?: FAQSource[];
};

/** A question developed editorially from MarTech Blog content or authoritative documentation, not from Semrush. */
export function editorialFaq(input: SharedInput & { origin: Exclude<ResearchSource, "Semrush">; intent?: string }): FAQ {
  const approval = { by: author.name, date: approvalDate };
  return {
    id: input.id,
    question: input.question,
    answer: input.answer,
    category: input.category,
    subtopic: input.subtopic,
    primaryKeyword: "",
    secondaryKeywords: [],
    searchIntent: input.intent ?? "Editorially selected",
    semrushVolume: null,
    semrushDifficulty: null,
    researchSource: input.origin,
    sources: input.sources ?? [],
    researchStatus: input.sources?.length ? "Researched" : "Needs Verification",
    editorialStatus: "Approved",
    publicationStatus: "Published",
    approval,
    relatedArticles: input.articles ?? [],
    relatedReviews: input.reviews ?? [],
    relatedComparisons: input.comparisons ?? [],
    relatedFaqCategories: input.related ?? [],
    anchorId: input.anchorId ?? input.id.replace(/^faq-/, ""),
    lastReviewed: approvalDate
  };
}

/** A question taken from the Semrush CSV. Metrics must match the source row exactly; use null where the CSV is blank. */
export function semrushFaq(input: SharedInput & {
  keyword: string;
  secondaryKeywords?: string[];
  intent: string;
  volume: number | null;
  difficulty: number | null;
  researchStatus?: FAQ["researchStatus"];
}): FAQ {
  const approval = { by: author.name, date: approvalDate };
  return {
    id: input.id,
    question: input.question,
    answer: input.answer,
    category: input.category,
    subtopic: input.subtopic,
    primaryKeyword: input.keyword,
    secondaryKeywords: input.secondaryKeywords ?? [],
    searchIntent: input.intent,
    semrushVolume: input.volume,
    semrushDifficulty: input.difficulty,
    researchSource: "Semrush",
    sourceFile: semrushSourceFile,
    sources: input.sources ?? [],
    researchStatus: input.researchStatus ?? "Imported",
    editorialStatus: "Approved",
    publicationStatus: "Published",
    approval,
    relatedArticles: input.articles ?? [],
    relatedReviews: input.reviews ?? [],
    relatedComparisons: input.comparisons ?? [],
    relatedFaqCategories: input.related ?? [],
    anchorId: input.anchorId ?? input.id.replace(/^faq-/, ""),
    lastReviewed: approvalDate
  };
}

type FaqLinks = Pick<SharedInput, "articles" | "reviews" | "comparisons" | "related" | "sources">;

/**
 * Shorthand for a category file's editorial FAQs. "site" means MarTech Blog content; "docs" means
 * authoritative documentation. The id suffix is prefixed with `faq-<category>-`.
 */
export function faqWriter(category: string) {
  return (idSuffix: string, subtopic: string, origin: "site" | "docs", question: string, answer: string, links: FaqLinks): FAQ =>
    editorialFaq({
      id: `faq-${category}-${idSuffix}`,
      category,
      subtopic,
      origin: origin === "docs" ? "Authoritative documentation" : "MarTech Blog content",
      question,
      answer,
      ...links
    });
}