import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { author } from "../src/data/author.ts";
import { faqs, faqCategories, faqGroups, getFaqSubtopicDescription, getFaqsForArticle, getPublishedCategories, getVisibleCategories, getVisibleFaqs, isPublishedFaq } from "../src/data/faqs.ts";
import { plainAnswer } from "../src/data/faq-library/render.ts";

test("FAQ publication requires Kurma Prasad's recorded approval and published status", () => {
  const draft = {
    ...faqs[0],
    editorialStatus: "Needs Review" as const,
    publicationStatus: "Draft" as const,
    approval: undefined
  };
  const published = {
    ...draft,
    editorialStatus: "Approved" as const,
    publicationStatus: "Published" as const,
    approval: { by: author.name, date: "2027-01-02" }
  };
  assert.equal(isPublishedFaq(published), true);
  assert.equal(isPublishedFaq({ ...published, approval: undefined }), false);
  assert.equal(isPublishedFaq({ ...published, approval: { by: "Someone else", date: "2027-01-02" } }), false);
  assert.equal(isPublishedFaq({ ...published, approval: { by: author.name, date: "2026-02-30" } }), false);
  assert.equal(isPublishedFaq({ ...published, editorialStatus: "Needs Review" }), false);
  assert.equal(isPublishedFaq({ ...published, publicationStatus: "Draft" }), false);
});

test("only categories with approved published answers get routes or search entries", () => {
  const category = { ...faqCategories.find((item) => item.slug === faqs[0].category)!, status: "Published" as const };
  const draft = { ...faqs[0], editorialStatus: "Needs Review" as const, publicationStatus: "Draft" as const, approval: undefined };
  assert.deepEqual(getPublishedCategories([category], [draft]), []);
  const approved = {
    ...faqs[0],
    editorialStatus: "Approved" as const,
    publicationStatus: "Published" as const,
    approval: { by: author.name, date: "2027-01-02" }
  };
  assert.deepEqual(getPublishedCategories([category], [approved]), [category]);
  assert.deepEqual(getPublishedCategories([{ ...category, status: "Planned" }], [approved]), []);
});

test("all approved FAQs and categories are visible in production", () => {
  const previewFaqs = getVisibleFaqs(faqs, true);
  const previewCategories = getVisibleCategories(faqCategories, faqs, true);

  assert.equal(previewFaqs.length, 1002);
  assert.equal(previewCategories.length, 31);
  assert.equal(getVisibleFaqs(faqs, false).length, 1002);
  assert.equal(getVisibleCategories(faqCategories, faqs, false).length, 31);
  assert.ok(previewFaqs.every((faq) => faq.editorialStatus === "Approved" && faq.publicationStatus === "Published"));
  assert.ok(previewFaqs.every((faq) => faq.approval?.by === author.name && faq.approval.date === "2027-01-02"));
});

test("FAQ groups, categories, and subtopics have descriptions and tailored icons", () => {
  assert.deepEqual(faqGroups.map((group) => group.name), [
    "Marketing Technology Fundamentals",
    "Digital Marketing Channels",
    "Analytics and Measurement",
    "Customer Data and Privacy",
    "Advertising Technology",
    "AI and Data Infrastructure"
  ]);
  assert.ok(faqGroups.every((group) => group.description.trim() && group.icon));
  assert.equal(new Set(faqGroups.map((group) => group.icon)).size, 6);
  assert.equal(new Set(faqGroups.map((group) => group.description)).size, 6);
  assert.ok(faqCategories.every((category) => category.description.trim() && category.icon));
  assert.equal(new Set(faqCategories.map((category) => category.icon)).size, 31);
  assert.equal(new Set(faqCategories.map((category) => category.description)).size, 31);
  const subtopicDescriptions = faqs.map((faq) => getFaqSubtopicDescription(
    faqCategories.find((category) => category.slug === faq.category)!.name,
    faq.subtopic
  ));
  assert.ok(subtopicDescriptions.every((description) => description.trim()));
  assert.ok(subtopicDescriptions.every((description) => !description.startsWith("Questions on ")));
});

test("related article links expose approved FAQs in production", () => {
  const relatedFaqs = getFaqsForArticle("/blog/what-is-martech", faqs, false);
  assert.ok(relatedFaqs.some((faq) => faq.id === "faq-martech-definition"));
  assert.equal(getFaqsForArticle("/blog/what-is-martech/", faqs, true).length, relatedFaqs.length);
});

