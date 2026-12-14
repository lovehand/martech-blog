import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

function htmlFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith(".html") ? [path] : [];
  });
}

function ogContent(html: string, property: string): string[] {
  return [...html.matchAll(new RegExp(`<meta property="og:${property}" content="([^"]*)"`, "g"))]
    .map((match) => match[1]);
}

test("built pages have complete Open Graph metadata and a local image", () => {
  const pages = htmlFiles("dist");
  assert.ok(pages.length > 0, "Build the site before running this test");

  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    for (const property of ["title", "description", "url", "image"]) {
      const values = ogContent(html, property);
      assert.equal(values.length, 1, `${page}: expected one og:${property}`);
      assert.ok(values[0].trim(), `${page}: empty og:${property}`);
    }

    const url = new URL(ogContent(html, "url")[0]);
    const image = new URL(ogContent(html, "image")[0]);
    assert.equal(url.origin, "https://martech.blog", page);
    assert.equal(image.origin, "https://martech.blog", page);
    assert.ok(readFileSync(join("dist", image.pathname)).length > 0, page);
  }
});

test("pages without a canonical use their own path as og:url", () => {
  const html = readFileSync(join("dist", "search", "index.html"), "utf8");
  assert.deepEqual(ogContent(html, "url"), ["https://martech.blog/search/"]);
});
