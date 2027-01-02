// Builds research/semrush-faqs/csv-reconciliation.csv from the untouched Semrush CSV,
// the hand-reviewed decisions file and the FAQ data model.
// Usage: node scripts/reconcile-semrush-faqs.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
export const sourcePath = path.join(root, "research", "semrush-faqs", "FAQs for MarTech Blog.csv");
export const decisionsPath = path.join(root, "research", "semrush-faqs", "reconciliation-decisions.json");
export const outputPath = path.join(root, "research", "semrush-faqs", "csv-reconciliation.csv");
export const decisionTypes = ["INCLUDED", "MERGED", "EXCLUDED", "NEEDS REVIEW"];
export const columns = [
  "source_row", "original_question", "search_intent", "search_volume", "keyword_difficulty", "cpc",
  "serp_features", "trend", "assigned_category", "canonical_question", "decision", "reason",
  "faq_id", "publication_status", "research_source"
];

export function parseCsv(text) {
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
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/** The Semrush export has no header row, so every non-blank line is a question row. */
export function readSourceRows(file = sourcePath) {
  const text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  return parseCsv(text)
    .map((cells, index) => ({ cells, line: index + 1 }))
    .filter(({ cells }) => cells.some((cell) => cell.trim() !== ""))
    .map(({ cells, line }) => ({
      row: line,
      question: cells[0] ?? "",
      intent: cells[1] ?? "",
      volume: cells[2] ?? "",
      difficulty: cells[3] ?? "",
      cpc: cells[4] ?? "",
      features: cells[5] ?? "",
      trend: cells[6] ?? ""
    }));
}

export function readDecisions(file = decisionsPath) {
  return JSON.parse(fs.readFileSync(file, "utf8")).decisions;
}

export function buildReconciliation(sourceRows, decisions, faqs) {
  const errors = [];
  const byRow = new Map();
  for (const decision of decisions) {
    if (byRow.has(decision.row)) errors.push(`Row ${decision.row} has more than one decision`);
    byRow.set(decision.row, decision);
  }
  const faqById = new Map(faqs.map((faq) => [faq.id, faq]));
  const records = sourceRows.map((source) => {
    const decision = byRow.get(source.row);
    if (!decision) {
      errors.push(`Row ${source.row} (${source.question}) has no decision`);
      return null;
    }
    if (decision.question !== source.question) errors.push(`Row ${source.row} question differs from the CSV`);
    if (!decisionTypes.includes(decision.decision)) errors.push(`Row ${source.row} has an invalid decision`);
    if (!decision.reason || decision.reason.trim().length < 40) errors.push(`Row ${source.row} needs a specific reason`);
    const faq = decision.faqId ? faqById.get(decision.faqId) : undefined;
    if (["INCLUDED", "MERGED"].includes(decision.decision)) {
      if (!faq) errors.push(`Row ${source.row} maps to missing FAQ ${decision.faqId}`);
      else if (faq.category !== decision.category) errors.push(`Row ${source.row} category ${decision.category} differs from FAQ category ${faq.category}`);
      else if (faq.researchSource !== "Semrush") errors.push(`Row ${source.row} maps to ${faq.id}, which is not marked as Semrush research`);
    } else if (decision.faqId) {
      errors.push(`Row ${source.row} is ${decision.decision} but names an FAQ`);
    }
    return {
      source_row: String(source.row),
      original_question: source.question,
      search_intent: source.intent,
      search_volume: source.volume,
      keyword_difficulty: source.difficulty,
      cpc: source.cpc,
      serp_features: source.features,
      trend: source.trend,
      assigned_category: decision.category ?? "",
      canonical_question: faq?.question ?? decision.proposedQuestion ?? "",
      decision: decision.decision,
      reason: decision.reason,
      faq_id: faq?.id ?? "",
      publication_status: faq
        ? `${faq.editorialStatus} / ${faq.publicationStatus}`
        : decision.decision === "NEEDS REVIEW" ? "Not created: awaiting research" : "Not created: excluded",
      research_source: "Semrush"
    };
  });
  for (const row of byRow.keys()) {
    if (!sourceRows.some((source) => source.row === row)) errors.push(`Decision for row ${row} has no CSV row`);
  }
  for (const faq of faqs.filter((item) => item.researchSource === "Semrush")) {
    const rows = decisions.filter((decision) => decision.faqId === faq.id && decision.decision === "INCLUDED");
    if (rows.length !== 1) errors.push(`Semrush FAQ ${faq.id} should have exactly one INCLUDED CSV row, found ${rows.length}`);
    const included = rows[0] && sourceRows.find((source) => source.row === rows[0].row);
    if (included) {
      const volume = included.volume === "" ? null : Number(included.volume);
      const difficulty = included.difficulty === "" ? null : Number(included.difficulty);
      if (faq.semrushVolume !== volume) errors.push(`${faq.id} volume ${faq.semrushVolume} differs from CSV ${included.volume}`);
      if (faq.semrushDifficulty !== difficulty) errors.push(`${faq.id} difficulty ${faq.semrushDifficulty} differs from CSV ${included.difficulty}`);
      if (faq.primaryKeyword !== included.question) errors.push(`${faq.id} keyword differs from CSV row ${included.row}`);
    }
  }
  return { records: records.filter(Boolean), errors };
}

const escape = (value) => /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;

export function toCsv(records) {
  return [columns.join(","), ...records.map((record) => columns.map((column) => escape(record[column] ?? "")).join(","))].join("\r\n") + "\r\n";
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { faqs } = await import(pathToFileURL(path.join(root, "src", "data", "faqs.ts")).href);
  const { records, errors } = buildReconciliation(readSourceRows(), readDecisions(), faqs);
  fs.writeFileSync(outputPath, toCsv(records));
  const counts = Object.fromEntries(decisionTypes.map((type) => [type, records.filter((record) => record.decision === type).length]));
  console.log(`${records.length} CSV rows reconciled`, counts);
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  }
}
