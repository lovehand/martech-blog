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

test("share controls follow page content and retain the page URL", () => {
  for (const route of ["reviews/salesforce", "comparisons/activecampaign-vs-hubspot", "best-tools/crm-software", "blog/what-is-crm", "tools/crm-roi-calculator"]) {
    const html = readFileSync(join("dist", route, "index.html"), "utf8");
    const main = html.match(/<main id="main"[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, `${route}: missing main content`);
    const share = main.indexOf('aria-label="Share this page"');
    assert.ok(share > main.indexOf("</article>"), `${route}: share controls should follow the article`);
    assert.ok(share > main.indexOf("</section>"), `${route}: share controls should follow the hero`);
    assert.match(main.slice(share), /Share this page/);
    assert.ok(main.slice(share).includes(encodeURIComponent(`https://martech.blog/${route}/`)), `${route}: wrong share URL`);
  }
});


test("built pages have consistent Twitter cards, robots, and canonical origins", () => {
  const pages = htmlFiles("dist");
  assert.ok(pages.length > 0, "Build the site before running this test");
  const noindexPages = new Set([
    join("dist", "404.html"),
    join("dist", "newsletter-success", "index.html"),
    join("dist", "search", "index.html"),
    join("dist", "blog", "martech-trends-2027", "index.html")
  ]);
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    const meta = (name: string) => [...html.matchAll(new RegExp(`<meta name="${name}" content="([^"]*)"`, "g"))].map((match) => match[1]);
    assert.deepEqual(meta("twitter:card"), ["summary_large_image"], page);
    for (const property of ["title", "description", "image"]) {
      assert.deepEqual(meta(`twitter:${property}`), ogContent(html, property), page);
    }
    assert.deepEqual(meta("robots"), [noindexPages.has(page) || html.includes('data-draft-preview="true"') ? "noindex,follow" : "index, follow"], page);
    for (const [, href] of html.matchAll(/<link rel="canonical" href="([^"]*)"/g)) {
      assert.equal(new URL(href).origin, "https://martech.blog", page);
    }
  }
});
