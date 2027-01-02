import fs from "node:fs";
import path from "node:path";

const source = path.resolve("research/semrush-faqs/FAQs for MarTech Blog.csv");
const auditPath = path.resolve("research/semrush-faqs/research-audit.json");

if (!fs.existsSync(source)) {
  fs.writeFileSync(auditPath, JSON.stringify({
    sourceFile: "research/semrush-faqs/FAQs for MarTech Blog.csv",
    status: "Missing",
    imported: 0,
    unique: 0,
    duplicates: 0,
    excluded: 0,
    requiringEditorialReview: 0
  }, null, 2));
  process.exit(0);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') {
      field += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((value) => value !== "")) rows.push(row);
  }
  return rows;
}

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function categoryFor(question) {
  const q = normalize(question);
  if (/data integrity|integrity of data/.test(q)) return "data-integrity";
  if (/data integration|etl|data pipeline|data enrichment|integrate .* data/.test(q)) return "data-integration";
  if (/crm/.test(q)) return "crm-software";
  if (/data warehouse|data lake|database/.test(q)) return "data-warehouses";
  if (/customer data|customer profile|identity resolution/.test(q)) return "customer-data-platforms";
  if (/consent|privacy|gdpr|ccpa/.test(q)) return "consent-management";
  if (/reporting|marketing report/.test(q)) return "marketing-reporting";
  return null;
}

function canonicalize(question) {
  let text = normalize(question);
  text = text.replace(/^(what is|what does|what are|how does|how do|how do you|how to|why is|why do|why are|why data|which|where to find|can)\s+/, "");
  text = text.replace(/\b(the|a|an|meant|meaning)\b/g, " ").replace(/\s+/g, " ").trim();
  return text;
}

const rows = parseCsv(fs.readFileSync(source, "utf8")).filter((row) => row.length >= 3);
const seen = new Map();
const audit = [];
let duplicates = 0;
let excluded = 0;
let requiringEditorialReview = 0;

for (const row of rows) {
  const [question, intent = "", volume = "", difficulty = "", cpc = "", features = "", trend = ""] = row;
  const category = categoryFor(question);
  const canonical = canonicalize(question);
  const normalized = normalize(question);
  const duplicate = seen.has(canonical);
  const isIrrelevant = !category;
  if (duplicate) duplicates++;
  if (isIrrelevant) excluded++;
  const needsReview = !isIrrelevant && (difficulty.trim() === "" || !["data-integrity", "data-integration"].includes(category));
  if (needsReview) requiringEditorialReview++;
  const record = {
    originalQuestion: question,
    canonicalQuestion: normalized,
    canonicalKey: canonical,
    assignedCategory: category,
    duplicateStatus: duplicate ? "Duplicate" : "Unique",
    exclusionStatus: isIrrelevant ? "Excluded" : "Eligible",
    reasonForExclusion: isIrrelevant ? "No defensible match to the approved MarTech FAQ architecture" : "",
    searchIntent: intent,
    searchVolume: volume === "" ? null : Number(volume),
    keywordDifficulty: difficulty.trim() === "" ? null : Number(difficulty),
    cpc: cpc === "" ? null : Number(cpc),
    features,
    trend,
    sourceFile: "research/semrush-faqs/FAQs for MarTech Blog.csv"
  };
  audit.push(record);
  if (!duplicate) seen.set(canonical, record);
}

const unique = seen.size;
fs.writeFileSync(auditPath, JSON.stringify({
  sourceFile: "research/semrush-faqs/FAQs for MarTech Blog.csv",
  status: "Imported",
  imported: rows.length,
  unique,
  duplicates,
  excluded,
  requiringEditorialReview,
  records: audit
}, null, 2));

console.log(JSON.stringify({ imported: rows.length, unique, duplicates, excluded, requiringEditorialReview }, null, 2));
