import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const page = (...parts: string[]) => readFileSync(join("dist", ...parts, "index.html"), "utf8");

test("software evaluations disclose the evidence and scoring limits", () => {
  assert.match(page("reviews"), /Some research pages remain unscored/);
  assert.match(page("best-tools"), /Not every guide ranks products or assigns a score/);
  for (const section of ["reviews", "comparisons", "best-tools"]) {
    for (const entry of readdirSync(join("dist", section), { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const html = page(section, entry.name);
      assert.match(html, /cited vendor documentation and published pricing, where available/);
      assert.match(html, /scores are my editorial judgments, not independent test results/);
      assert.match(html, /Standalone lab test logs for individual articles are not on file/);
    }
  }
  for (const slug of ["activecampaign", "hubspot", "pipedrive", "salesforce", "semrush"]) {
    const html = page("reviews", slug);
    assert.doesNotMatch(html, /Walked through the core workflows/);
    assert.match(html, /Considered core (?:setup )?(?:workflows|needs)/);
  }
});

test("CRM reviews and comparisons provide honest, page-specific verification steps", () => {
  for (const [section, slug, checks] of [
    ["reviews", "hubspot", [/marketing contact/i, /routing rule/i, /form/i]],
    ["reviews", "salesforce", [/custom object/i, /admin maintenance/i, /assignment/i]],
    ["reviews", "pipedrive", [/deal-stage/i, /required fields/i, /LeadBooster/, /Campaigns/]],
    ["comparisons", "hubspot-vs-salesforce", [/routing rules/i, /multi-touch reporting/i, /ongoing admin/i]],
    ["comparisons", "pipedrive-vs-hubspot", [/25 to 50 fictional records/i, /pipeline work/i, /marketing-to-sales contact automation/i]],
  ] as const) {
    const html = page(section, slug);
    const note = html.match(/<aside class="callout" aria-label="Practitioner context and verification notes">([\s\S]*?)<\/aside>/)?.[1];
    assert.ok(note, `${slug}: missing practitioner note`);
    assert.match(note, /no (?:standalone )?.*lab test logs? (?:is|are) on file/i);
    assert.equal([...note.matchAll(/<li>/g)].length, 2, `${slug}: expected two verification steps`);
    for (const check of checks) assert.match(note, check);
    assert.doesNotMatch(readFileSync(join("src", "pages", section, `${slug}.astro`), "utf8"), /<!--\s*TODO:/);
  }
});

test("ActiveCampaign AI credit details match the visible FAQ and structured data", () => {
  const html = page("reviews", "activecampaign");
  assert.match(html, /10 a month on Starter, 50 on Plus and 500 each on Pro and Enterprise/);
  assert.match(html, /contacts skip AI Action Library steps/);
  assert.doesNotMatch(html, /500 credits\/mo on every plan|Every plan includes 500 AI credits/);

  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const nodes = scripts.flatMap((script) => JSON.parse(script[1])["@graph"]);
  const faq = nodes.find((node: { "@type"?: string }) => node["@type"] === "FAQPage");
  const answer = faq.mainEntity.find((entry: { name?: string }) => entry.name === "What is Active Intelligence?").acceptedAnswer.text;
  assert.match(answer, /Starter includes 10 AI credits a month, Plus 50, and Pro and Enterprise 500 each/);
  assert.ok(html.includes(answer));
});

test("Pipedrive annual plan prices match the visible FAQ, schema, and examples", () => {
  const html = page("reviews", "pipedrive");
  assert.match(html, /US\$288 \(Growth\), US\$588 \(Premium\) and US\$828 \(Ultimate\)/);
  assert.match(html, /5 sellers on Growth, annual billing<\/td><td[^>]*>\$120<\/td><td[^>]*>\$1,440/);
  assert.match(html, /10 sellers on Premium[^<]*<\/td><td[^>]*>\$490<\/td><td[^>]*>\$5,880/);
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((script) => JSON.parse(script[1])["@graph"]);
  const faq = nodes.find((node: { "@type"?: string }) => node["@type"] === "FAQPage");
  const answer = faq.mainEntity.find((entry: { name?: string }) => entry.name === "How much does Pipedrive cost?").acceptedAnswer.text;
  assert.ok(html.includes(answer));
  assert.match(answer, /\$14, \$24, \$49 and \$69/);
  for (const slug of ["activecampaign", "hubspot", "salesforce"]) {
    assert.doesNotMatch(page("reviews", slug), /Pipedrive[^<.]*\$79/);
  }
});

test("Semrush review identifies the Ahrefs Starter plan in visible and structured answers", () => {
  const html = page("reviews", "semrush");
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((script) => JSON.parse(script[1])["@graph"]);
  const faq = nodes.find((node: { "@type"?: string }) => node["@type"] === "FAQPage");
  const answer = faq.mainEntity.find((entry: { name?: string }) => entry.name === "Is Semrush better than Ahrefs?").acceptedAnswer.text;
  assert.match(answer, /Starter at \$29 a month and Lite at \$129/);
  assert.ok(html.includes(answer));
  assert.doesNotMatch(html, /cheaper entry plan at \$129/);
});

test("new contextual links point to built pages", () => {
  for (const [source, target] of [
    [["reviews", "activecampaign"], ["tools", "email-marketing-roi-calculator"]],
    [["reviews", "pipedrive"], ["comparisons", "pipedrive-vs-hubspot"]],
    [["reviews", "semrush"], ["best-tools", "seo-software"]],
    [["reviews", "semrush"], ["reviews", "ahrefs"]],
  ]) {
    assert.ok(page(...source).includes(`href="/${target.join("/")}/"`));
    assert.ok(page(...target));
  }
});

test("email buying guides distinguish Mailchimp workflow steps and link to the Klaviyo review", () => {
  const email = page("best-tools", "email-marketing");
  assert.match(email, /up to 200 steps per flow/);
  assert.doesNotMatch(email, /up to 200 flows/);
  assert.match(email, /\$13 a month introductory price/);
  const automation = page("best-tools", "marketing-automation");
  assert.ok(automation.includes('href="/reviews/klaviyo/"'));
  assert.doesNotMatch(automation, /don't have a standalone Klaviyo review/);
  assert.ok(page("reviews", "klaviyo"));
});

test("Klaviyo buying guides include the Email plan's mobile and Composer allowances", () => {
  const email = page("best-tools", "email-marketing");
  assert.match(email, /lists \$5 of mobile messages per month on every plan/);
  assert.match(email, /Free and Email plans include \$10 of Composer usage a month/);
  assert.doesNotMatch(email, /It is an add-on on paid plans/);
  const automation = page("best-tools", "marketing-automation");
  assert.match(automation, /Includes \$5 of mobile messages a month/);
  assert.doesNotMatch(automation, /SMS and MMS are an add-on on paid plans/);
  const review = page("reviews", "klaviyo");
  assert.match(review, /lists \$5 in monthly mobile messages on every plan/);
  assert.doesNotMatch(review, /mobile messages are billed separately/);
  for (const slug of ["mailchimp-vs-klaviyo", "klaviyo-vs-omnisend"]) {
    assert.match(page("comparisons", slug), /every plan lists \$5 of mobile messages monthly|\$5 of mobile messages monthly on every plan/);
  }
});

test("Kit guidance qualifies sending limits and refund eligibility", () => {
  const email = page("best-tools", "email-marketing");
  const review = page("reviews", "kit");
  for (const html of [email, review]) {
    assert.match(html, /unlimited email broadcasts/);
    assert.match(html, /lower sending limit on the free plan/);
    assert.doesNotMatch(html, /no sending limits/);
    assert.ok(html.includes('https://help.kit.com/en/articles/2502679-billing-at-kit'));
  }
  assert.match(email, /new customers can request a full refund within 30 days of their first payment/);
  const nodes = [...email.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((script) => JSON.parse(script[1])["@graph"]);
  const faq = nodes.find((node: { "@type"?: string }) => node["@type"] === "FAQPage");
  const answer = faq.mainEntity.find((entry: { name?: string }) => entry.name === "What is the best free email marketing software?").acceptedAnswer.text;
  assert.ok(email.replaceAll("&#x27;", "'").includes(answer));
});

test("privacy requests have a private contact and the notice describes the current banner", () => {
  for (const slug of ["contact", "privacy-policy"]) {
    const html = page(slug);
    assert.ok(html.includes('href="mailto:kurma14e@duck.com"'));
    assert.doesNotMatch(html, /private (?:contact )?channel for privacy requests (?:is not yet available|has not yet been configured)/);
  }
  assert.match(page("privacy-policy"), /currently does not display a consent banner/);
});

test("Webflow distinguishes its Team platform plan from site plans", () => {
  const html = page("reviews", "webflow");
  assert.match(html, /lists Team separately as a platform plan/);
  assert.doesNotMatch(html, /<tr><th scope="row">Team<\/th>/);
  assert.match(html, /\$2,500 per month with an annual contract required/);
});

test("restored reviews retain discovery links and do not claim unconfirmed product tests", () => {
  const index = page("reviews");
  const search = page("search");
  for (const slug of ["monday-com", "webflow", "thinkific", "elevenlabs"]) {
    const url = `/reviews/${slug}/`;
    assert.ok(index.includes(`href="${url}"`), `${slug}: missing from reviews index`);
    assert.ok(search.includes(url), `${slug}: missing from search`);
    assert.ok(page("reviews", slug));
  }
  for (const slug of ["webflow", "thinkific"]) {
    const html = page("reviews", slug);
    assert.match(html, /no records of a hands-on test for this article/);
    assert.match(html, /not (?:test results|observations from an independent product test)/);
    assert.doesNotMatch(html, /What did the original test involve\?|three weeks building a marketing site|built two courses|course-building experience/);
  }
});
