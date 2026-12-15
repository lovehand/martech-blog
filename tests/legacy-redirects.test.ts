import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

test("legacy search-visible pages redirect to matching built pages", () => {
  const expected = new Map([
    ["/2026/08/close-crm-review-2026.html", "/reviews/close-crm/"],
    ["/p/about.html", "/about/"],
    ["/p/advanced-free-utm-link-builder-for.html", "/tools/bulk-utm-builder/"],
    ["/p/crm-cost-calculator.html", "/tools/crm-cost-calculator/"],
    ["/p/free-meta-title-description-length.html", "/tools/serp-title-meta-pixel-checker/"],
  ]);
  const lines = readFileSync(join("dist", "_redirects"), "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => line.split(/\s+/));

  for (const [source, destination] of expected) {
    const matches = lines.filter(([from]) => from === source);
    assert.deepEqual(matches, [[source, destination, "301"]], source);
    assert.ok(existsSync(join("dist", destination, "index.html")), destination);
  }
});
