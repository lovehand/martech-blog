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
