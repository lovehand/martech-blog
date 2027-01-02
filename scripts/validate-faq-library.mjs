// Validates the FAQ library category by category.
// Usage: node scripts/validate-faq-library.mjs [--category <slug>] [--strict]
//   --category  check one category file only (other files are still loaded for duplicate checks when they import cleanly)
//   --strict    treat missed category targets as errors
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const libraryDir = path.join(root, "src", "data", "faq-library", "categories");
const args = process.argv.slice(2);
const only = args.includes("--category") ? args[args.indexOf("--category") + 1] : null;
const strict = args.includes("--strict");

export const categoryTargets = {
  "marketing-technology": 35, "marketing-automation": 35, "crm-software": 36, "customer-engagement": 35, "lead-management": 35,
  seo: 34, "email-marketing": 34, "ppc-advertising": 33, "social-media-marketing": 33, "content-marketing": 33, "conversion-rate-optimization": 33,
  "marketing-analytics": 35, "google-analytics-4": 35, "marketing-attribution": 35, "marketing-mix-modeling": 35, "incrementality-testing": 35, "marketing-reporting": 35,
  "customer-data-platforms": 33, "first-party-data": 33, "identity-resolution": 33, "consent-management": 33, "data-governance": 34, "data-integrity": 34,
  "programmatic-advertising": 28, "ad-servers": 27, "account-based-marketing": 28, "connected-tv-advertising": 27,
  "ai-marketing": 25, "marketing-data-engineering": 25, "data-warehouses": 25, "data-integration": 31
};

// Phrases that read as filler or generic AI copy in this site's voice, plus unsupported firsthand claims.
export const bannedPhrases = [
  "in today's", "fast-paced", "ever-evolving", "ever-changing", "landscape", "delve", "game-changer", "game changer",
  "unlock", "leverage", "seamless", "cutting-edge", "harness", "elevate", "empower", "navigate the", "navigating the",
  "it's important to note", "it is important to note", "it's worth noting", "it is worth noting", "in conclusion",
  "plays a crucial role", "plays a vital role", "crucial", "pivotal", "paramount", "realm", "tapestry", "testament",
  "whether you're", "when it comes to", "at the end of the day", "best-in-class", "world-class", "revolutionize",
  "supercharge", "skyrocket", "synergy", "dive into", "deep dive", "a myriad", "myriad of", "in the world of",
  "look no further", "the key is", "here's the thing", "let's", "simply put", "first and foremost",
  "i tested", "i've tested", "we tested", "our testing", "hands-on testing", "in my testing", "in my experience"
];

const words = (text) => text.trim().split(/\s+/).filter(Boolean).length;
const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const stop = new Set(["a", "an", "the", "is", "are", "what", "how", "why", "do", "does", "you", "your", "to", "of", "in", "for", "and", "or", "can", "should", "i", "it", "with", "on", "when", "which", "be", "between", "vs", "versus", "difference"]);
const tokens = (text) => new Set(normalize(text).split(" ").filter((token) => token && !stop.has(token)));
const jaccard = (a, b) => {
  const overlap = [...a].filter((token) => b.has(token)).length;
  return overlap / (a.size + b.size - overlap || 1);
};

export async function loadLibrary(slugs) {
  const loaded = {};
  const loadErrors = {};
  for (const slug of slugs) {
    try {
      const module = await import(`${pathToFileURL(path.join(libraryDir, `${slug}.ts`)).href}?t=${Date.now()}`);
      loaded[slug] = module.default;
    } catch (error) {
      loadErrors[slug] = error.message.split("\n")[0];
    }
  }
  return { loaded, loadErrors };
}

