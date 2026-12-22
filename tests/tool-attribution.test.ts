import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const origin = "https://martech.blog";
const person = `${origin}/author/kurma-prasad/#person`;
const organization = `${origin}/#organization`;
const html = (...path: string[]) => readFileSync(join("dist", ...path, "index.html"), "utf8");
const graph = (page: string) => {
  const script = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(script);
  return JSON.parse(script[1])["@graph"];
};

test("about identifies the founder and preserves the connected organization", () => {
  const page = html("about");
  assert.match(page, /By <strong><a href="\/author\/kurma-prasad\/">Kurma Prasad<\/a><\/strong>, Founder/);
  assert.ok(page.indexOf('id="why"') < page.indexOf('id="founder"'));
  assert.ok(page.indexOf('id="founder"') < page.indexOf('id="challenge"'));
  assert.match(page, /Reviews are written by Kurma and represent his personal evaluation/);
  const nodes = graph(page);
  assert.equal(nodes.find((node: { "@type": string }) => node["@type"] === "AboutPage").author["@id"], person);
  assert.equal(nodes.find((node: { "@type": string }) => node["@type"] === "Organization").founder["@id"], person);
  assert.doesNotMatch(page, /Every major page shows the date it was last updated/);
  assert.match(page, /An update date does not mean every fact on the page was checked on that date/);
});

test("author profile identifies its self-reported LinkedIn career history", () => {
  const page = html("author", "kurma-prasad");
  assert.match(page, /Founder &amp; Lead Reviewer, MarTech Blog:<\/strong> June 2026–present/);
  assert.match(page, /Performance Marketing Specialist, Stirista:<\/strong> November 2021–present/);
  assert.match(page, /Performance Marketing Consultant, Freelance:<\/strong> November 2019–April 2021/);
  assert.match(page, /Digital Marketing Strategist, Lead to Market:<\/strong> March 2017–September 2019/);
  assert.match(page, /Search Engine Optimization Manager, LeanSpoon:<\/strong> April 2016–July 2018/);
  assert.match(page, /These roles and dates are self-reported on LinkedIn/);
  assert.ok(page.includes('href="https://www.linkedin.com/in/kurma-prasad/"'));
});

