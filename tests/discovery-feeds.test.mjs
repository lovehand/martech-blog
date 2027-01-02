import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import test from "node:test";
import { parseFrontmatter } from "astro/markdown";

const origin = "https://martech.blog";
const dist = "dist";

function decodeEntities(value) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'" };
  return value.replace(/&(amp|lt|gt|quot|apos);/g, (_match, entity) => entities[entity]);
}

function readMetaContent(html, attribute, name) {
  const match = html.match(new RegExp(`<meta ${attribute}="${name}" content="([^"]*)"\\s*\\/?>`));
  return match ? decodeEntities(match[1]) : undefined;
}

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
  const feedItems = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
    item,
    url: item.match(/<link>([^<]+)<\/link>/)?.[1],
  }));
  const items = feedItems.map(({ url }) => url);
  for (const [, item] of rss.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const url = item.match(/<link>([^<]+)<\/link>/)?.[1];
    assert.ok(url && dates.has(url), `RSS URL missing from sitemap: ${url}`);
    assert.ok(dates.get(url), `Sitemap lastmod missing for RSS URL: ${url}`);
    assert.equal(item.match(/<dcterms:modified>([^<]+)<\/dcterms:modified>/)?.[1], dates.get(url), url);
    const pagePath = join(dist, new URL(url).pathname.replace(/^\/|\/$/g, ""), "index.html");
    const page = readFileSync(pagePath, "utf8");
    const rssTitle = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const rssDescription = item.match(/<description>([\s\S]*?)<\/description>/)?.[1];
    assert.equal(decodeEntities(rssTitle ?? ""), readMetaContent(page, "property", "og:title"), `${url} title`);
    assert.equal(decodeEntities(rssDescription ?? ""), readMetaContent(page, "property", "og:description"), `${url} description`);
  }
  const lastBuildDate = rss.match(/<lastBuildDate>([^<]+)<\/lastBuildDate>/)?.[1];
  assert.ok(lastBuildDate, "RSS lastBuildDate is missing");
  const parsedLastBuildDate = Date.parse(lastBuildDate);
  assert.ok(!Number.isNaN(parsedLastBuildDate), `Invalid RSS lastBuildDate: ${lastBuildDate}`);
  const latestModifiedDate = [...dates.values()].filter(Boolean).sort().at(-1);
  assert.ok(latestModifiedDate);
  assert.ok(parsedLastBuildDate >= Date.parse(`${latestModifiedDate}T00:00:00Z`), "RSS lastBuildDate predates its latest item");
  const trendItem = feedItems.find(({ url }) => url === `${origin}/blog/martech-trends/`)?.item;
  assert.ok(trendItem, "The evergreen MarTech trends page is missing from RSS");
  assert.match(trendItem, /<title>MarTech Trends for 2027: AI, Budgets and Measurement<\/title>/);
  assert.match(trendItem, /<description>What 2026 research suggests for MarTech in 2027: AI operations, usage pricing, composable tools, advertising forecasts and search measurement\.<\/description>/);
  assert.match(trendItem, /<dcterms:modified>2027-01-02<\/dcterms:modified>/);
  assert.ok(!feedItems.some(({ url }) => url === `${origin}/blog/martech-trends-2027/`), "Legacy MarTech trends URL must not be in RSS");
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

test("published Markdown guides appear in discovery and have visible schema dates", () => {
  const guides = readdirSync(join("src", "content", "blog")).filter((name) => name.endsWith(".md"));
  assert.ok(guides.length > 0);
  const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
  const rss = readFileSync(join(dist, "rss.xml"), "utf8");
  const hub = readFileSync(join(dist, "blog", "index.html"), "utf8");
  const search = readFileSync(join(dist, "search", "index.html"), "utf8");
  const author = readFileSync(join(dist, "author", "kurma-prasad", "index.html"), "utf8");
  for (const guide of guides) {
    const slug = guide.slice(0, -3);
    const path = `/blog/${slug}/`;
    const url = `${origin}${path}`;
    const { frontmatter } = parseFrontmatter(readFileSync(join("src", "content", "blog", guide), "utf8"));
    const { pubDate, updatedDate } = frontmatter;
    assert.match(pubDate, /^\d{4}-\d{2}-\d{2}$/, path);
    assert.match(updatedDate, /^\d{4}-\d{2}-\d{2}$/, path);
    const page = readFileSync(join(dist, "blog", slug, "index.html"), "utf8");
    const scripts = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.equal(scripts.length, 1, path);
    const graph = JSON.parse(scripts[0][1])["@graph"];
    const article = graph.find((node) => node["@type"] === "Article");
    assert.equal(article?.datePublished?.slice(0, 10), pubDate, path);
    assert.equal(article?.dateModified?.slice(0, 10), updatedDate, path);
    assert.ok(page.includes(`Published: <strong><time datetime="${pubDate}"`), path);
    assert.ok(page.includes(`Last Updated: <strong><time datetime="${updatedDate}"`), path);
    assert.ok(sitemap.includes(`<loc>${url}</loc><lastmod>${updatedDate}</lastmod>`), path);
    const item = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)].find((match) => match[1].includes(`<link>${url}</link>`));
    assert.ok(item?.[1].includes(`<dcterms:modified>${updatedDate}</dcterms:modified>`), path);
    for (const directory of [hub, search, author]) assert.ok(directory.includes(path), path);
    assert.doesNotMatch(page, /This draft has substantial topic overlap|this draft focuses|before publishing another definition page/i);
  }
});

test("foundational guide diagrams render with accessible descriptions and scroll cues", () => {
  const diagrams = {
    "what-is-a-data-pipeline": "data-pipeline-flow",
    "what-is-a-data-warehouse": "data-warehouse-model",
    "what-is-a-data-lake": "data-lake-zones",
    "what-is-attribution-modeling": "attribution-modeling-path",
    "what-is-account-based-marketing": "account-based-marketing-workflow",
    "what-is-a-customer-engagement-platform": "customer-engagement-journey",
    "what-is-data-lineage": "data-lineage-routing",
    "what-is-identity-resolution": "identity-resolution-review",
    "what-is-incrementality-testing": "incrementality-holdout-design",
    "what-is-lead-scoring": "lead-scoring-handoff",
    "what-is-marketing-mix-modeling": "marketing-mix-modeling-flow",
    "what-is-programmatic-advertising": "programmatic-ad-auction",
  };
  for (const [slug, image] of Object.entries(diagrams)) {
    const page = readFileSync(join(dist, "blog", slug, "index.html"), "utf8");
    const figure = page.match(/<figure class="article-figure article-figure--detail" tabindex="0">([\s\S]*?)<\/figure>/)?.[1];
    assert.ok(figure, `${slug}: missing focusable figure`);
    assert.match(figure, new RegExp(`<img src="/assets/images/editorial/${image}\\.svg" alt="[^"]+" width="1200" height="560"`), slug);
    assert.match(figure, /<figcaption>[\s\S]*scroll horizontally[\s\S]*<\/figcaption>/, slug);
    assert.ok(readFileSync(join(dist, "assets", "images", "editorial", `${image}.svg`)).length > 0, image);
  }
});
