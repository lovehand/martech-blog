import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const reviewDirectory = join("dist", "reviews");

test("review pages retain canonical schema and a usable static table of contents", () => {
  const reviews = readdirSync(reviewDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory());
  assert.ok(reviews.length > 0);

  for (const { name } of reviews) {
    const html = readFileSync(join(reviewDirectory, name, "index.html"), "utf8");
    assert.ok(html.includes(`href="https://martech.blog/reviews/${name}/"`), name);
    const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(schema, `${name}: missing schema`);
    const graph = JSON.parse(schema[1])["@graph"];
    assert.ok(graph.some((node: { "@type"?: string }) => node["@type"] === "Article"), name);
    assert.ok(graph.some((node: { "@type"?: string }) => node["@type"] === "Review"), name);
    const toc = html.match(/<details class="toc-mobile"[^>]*>([\s\S]*?)<\/details>/);
    assert.ok(toc, `${name}: missing static mobile TOC`);
    const anchors = [...toc[1].matchAll(/href="#([^"]+)"/g)];
    assert.ok(anchors.length, `${name}: empty TOC`);
    for (const [, id] of anchors) assert.ok(html.includes(`id="${id}"`), `${name}: missing ${id}`);
    assert.match(html, /class="verdict-box"/, `${name}: missing verdict`);
    assert.match(html, /id="methodology"/, `${name}: missing methodology`);
  }
});

test("review diagrams appear in their relevant sections after the verdict", () => {
  const visuals = JSON.parse(readFileSync(join("src", "data", "review-visuals.json"), "utf8"));
  const sections = JSON.parse(readFileSync(join("src", "data", "review-image-sections.json"), "utf8"));
  const reviews = readdirSync(reviewDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  assert.deepEqual(Object.keys(visuals).sort(), reviews);
  assert.deepEqual(Object.keys(sections).sort(), reviews);

  for (const slug of reviews) {
    const html = readFileSync(join(reviewDirectory, slug, "index.html"), "utf8");
    const hero = `/images/reviews/${slug}/hero.png`;
    const article = html.match(/<article class="article prose">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(article, `${slug}: article missing`);
    assert.doesNotMatch(html, /class="review-cover"|review-decision-guide__mobile/);
    assert.ok(!html.includes(`<img src="${hero}"`), `${slug}: cover should only be used for sharing`);
    if (article.includes('<h2 id="verdict"')) {
      assert.match(article, /<h2 id="verdict">[\s\S]*?<\/h2>\s*<div class="verdict-box"/, `${slug}: verdict must come first`);
    }
    assert.ok(html.includes(`<meta property="og:image" content="https://martech.blog${hero}">`), slug);
    assert.ok(html.includes(`<meta name="twitter:image" content="https://martech.blog${hero}">`), slug);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}")["@graph"];
    assert.equal(graph.find((node: { "@type"?: string }) => node["@type"] === "Article")?.image, `https://martech.blog${hero}`, slug);

    for (const variant of ["features", "decision"] as const) {
      const image = `/images/reviews/${slug}/${variant}.png`;
      const img = article.match(new RegExp(`<img[^>]*src="${image}"[^>]*>`))?.[0];
      assert.ok(img?.includes('loading="lazy"') && img.includes('alt="'), `${slug}: missing accessible ${variant} diagram`);
      assert.ok(img.includes('width="1200"') && img.includes('height="525"'), slug);
      const heading = article.indexOf(`<h2 id="${sections[slug][variant].anchor}"`);
      const nextHeading = article.indexOf("<h2", heading + 1);
      const imgIndex = article.indexOf(img);
      assert.ok(heading >= 0 && imgIndex > heading && (nextHeading < 0 || imgIndex < nextHeading), `${slug}: ${variant} in wrong section`);
    }

    for (const [image, height] of [[hero, 630], [`/images/reviews/${slug}/features.png`, 525], [`/images/reviews/${slug}/decision.png`, 525]] as const) {
      const png = readFileSync(join("dist", image));
      assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", image);
      assert.equal(png.readUInt32BE(16), 1200, image);
      assert.equal(png.readUInt32BE(20), height, image);
    }
  }
});

test("HubSpot uses built font assets and has no inline related-card spacing", () => {
  const html = readFileSync(join(reviewDirectory, "hubspot", "index.html"), "utf8");
  const preloads = [...html.matchAll(/<link rel="preload"[^>]*as="font"[^>]*>/g)];
  assert.equal(preloads.length, 3);
  for (const [preload] of preloads) {
    assert.ok(preload.includes('/_astro/'));
    assert.ok(!preload.includes("/node_modules/"));
  }
  assert.ok(!/style="margin-top:\s*12px"/.test(html));
  assert.ok(html.includes('<meta name="theme-color" content="#0b1c34">'));
});

test("the header and footer show the original logo image", () => {
  const html = readFileSync(join(reviewDirectory, "hubspot", "index.html"), "utf8");
  for (const tag of ["header", "footer"]) {
    const section = html.match(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`));
    assert.ok(section, `missing ${tag}`);
    assert.match(section[0], /<img[^>]*src="\/assets\/images\/logo\.svg"[^>]*alt="MarTech Blog"[^>]*class="logo-image"[^>]*width="320"[^>]*height="64"/);
  }
});
