import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

function htmlFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name === "index.html" ? [path] : [];
  });
}

test("homepage hero image is accessible and available in the build", () => {
  const homepage = readFileSync(join("dist", "index.html"), "utf8");
  const hero = homepage.match(/<section class="hero home-hero">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(hero);
  const image = hero.match(/<img\b[^>]*>/)?.[0];
  assert.ok(image);
  assert.match(image, /alt="Illustration of CRM and analytics tools connected in a marketing workflow\."/);
  assert.match(image, /width="1200"/);
  assert.match(image, /height="560"/);
  assert.match(image, /fetchpriority="high"/);
  const src = image.match(/src="([^"]+)"/)?.[1];
  assert.ok(src);
  assert.ok(readFileSync(join("dist", src.slice(1))).length > 0);
  assert.ok(hero.includes('href="/blog/crm-implementation-checklist/"'));
});

test("content hubs have distinct accessible hero images in the build", () => {
  const hubs = [
    ["blog", "guides-hub.svg"],
    ["reviews", "reviews-hub.svg"],
    ["comparisons", "comparisons-hub.svg"],
    ["best-tools", "buying-guides-hub.svg"],
    ["tools", "tools-hub.svg"],
  ];
  for (const [hub, asset] of hubs) {
    const html = readFileSync(join("dist", hub, "index.html"), "utf8");
    const hero = html.match(/<section class="page-hero">([\s\S]*?)<\/section>/)?.[1];
    assert.ok(hero, `${hub}: missing hero`);
    const image = hero.match(/<img\b[^>]*class="hub-hero__image"[^>]*>/)?.[0];
    assert.ok(image, `${hub}: missing image`);
    assert.match(image, /alt="[^"]+"/, `${hub}: missing alt text`);
    assert.match(image, /width="720"/);
    assert.match(image, /height="480"/);
    assert.ok(image.includes(`/assets/images/editorial/${asset}`), `${hub}: incorrect image`);
    assert.ok(readFileSync(join("dist", "assets", "images", "editorial", asset)).length > 0);
    assert.match(hero, /<h1\b/);
    assert.match(hero, /<nav aria-label="On this page">/);
  }
});

test("sitemap covers exactly the indexable built canonical pages", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URL");

  const pages = htmlFiles("dist").flatMap((file) => {
    const html = readFileSync(file, "utf8");
    if (/<meta name="robots" content="[^"]*noindex/i.test(html)) return [];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    return canonical ? [canonical] : [];
  });
  assert.deepEqual([...urls].sort(), pages.sort());
});

test("RSS entries reference sitemap URLs and use their modification dates", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  const dates = new Map(
    [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)].map(([, url, entry]): [string, string | undefined] => [
      url,
      entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    ]),
  );
  const feed = readFileSync(join("dist", "rss.xml"), "utf8");
  const items = [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  assert.ok(items.length > 0);
  const links = new Set<string>();
  for (const [, item] of items) {
    const url = item.match(/<link>([^<]+)<\/link>/)?.[1];
    assert.ok(url);
    assert.ok(dates.has(url), `${url} is missing from the sitemap`);
    assert.ok(!links.has(url), `Duplicate RSS entry: ${url}`);
    links.add(url);
    assert.equal(item.match(/<dcterms:modified>([^<]+)<\/dcterms:modified>/)?.[1], dates.get(url), url);
  }

  const contentUrls = htmlFiles("dist").flatMap((file) => {
    const html = readFileSync(file, "utf8");
    if (/<meta name="robots" content="[^"]*noindex/i.test(html)) return [];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    return canonical && /^https:\/\/martech\.blog\/(?:blog|reviews|comparisons|best-tools|tools)\/[^/]+\/$/.test(canonical)
      ? [canonical]
      : [];
  });
  assert.deepEqual([...links].sort(), contentUrls.sort());
});

test("sitemap article dates match the rendered article metadata", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  const dates = new Map(
    [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)].map(([, url, entry]): [string, string | undefined] => [
      url,
      entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    ]),
  );
  for (const section of ["blog", "reviews", "comparisons", "best-tools"]) {
    for (const file of htmlFiles(join("dist", section))) {
      const html = readFileSync(file, "utf8");
      if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const modified = html.match(/"dateModified":"([^"]+)"/)?.[1];
      if (modified && canonical) assert.equal(dates.get(canonical), modified.slice(0, 10), canonical);
    }
  }
});
