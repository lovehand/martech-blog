import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import test from "node:test";

const origin = "https://martech.blog";
const dist = "dist";

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name === "index.html" ? [path] : [];
  });
}

test("sitemap and RSS cover published canonical content", () => {
  const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
  const rss = readFileSync(join(dist, "rss.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const dates = new Map(
    [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?\s*<\/url>/g)]
      .map((match) => [match[1], match[2]]),
  );
  const items = [...rss.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>[\s\S]*?<\/item>/g)]
    .map((match) => match[1]);
  for (const [, item] of rss.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const url = item.match(/<link>([^<]+)<\/link>/)?.[1];
    assert.ok(url && dates.has(url), `RSS URL missing from sitemap: ${url}`);
    assert.ok(dates.get(url), `Sitemap lastmod missing for RSS URL: ${url}`);
    assert.equal(item.match(/<dcterms:modified>([^<]+)<\/dcterms:modified>/)?.[1], dates.get(url), url);
  }
  const expected = [];

  assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URLs");
  assert.equal(new Set(items).size, items.length, "duplicate RSS URLs");
  for (const match of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    assert.match(match[1], /^\d{4}-\d{2}-\d{2}$/, "invalid sitemap date");
    const date = new Date(`${match[1]}T00:00:00Z`);
    assert.ok(!Number.isNaN(date.valueOf()) && date.toISOString().startsWith(match[1]), match[1]);
  }

  for (const file of htmlFiles(dist)) {
    const html = readFileSync(file, "utf8");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
    const path = relative(dist, file).split(sep).slice(0, -1).join("/");
    const url = `${origin}/${path ? `${path}/` : ""}`;
    if (!noindex && canonical === url) {
      expected.push(url);
      for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        const schema = JSON.parse(match[1]);
        for (const node of schema["@graph"] ?? [schema]) {
          if (["Article", "BlogPosting", "Review"].includes(node["@type"]) && node.dateModified) {
            assert.ok(dates.get(url) && dates.get(url) >= node.dateModified.slice(0, 10), `${url} predates its article schema`);
          }
        }
      }
    }
  }

  assert.deepEqual([...urls].sort(), expected.sort(), "sitemap differs from indexable canonical pages");
  const editorial = expected.filter((url) =>
    /^https:\/\/martech\.blog\/(?:blog|best-tools|reviews|comparisons|tools)\/.+/.test(url)
      || url === `${origin}/reviews/`
      || url === `${origin}/comparisons/`,
  );
  assert.deepEqual([...items].sort(), editorial.sort(), "RSS differs from published editorial pages and tools");
  assert.equal(readFileSync("rss.xml", "utf8"), rss, "root RSS is not synced with the build");
});
