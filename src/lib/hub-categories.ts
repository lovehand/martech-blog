export const hubCategories = [
  "CRM", "Email & automation", "SEO", "Customer data", "Website", "Audio",
  "Work management", "Courses", "Funnels", "Analytics", "Content", "Paid media", "Other"
] as const;

export type HubCategory = typeof hubCategories[number];

export function hubCategory(value: string): HubCategory {
  const text = value.toLowerCase();
  if (/audio|voice|elevenlabs/.test(text)) return "Audio";
  if (/course|learners?|thinkific/.test(text)) return "Courses";
  if (/funnel|systeme|clickfunnels/.test(text)) return "Funnels";
  if (/work management|project management|monday\.com/.test(text)) return "Work management";
  if (/identity|customer data|data platform|cdp|liveramp|amperity|segment unify|mparticle/.test(text)) return "Customer data";
  if (/\bcrm\b|salesforce|pipedrive|hubspot/.test(text)) return "CRM";
  if (/email|automation|deliverability|newsletter|mailchimp|klaviyo|brevo|activecampaign/.test(text)) return "Email & automation";
  if (/\bseo\b|search engine|search snippet|serp|semrush|ahrefs|schema|redirect/.test(text)) return "SEO";
  if (/website|webflow|landing page|site design/.test(text)) return "Website";
  if (/paid media|advertis|roas|ad copy|google ads/.test(text)) return "Paid media";
  if (/analytic|attribution|measurement|tracking|utm|roi|calculator|experiment|a\/b test/.test(text)) return "Analytics";
  if (/content|editorial|writing|publishing/.test(text)) return "Content";
  return "Other";
}
