import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { editorialGraph } from "../src/lib/editorial-schema.ts";

function pages(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? pages(path) : entry.name === "index.html" ? [path] : [];
  });
}

test("article schema uses the page image and retains explicit images and dates", () => {
  const fallback = "https://martech.blog/assets/images/og-default.png";
  const featured = "https://martech.blog/assets/images/featured.png";
  const data = { "@graph": [
    { "@type": "Article", datePublished: "2026-11-18", dateModified: "2026-12-20T14:30:00Z", about: { dateModified: "2026-12-19" } },
    { "@type": "BlogPosting", image: featured }
  ] };
  const graph = editorialGraph("/blog/example/", "Example", data, fallback)["@graph"];
  assert.ok(Array.isArray(graph));
  assert.deepEqual(graph.find((node) => node["@type"] === "Article").image, [fallback]);
  assert.equal(graph.find((node) => node["@type"] === "Article").datePublished, "2026-11-18T00:00:00Z");
  assert.equal(graph.find((node) => node["@type"] === "Article").dateModified, "2026-12-20T14:30:00Z");
  assert.equal(graph.find((node) => node["@type"] === "Article").about.dateModified, "2026-12-19T00:00:00Z");
  assert.equal(data["@graph"][0].datePublished, "2026-11-18");
  assert.equal(graph.find((node) => node["@type"] === "BlogPosting").image, featured);
});

test("review schema is generated only when a review is supplied", () => {
  const image = "https://martech.blog/assets/images/og-default.png";
  const unrated = editorialGraph("/reviews/example/", "Example", {
    "@type": "Article",
    about: { "@type": "SoftwareApplication", name: "Example" }
  }, image)["@graph"];
  assert.ok(Array.isArray(unrated));
  assert.equal(unrated.filter((node) => node["@type"] === "Review").length, 0);
  assert.equal(unrated.find((node) => node["@type"] === "Article").about.name, "Example");

  const rated = editorialGraph("/reviews/example/", "Example", {
    "@type": "Article",
    about: {
      "@type": "SoftwareApplication",
      name: "Example",
      review: { "@type": "Review", reviewRating: { "@type": "Rating", ratingValue: "8" } }
    }
  }, image)["@graph"];
  assert.ok(Array.isArray(rated));
  const review = rated.find((node) => node["@type"] === "Review");
  assert.equal(review.reviewRating.ratingValue, "8");
  assert.equal(review.itemReviewed.name, "Example");
});

test("collection schema names follow the visible page title", () => {
  for (const path of ["/blog/", "/reviews/", "/comparisons/", "/best-tools/", "/tools/"]) {
    const graph = editorialGraph(path, "Updated title", {
      "@type": "CollectionPage", name: "Previous title", description: "Existing description"
    }, "https://martech.blog/assets/images/og-default.png")["@graph"];
    assert.ok(Array.isArray(graph));
    const collection = graph.find((node) => node["@type"] === "CollectionPage");
    assert.equal(collection.name, "Updated title");
    assert.equal(collection.description, "Existing description");
  }
});

function checkDates(value: unknown, file: string): void {
  if (Array.isArray(value)) {
    value.forEach((item) => checkDates(item, file));
  } else if (value !== null && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (key === "datePublished" || key === "dateModified") {
        assert.ok(typeof item === "string", file);
        assert.match(item, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/, file);
        assert.ok(!Number.isNaN(Date.parse(item)), file);
      }
      checkDates(item, file);
    }
  }
}

test("built article schemas have valid images and footer links to the author", () => {
  let articles = 0;
  for (const file of pages("dist")) {
    const page = readFileSync(file, "utf8");
    assert.doesNotMatch(page, /https?:\/\/(?:www\.)?(?:twitter|x)\.com\/martechblog(?:[/"'\s<]|$)/i, file);
    assert.doesNotMatch(page, /https?:\/\/(?:www\.)?facebook\.com\/martech\.blog(?:[/"'\s<]|$)/i, file);
    assert.match(page, /<a href="\/about\/">About<\/a><\/li>\s*<li><a href="\/author\/kurma-prasad\/">Kurma Prasad<\/a>/);
    assert.ok(page.includes('href="https://www.linkedin.com/company/martech-blog/"'), file);
    assert.ok(page.includes('href="https://www.facebook.com/people/Martechblog/61593297787128/"'), file);
    let foundOrganization = false;
    for (const [, json] of page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const schema = JSON.parse(json);
      checkDates(schema, file);
      const nodes = schema["@graph"] ?? [schema];
      const organization = nodes.find((node: { "@id"?: string }) => node["@id"] === "https://martech.blog/#organization");
      if (organization) {
        foundOrganization = true;
        assert.deepEqual(organization.sameAs, [
          "https://www.linkedin.com/company/martech-blog/",
          "https://www.facebook.com/people/Martechblog/61593297787128/"
        ], file);
      }
      for (const node of nodes) {
        if (node["@type"] !== "Article" && node["@type"] !== "BlogPosting") continue;
        articles++;
        assert.ok(node.image, `${file}: missing article image`);
        const images = Array.isArray(node.image) ? node.image : [node.image];
        assert.ok(images.length > 0, `${file}: expected an image URL`);
        for (const image of images) {
          assert.ok(typeof image === "string" && image, `${file}: expected an image URL`);
          const url = new URL(image);
          assert.equal(url.protocol, "https:", file);
          if (url.origin === "https://martech.blog") assert.ok(readFileSync(join("dist", url.pathname)).length > 0, file);
        }
      }
    }
    assert.ok(foundOrganization, file);
  }
  assert.ok(articles > 0);
});
