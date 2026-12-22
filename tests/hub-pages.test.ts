import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const hubs = ["reviews", "best-tools", "comparisons", "blog", "tools"];
const page = (hub: string) => readFileSync(join("dist", hub, "index.html"), "utf8");

test("hub cards and navigation remain available without JavaScript", () => {
  for (const hub of hubs) {
    const html = page(hub);
    const cards = [...html.matchAll(/<article class="card"([^>]*)>([\s\S]*?)<\/article>/g)];
    assert.ok(cards.length >= 6, `${hub}: missing cards`);
    for (const [, attributes, body] of cards) {
      assert.match(attributes, /data-hub-category=/, `${hub}: card category`);
      assert.doesNotMatch(attributes, /\bhidden\b/, `${hub}: card hidden before enhancement`);
      assert.match(body, /class="hub-card-head"[\s\S]*?<svg/, `${hub}: card icon`);
      assert.match(body, /class="card__foot"[\s\S]*?class="link-arrow"/, `${hub}: card footer`);
    }
    assert.match(html, /class="hub-filter-bar"[^>]*\shidden/, `${hub}: filter should require JavaScript`);
    const toc = html.match(/<details class="toc-mobile"[^>]*>([\s\S]*?)<\/details>/);
    assert.ok(toc, `${hub}: missing native mobile TOC`);
    const anchors = [...toc[1].matchAll(/href="#([^"]+)"/g)];
    assert.ok(anchors.length, `${hub}: empty mobile TOC`);
    for (const [, id] of anchors) assert.ok(html.includes(`id="${id}"`), `${hub}: missing ${id}`);
    assert.equal((html.match(/src="\/assets\/images\/logo\.svg"/g) ?? []).length, 2, hub);
  }
});

test("review directory classifies products and preserves its FAQ", () => {
  const html = page("reviews");
  const cards = [...html.matchAll(/<article class="card" data-hub-category="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 22);
  for (const [product, category] of [
    ["HubSpot", "CRM"], ["Klaviyo", "Email &amp; automation"], ["Semrush", "SEO"],
    ["LiveRamp", "Customer data"], ["Webflow", "Website"], ["ElevenLabs", "Audio"],
    ["monday.com", "Work management"], ["Thinkific", "Courses"], ["Systeme.io", "Funnels"]
  ]) {
    const card = cards.find(([, , body]) => body.includes(`>${product}</a>`));
    assert.ok(card, product);
    assert.equal(card[1], category, product);
    assert.match(card[2], /aria-label="Read the [^"]+ review">Read review<\/a>/);
  }
  assert.equal((html.match(/<details><summary><h3>/g) ?? []).length, 6);
});