test("the tool hub and each tool identify their creator and appear in discovery files", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  const guide = readFileSync(join("dist", "llms.txt"), "utf8");
  const routes = ["", ...readdirSync(join("dist", "tools"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)];
  assert.ok(routes.length > 1);
  for (const route of routes) {
    const url = `${origin}/tools/${route ? `${route}/` : ""}`;
    const page = html("tools", ...(route ? [route] : []));
    const nodes = graph(page);
    const type = route ? "WebApplication" : "CollectionPage";
    const matches = nodes.filter((node: { "@type": string }) => node["@type"] === type);
    assert.equal(matches.length, 1, `${url}: expected one ${type}`);
    assert.equal(matches[0].author["@id"], person, url);
    assert.equal(matches[0].publisher["@id"], organization, url);
    assert.match(page, /Built by <a href="\/author\/kurma-prasad\/"[^>]*>Kurma Prasad<\/a> for MarTech Blog/);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${url}: missing from sitemap`);
    assert.ok(guide.includes(`](${url})`), `${url}: missing from llms.txt`);
  }
  assert.ok(graph(html("tools", "crm-cost-calculator")).some((node: { "@type": string }) => node["@type"] === "FAQPage"));
});

test("tools directory dates its own guidance and distinguishes tool limitations", () => {
  const page = html("tools");
  const nodes = graph(page);
  const collection = nodes.find((node: { "@type": string }) => node["@type"] === "CollectionPage");
  const date = collection.dateModified.slice(0, 10);
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  assert.ok(page.includes(`<h1>${collection.name}</h1>`));
  assert.ok(page.includes(`<p class="lead">${collection.description}</p>`));
  assert.ok(page.includes(`Directory updated <time datetime="${date}"`));
  assert.ok(sitemap.includes(`<loc>${origin}/tools/</loc><lastmod>${date}</lastmod>`));
  assert.equal(collection.datePublished, undefined);
  assert.ok(!nodes.some((node: { "@type": string }) => ["Article", "BlogPosting", "WebApplication"].includes(node["@type"])));
  assert.match(page, /This example is not a vendor quote or an observed customer result/);
  assert.match(page, /Do not assume every tool has the same network or storage behavior/);
  assert.match(page, /geo tests need a separate design/);
  for (const id of ["choose-a-tool", "use-results", "tool-trust", "tool-questions"]) {
    assert.ok(page.includes(`href="#${id}"`));
    assert.ok(page.includes(`id="${id}"`));
  }
});

test("dated tools show their update date without a duplicate brand byline", () => {
  for (const [route, date, label] of [
    ["crm-cost-calculator", "2026-12-21", "December 21, 2026"],
    ["identity-resolution-stack-estimator", "2026-12-03", "December 3, 2026"],
    ["ad-copy-landing-page-message-match-checker", "2026-12-21", "December 21, 2026"],
    ["ab-test-significance-calculator", "2026-12-20", "December 20, 2026"],
    ["incrementality-holdout-planner", "2026-12-21", "December 21, 2026"]
  ]) {
    const hero = html("tools", route).match(/<section class="page-hero"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(hero, `${route}: missing hero`);
    assert.match(hero, /Built by <a href="\/author\/kurma-prasad\/"/);
    assert.doesNotMatch(hero, /By\s*<strong[^>]*>MarTech Blog<\/strong>/);
    assert.ok(hero.includes(`datetime="${date}"`), route);
    assert.ok(hero.includes(label), route);
    assert.match(hero, /Updated\s*<strong/);
  }
});

test("revised tools connect visible update dates and source limits to application markup", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  for (const route of [
    "crm-cost-calculator", "spf-dkim-dmarc-generator", "saas-cac-payback-ltv-calculator",
    "serp-title-meta-pixel-checker", "ad-copy-landing-page-message-match-checker",
    "email-subject-line-preview-checker"
  ]) {
    const page = html("tools", route);
    const nodes = graph(page);
    const application = nodes.find((node: { "@type": string }) => node["@type"] === "WebApplication");
    const date = application.dateModified.slice(0, 10);
    assert.ok(page.includes(`datetime="${date}"`), route);
    assert.ok(sitemap.includes(`<loc>${origin}/tools/${route}/</loc><lastmod>${date}</lastmod>`), route);
    assert.match(page, /According to/);
    assert.match(page, /not independent certification/);
    assert.ok(!nodes.some((node: { "@type": string }) => ["Article", "BlogPosting"].includes(node["@type"])), route);
  }
  const email = html("tools", "email-subject-line-preview-checker");
  assert.match(email, /not a spam-filter prediction/);
  assert.doesNotMatch(email, /cheapest open-rate improvements|can trip filters/);
});

test("ROAS guidance distinguishes a target margin from an addition to the ratio", () => {
  const page = html("tools", "roas-break-even-calculator");
  assert.match(page, /divide 1 by gross margin minus that desired share/);
  assert.doesNotMatch(page, /add the margin you want/);
  assert.match(page, /does not establish that ads caused the attributed revenue/);
  const faq = graph(page).find((node: { "@type": string }) => node["@type"] === "FAQPage");
  const target = faq.mainEntity.find((entry: { name: string }) => entry.name === "What is a target ROAS?");
  assert.match(target.acceptedAnswer.text, /desired share must be lower than gross margin/);
});

test("holdout planner qualifies geo comparisons and the limits of its estimates", () => {
  const page = html("tools", "incrementality-holdout-planner");
  assert.match(page, /Geo and other clustered tests need a separate design/);
  assert.match(page, /the two approximations are not exact inverses/);
  assert.doesNotMatch(page, /Any difference is attributed to paid media/);
  const faq = graph(page).find((node: { "@type": string }) => node["@type"] === "FAQPage");
  const geo = faq.mainEntity.find((entry: { name: string }) => entry.name === "What is a geo-lift test?");
  assert.match(geo.acceptedAnswer.text, /Differences can also reflect other factors/);
});