export function validateLibrary(loaded, resources, { checkSlugs = Object.keys(loaded), strictTargets = false } = {}) {
  const errors = [];
  const warnings = [];
  const allFaqs = Object.values(loaded).flat();
  const idCounts = new Map();
  const anchorCounts = new Map();
  const questionCounts = new Map();
  for (const faq of allFaqs) {
    idCounts.set(faq.id, (idCounts.get(faq.id) ?? 0) + 1);
    anchorCounts.set(faq.anchorId, (anchorCounts.get(faq.anchorId) ?? 0) + 1);
    const key = normalize(faq.question);
    questionCounts.set(key, (questionCounts.get(key) ?? 0) + 1);
  }
  const categorySlugs = Object.keys(categoryTargets);
  if (strictTargets && !only && allFaqs.length !== 1002) errors.push(`library has ${allFaqs.length} FAQs; expected 1002`);
  for (const slug of checkSlugs) {
    const items = loaded[slug] ?? [];
    const report = (list, faq, message) => list.push(`${slug}: ${faq ? `${faq.id}: ` : ""}${message}`);
    if (strictTargets && items.length !== categoryTargets[slug]) report(errors, null, `has ${items.length} FAQs, target ${categoryTargets[slug]}`);
    const subtopics = new Set(items.map((faq) => faq.subtopic));
    if (subtopics.size > 8) report(warnings, null, `has ${subtopics.size} subtopics; consider consolidating`);
    const openers = new Map();
    for (const faq of items) {
      const text = `${faq.question}\n${faq.answer}`;
      if (faq.category !== slug) report(errors, faq, `category ${faq.category} does not match file`);
      if (!/^faq-[a-z0-9-]+$/.test(faq.id)) report(errors, faq, "id must be kebab-case and start with faq-");
      if (!/^[a-z0-9-]+$/.test(faq.anchorId)) report(errors, faq, "anchorId must be kebab-case");
      if (idCounts.get(faq.id) > 1) report(errors, faq, "duplicate id");
      if (anchorCounts.get(faq.anchorId) > 1) report(errors, faq, `duplicate anchor ${faq.anchorId}`);
      if (questionCounts.get(normalize(faq.question)) > 1) report(errors, faq, "duplicate question");
      if (!faq.question.endsWith("?")) report(errors, faq, "question must end with ?");
      if (!faq.subtopic?.trim()) report(errors, faq, "missing subtopic");
      const length = words(faq.answer.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"));
      if (length < 30 || length > 260) report(errors, faq, `answer has ${length} words; expected 30 to 260`);
      if (/[\u2014\u2013]/.test(text)) report(errors, faq, "contains an em or en dash");
      if (/ - /.test(faq.answer)) report(errors, faq, "uses a spaced hyphen as a dash");
      const lower = text.toLowerCase().replace(/\u2019/g, "'");
      for (const phrase of bannedPhrases) if (lower.includes(phrase)) report(errors, faq, `uses banned phrase "${phrase}"`);
      if (/\b(I|I'm|I've|my|me)\b/.test(faq.answer)) report(warnings, faq, "uses first person; confirm it is supported by documented author views");
      if (faq.editorialStatus !== "Approved" || faq.publicationStatus !== "Published") report(errors, faq, "must be Approved / Published");
      if (faq.approval?.by !== "Kurma Prasad" || faq.approval?.date !== "2027-01-02") report(errors, faq, "must record Kurma Prasad's approval dated 2027-01-02");
      if (faq.lastReviewed !== faq.approval?.date) report(errors, faq, "lastReviewed must match the recorded approval date");
      if (!["Semrush", "MarTech Blog content", "Authoritative documentation"].includes(faq.researchSource)) report(errors, faq, "invalid researchSource");
      const external = faq.sources.filter((item) => !item.url.startsWith("https://martech.blog/"));
      if (faq.researchSource === "Authoritative documentation" && !external.length) report(errors, faq, "Authoritative documentation needs at least one external source");
      for (const item of faq.sources) if (!/^https:\/\//.test(item.url) || !item.title || !item.publisher) report(errors, faq, `incomplete source ${item.url}`);
      const internal = [...faq.relatedArticles, ...faq.relatedReviews, ...faq.relatedComparisons];
      if (!internal.length) report(errors, faq, "needs at least one internal resource link");
      if (new Set(internal).size !== internal.length) report(errors, faq, "repeats an internal link");
      for (const [, text, url] of faq.answer.matchAll(/\[([^\]]+)\]\(([^)\s]*)\)/g)) {
        if (!internal.includes(url)) report(errors, faq, `inline link ${url} must also be listed in relatedArticles, relatedReviews or relatedComparisons`);
        if (/^(click here|here|this|this article|this guide|read more|learn more|more|link)$/i.test(text.trim())) report(errors, faq, `inline link text "${text}" is not descriptive`);
      }
      if (/\]\(https?:/.test(faq.answer)) report(errors, faq, "inline links must be internal root-relative paths; put external references in sources");
      for (const url of faq.relatedArticles) if (!resources[url] || !["article", "buying-guide", "tool"].includes(resources[url].type)) report(errors, faq, `relatedArticles has unknown or wrong-type route ${url}`);
      for (const url of faq.relatedReviews) if (resources[url]?.type !== "review") report(errors, faq, `relatedReviews has unknown or non-review route ${url}`);
      for (const url of faq.relatedComparisons) if (resources[url]?.type !== "comparison") report(errors, faq, `relatedComparisons has unknown or non-comparison route ${url}`);
      for (const related of faq.relatedFaqCategories) if (!categorySlugs.includes(related) || related === slug) report(errors, faq, `invalid related category ${related}`);
      const opener = normalize(faq.answer).split(" ").slice(0, 3).join(" ");
      openers.set(opener, [...(openers.get(opener) ?? []), faq.id]);
    }
    for (const [opener, ids] of openers) if (ids.length > 3) report(warnings, null, `${ids.length} answers open with "${opener}"`);
  }
  const checked = allFaqs.filter((faq) => checkSlugs.includes(faq.category));
  const tokenSets = allFaqs.map((faq) => [faq, tokens(faq.question)]);
  for (const [faq, set] of tokenSets) {
    if (!checkSlugs.includes(faq.category)) continue;
    for (const [other, otherSet] of tokenSets) {
      if (other.id <= faq.id && checkSlugs.includes(other.category)) continue;
      if (other.id === faq.id) continue;
      const score = jaccard(set, otherSet);
      if (score >= 0.8 && set.size >= 2) warnings.push(`possible duplicate intent (${score.toFixed(2)}): ${faq.id} "${faq.question}" / ${other.id} "${other.question}"`);
    }
  }
  return { errors, warnings, checkedCount: checked.length, total: allFaqs.length };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { faqCategories, faqs } = await import(pathToFileURL(path.join(root, "src", "data", "faqs.ts")).href);
  const { faqResources } = await import(pathToFileURL(path.join(root, "src", "data", "faq-library", "resources.ts")).href);
  const available = fs.readdirSync(libraryDir).filter((file) => file.endsWith(".ts")).map((file) => file.replace(/\.ts$/, ""));
  for (const slug of Object.keys(categoryTargets)) if (!available.includes(slug)) console.error(`Missing category file ${slug}.ts`);
  const { loaded, loadErrors } = await loadLibrary(Object.keys(categoryTargets).filter((slug) => available.includes(slug)));
  const checkSlugs = only ? [only] : Object.keys(loaded);
  const { errors, warnings, checkedCount, total } = validateLibrary(loaded, faqResources, { checkSlugs, strictTargets: strict });
  if (strict) {
    if (faqCategories.length !== 31) errors.push(`library has ${faqCategories.length} FAQ categories; expected 31`);
    for (const category of faqCategories) if (category.status !== "Published") errors.push(`${category.slug}: category must be Published`);
    if (faqs.length !== 1002) errors.push(`FAQ data model has ${faqs.length} records; expected 1002`);
  }
  for (const [slug, message] of Object.entries(loadErrors)) if (!only || slug === only) errors.unshift(`${slug}: failed to load: ${message}`);
  console.log(`Checked ${checkedCount} FAQs${only ? ` in ${only}` : ""}; library total ${total}.`);
  for (const slug of checkSlugs) if (loaded[slug]) console.log(`  ${slug}: ${loaded[slug].length} / ${categoryTargets[slug]}`);
  if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n${warnings.join("\n")}`);
  if (errors.length) {
    console.error(`\nErrors (${errors.length}):\n${errors.join("\n")}`);
    process.exitCode = 1;
  } else {
    console.log("\nNo errors.");
  }
}
