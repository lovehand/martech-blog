import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const reviews = [
  {
    source: "/2026/09/monday-com-review.html",
    slug: "monday-com",
  },
  {
    source: "/2026/09/webflow-review-2026-no-code-web-design.html",
    slug: "webflow",
  },
  {
    source: "/2026/09/thinkific-review-2026.html",
    slug: "thinkific",
  },
  {
    source: "/2026/09/elevenlabs-review-2026.html",
    slug: "elevenlabs",
  },
];

test("legacy review URLs redirect to discoverable canonical review pages", () => {
  const redirects = readFileSync(join("dist", "_redirects"), "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim().split(/\s+/));
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  const reviewIndex = readFileSync(join("dist", "reviews", "index.html"), "utf8");
  const searchIndex = readFileSync(join("dist", "search", "index.html"), "utf8");
  const feed = readFileSync(join("dist", "rss.xml"), "utf8");

  for (const { source, slug } of reviews) {
    const path = `/reviews/${slug}/`;
    const url = `https://martech.blog${path}`;
    const pagePath = join("dist", "reviews", slug, "index.html");
    const page = readFileSync(pagePath, "utf8");
    const schemas = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap((match) => {
        const schema = JSON.parse(match[1]);
        return schema["@graph"] ?? [schema];
      });

    assert.deepEqual(
      redirects.filter(([from]) => from === source),
      [[source, path, "301"]],
      source,
    );
    assert.ok(existsSync(pagePath), path);
    assert.ok(page.includes(`<link rel="canonical" href="${url}"`), path);
    assert.ok(schemas.some((schema) => schema["@type"] === "Article" && schema.url === url), path);
    assert.ok(sitemap.includes(url), `${path} in sitemap`);
    assert.ok(reviewIndex.includes(`href="${path}"`), `${path} in review index`);
    assert.ok(searchIndex.includes(path), `${path} in search index`);
    assert.ok(feed.includes(url), `${path} in RSS`);
  }
});
