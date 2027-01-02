import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import test from "node:test";
import { faqs } from "../src/data/faqs.ts";
import {
  buildReconciliation,
  outputPath,
  parseCsv,
  readDecisions,
  readSourceRows,
  sourcePath,
  toCsv
} from "../scripts/reconcile-semrush-faqs.mjs";

const sourceRows = readSourceRows();
const [header, ...body] = parseCsv(fs.readFileSync(outputPath, "utf8")).filter((row) => row.some((cell) => cell !== ""));
const records = body.map((cells) => Object.fromEntries(header.map((column, index) => [column, cells[index] ?? ""])));
const faqById = new Map(faqs.map((faq) => [faq.id, faq]));

test("the Semrush source CSV is unchanged and has 78 headerless question rows", () => {
  const hash = createHash("sha256").update(fs.readFileSync(sourcePath)).digest("hex");
  assert.equal(hash, "b29d4123ebbf64ef20de24b74489668f033f285cdba2179d90c2bf3b227135b1");
  assert.equal(sourceRows.length, 78);
  assert.equal(sourceRows[0].question, "what is data integrity");
});

test("every CSV row appears exactly once and the counts match", () => {
  const rows = records.map((record) => Number(record.source_row));
  assert.equal(records.length, sourceRows.length);
  assert.equal(new Set(rows).size, rows.length, "a CSV row is counted twice");
  for (const source of sourceRows) assert.ok(rows.includes(source.row), `CSV row ${source.row} is missing`);
});

test("original wording and Semrush metrics are preserved exactly", () => {
  for (const source of sourceRows) {
    const record = records.find((item) => Number(item.source_row) === source.row);
    assert.equal(record.original_question, source.question, `row ${source.row} wording`);
    assert.equal(record.search_intent, source.intent, `row ${source.row} intent`);
    assert.equal(record.search_volume, source.volume, `row ${source.row} volume`);
    assert.equal(record.keyword_difficulty, source.difficulty, `row ${source.row} difficulty`);
    assert.equal(record.cpc, source.cpc, `row ${source.row} cpc`);
    assert.equal(record.serp_features, source.features, `row ${source.row} SERP features`);
    assert.equal(record.trend, source.trend, `row ${source.row} trend`);
  }
  const volume = (question) => records.find((record) => record.original_question === question)?.search_volume;
  assert.equal(volume("how to maintain data integrity"), "70");
  assert.equal(volume("why is data integration important"), "110");
});

test("INCLUDED and MERGED rows map to existing canonical FAQs", () => {
  for (const record of records.filter((item) => item.decision === "INCLUDED" || item.decision === "MERGED")) {
    const faq = faqById.get(record.faq_id);
    assert.ok(faq, `row ${record.source_row} maps to a missing FAQ`);
    assert.equal(faq.question, record.canonical_question);
    assert.equal(faq.category, record.assigned_category);
    assert.equal(faq.researchSource, "Semrush");
  }
  const included = records.filter((record) => record.decision === "INCLUDED");
  assert.equal(new Set(included.map((record) => record.faq_id)).size, included.length, "two INCLUDED rows share an FAQ");
  assert.equal(included.length, faqs.filter((faq) => faq.researchSource === "Semrush").length);
});

test("EXCLUDED and NEEDS REVIEW rows have specific documented reasons", () => {
  for (const record of records.filter((item) => item.decision === "EXCLUDED" || item.decision === "NEEDS REVIEW")) {
    assert.ok(record.reason.length >= 40, `row ${record.source_row} reason is too short`);
    assert.equal(record.faq_id, "");
  }
  for (const record of records) assert.ok(["INCLUDED", "MERGED", "EXCLUDED", "NEEDS REVIEW"].includes(record.decision));
});

test("the reconciliation file is current with the decisions and FAQ data", () => {
  const { records: expected, errors } = buildReconciliation(sourceRows, readDecisions(), faqs);
  assert.deepEqual(errors, []);
  assert.equal(fs.readFileSync(outputPath, "utf8"), toCsv(expected));
});
