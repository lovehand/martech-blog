import { test } from "node:test";
import assert from "node:assert/strict";
import { articleNode, editorialGraph, organizationId, personId } from "../src/lib/editorial-schema.ts";

const image = "https://martech.blog/assets/images/og-default.png";
const find = (graph, type) => graph["@graph"].find((node) => node["@type"] === type);

test("builds separate site, organization, author and homepage entities", () => {
  const graph = editorialGraph("/", "Home", undefined, image, "Home description");
  assert.equal(new Set(graph["@graph"].map((node) => node["@id"])).size, graph["@graph"].length);
  assert.equal(find(graph, "WebSite").potentialAction.target.urlTemplate, "https://martech.blog/search/?q={search_term_string}");
  assert.equal(find(graph, "Organization").founder["@id"], personId);
  assert.equal(find(graph, "WebPage").isPartOf["@id"], "https://martech.blog/#website");
});

test("flattens incoming graphs, preserves article dates, and removes empty values", () => {
  const input = {
    "@graph": [
      { "@graph": [{ "@type": "Article", dateModified: "2026-12-20", extra: [null, "", []] }] },
      { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Question" }] }
    ]
  };
  const graph = editorialGraph("/blog/what-is-crm", "What Is CRM?", input, image, "Description");
  const article = find(graph, "Article");
  assert.equal(article["@id"], "https://martech.blog/blog/what-is-crm/#article");
  assert.equal(article.dateModified, "2026-12-20T00:00:00Z");
  assert.equal(article.author["@id"], personId);
  assert.deepEqual(article.image, [image]);
  assert.equal(article.about.name, "CRM");
  assert.equal(article.extra, undefined);
  assert.equal(find(graph, "FAQPage")["@id"], "https://martech.blog/blog/what-is-crm/#faq");
  assert.equal(articleNode(input).dateModified, "2026-12-20");
  assert.ok(graph["@graph"].every((node) => !node["@graph"]));
});

test("merges shared entity IDs and rewrites references to legacy page IDs", () => {
  const graph = editorialGraph("/about/", "About", { "@graph": [
    { "@type": "Organization", "@id": organizationId, slogan: "Independent" },
    { "@type": "AboutPage", "@id": "https://martech.blog/about/#about", specialty: "Marketing" },
    { "@type": "Thing", subjectOf: { "@id": "https://martech.blog/about/#about" } }
  ] }, image);
  assert.equal(graph["@graph"].filter((node) => node["@id"] === organizationId).length, 1);
  assert.equal(find(graph, "Organization").slogan, "Independent");
  assert.equal(find(graph, "AboutPage").specialty, "Marketing");
  assert.equal(find(graph, "AboutPage").author["@id"], personId);
  assert.equal(find(graph, "AboutPage").publisher["@id"], organizationId);
  assert.deepEqual(find(graph, "AboutPage").about, [{ "@id": organizationId }, { "@id": personId }]);
  assert.equal(find(graph, "Thing").subjectOf["@id"], "https://martech.blog/about/#webpage");
  const policy = editorialGraph("/editorial-policy/", "Editorial policy", undefined, image);
  assert.equal(find(policy, "AboutPage")["@id"], "https://martech.blog/editorial-policy/#webpage");
});

test("separates a supplied review and its explicit score from the software", () => {
  const offer = { "@type": "Offer", name: "Free tools", price: "0", priceCurrency: "USD" };
  const data = { "@type": "Article", about: { "@type": "SoftwareApplication", name: "Example", offers: offer, review: {
    "@type": "Review", reviewRating: { "@type": "Rating", ratingValue: "8.6" }
  } } };
  const graph = editorialGraph("/reviews/example/", "Example review", data, image);
  assert.equal(find(graph, "Review").reviewRating.ratingValue, "8.6");
  assert.equal(find(graph, "Review").itemReviewed["@id"], "https://martech.blog/reviews/example/#software");
  assert.equal(find(graph, "Review").itemReviewed.name, "Example");
  assert.equal(find(graph, "Article").about["@id"], "https://martech.blog/reviews/example/#software");
  assert.equal(find(graph, "Article").about.name, "Example");
  assert.deepEqual(find(graph, "SoftwareApplication").offers, offer);
  const unscored = editorialGraph("/reviews/example/", "Example review", {
    "@type": "Article", mentions: [{ "@type": "SoftwareApplication", name: "Example" }]
  }, image);
  assert.equal(find(unscored, "Review"), undefined);
});

test("creates a comparison list from supplied products and links free tools", () => {
  const data = { "@type": "Article", mentions: [
    { "@type": "SoftwareApplication", name: "First" }, { "@type": "SoftwareApplication", name: "Second" }
  ] };
  const graph = editorialGraph("/comparisons/first-vs-second/", "First vs Second", data, image);
  assert.deepEqual(find(graph, "ItemList").itemListElement.map((item) => item.name), ["First", "Second"]);
  const tool = editorialGraph("/tools/example/", "Example", undefined, image, "Description");
  assert.equal(find(tool, "WebApplication").creator["@id"], organizationId);
  assert.equal(find(tool, "WebPage").mainEntity["@id"], "https://martech.blog/tools/example/#webapp");
  assert.deepEqual(find(tool, "WebApplication").offers, { "@type": "Offer", price: "0", priceCurrency: "USD" });
  assert.equal(find(tool, "WebApplication").review, undefined);
  assert.equal(find(tool, "WebApplication").aggregateRating, undefined);
  const hub = editorialGraph("/tools/", "Tools", { "@type": "CollectionPage", description: "Visible introduction" }, image, "Meta description");
  assert.equal(find(hub, "CollectionPage").description, "Visible introduction");
  assert.equal(find(hub, "CollectionPage").editor["@id"], personId);
  assert.equal(find(hub, "CollectionPage").author["@id"], personId);
  assert.equal(find(hub, "CollectionPage").publisher["@id"], organizationId);
});