test("built FAQ hub, category routes, sitemap, and visible content include approved answers", () => {
  const hub = readFileSync("dist/faqs/index.html", "utf8");
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  const publishedCategories = getPublishedCategories(faqCategories, faqs);
  const decode = (text: string) => text.replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const normalize = (text: string) => decode(text
    .replace(/<\/?(?:p|section|h[1-6]|li|div|td|th|ul|ol|blockquote)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
  assert.match(hub, /name="robots" content="index, follow"/);
  assert.match(hub, /id="faq-search-index"/);
  assert.ok(hub.includes(`href="${author.path}" rel="author"`));
  for (const group of faqGroups) assert.ok(normalize(hub).includes(normalize(group.description)), group.name);
  for (const category of faqCategories) assert.ok(normalize(hub).includes(normalize(category.description)), category.slug);
  assert.equal((hub.match(/class="faq-icon"/g) ?? []).length, 37);
  assert.equal((hub.match(/<svg width="24" height="24" aria-hidden="true" focusable="false" class="faq-icon"/g) ?? []).length, 37);
  assert.match(sitemap, /<loc>https:\/\/martech\.blog\/faqs\/<\/loc>/);
  assert.equal((sitemap.match(/https:\/\/martech\.blog\/faqs\/[a-z0-9-]+\//g) ?? []).length, 31);
  assert.equal(getVisibleFaqs(faqs, false).length, 1002);

  for (const category of publishedCategories) {
    const path = `dist/faqs/${category.slug}/index.html`;
    assert.ok(existsSync(path), category.slug);
    const html = readFileSync(path, "utf8");
    assert.match(html, /name="robots" content="index, follow"/, category.slug);
    assert.ok(html.includes(`href="${author.path}" rel="author"`), category.slug);
    assert.ok(normalize(html).includes(normalize(category.description)), `${category.slug}: category summary`);
    assert.equal((html.match(/class="faq-icon"/g) ?? []).length, 1, `${category.slug}: category icon`);
    assert.equal((html.match(/<svg width="24" height="24" aria-hidden="true" focusable="false" class="faq-icon"/g) ?? []).length, 1, `${category.slug}: accessible SVG attributes`);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(json, category.slug);
    const graph = JSON.parse(json)["@graph"] ?? [JSON.parse(json)];
    const faqNodes = graph.filter((node: { "@type"?: string }) => node["@type"] === "FAQPage");
    assert.equal(faqNodes.length, 1, `${category.slug}: FAQPage block count`);
    const categoryFaqs = faqs.filter((faq) => faq.category === category.slug);
    assert.equal(faqNodes[0].mainEntity.length, categoryFaqs.length, category.slug);
    assert.equal(
      (html.match(/class="faq-subtopic-intro"/g) ?? []).length,
      new Set(categoryFaqs.map((faq) => faq.subtopic)).size,
      `${category.slug}: subtopic summaries`
    );
    for (const faq of categoryFaqs) {
      const schemaQuestion = faqNodes[0].mainEntity.find((item: { name: string }) => item.name === faq.question);
      assert.ok(schemaQuestion, `${category.slug}: schema question ${faq.id}`);
      assert.equal(schemaQuestion.acceptedAnswer.text, plainAnswer(faq.answer), `${category.slug}: schema answer ${faq.id}`);
      const section = html.match(new RegExp(`<section class="faq-answer" id="${faq.anchorId}"[\\s\\S]*?<\\/section>`))?.[0];
      assert.ok(section, `${category.slug}: visible answer ${faq.id}`);
      const visible = normalize(section);
      assert.ok(visible.includes(normalize(faq.question)), `${category.slug}: visible question ${faq.id}`);
      assert.ok(visible.includes(normalize(plainAnswer(faq.answer))), `${category.slug}: visible answer text ${faq.id}`);
    }
  }

  const relatedPages = new Map<string, string>();
  for (const faq of faqs.filter((item) => isPublishedFaq(item))) {
    for (const url of [...faq.relatedArticles, ...faq.relatedReviews, ...faq.relatedComparisons]) {
      const html = relatedPages.get(url) ?? readFileSync(`dist${url}index.html`, "utf8");
      relatedPages.set(url, html);
      assert.ok(html.includes(`/faqs/${faq.category}/#${faq.anchorId}`), `${url}: missing FAQ link ${faq.id}`);
    }
  }
});
