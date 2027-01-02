import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const sections = ["blog", "reviews", "comparisons", "best-tools"];
const person = "https://martech.blog/author/kurma-prasad/#person";
const organization = "https://martech.blog/#organization";
interface SchemaNode {
  "@id"?: string;
  description?: string;
  jobTitle?: string;
  worksFor?: { name?: string; url?: string };
  sameAs?: string[];
  knowsAbout?: string[];
  "@type"?: string;
  author?: { "@id"?: string };
  publisher?: { "@id"?: string };
  editor?: { "@id"?: string };
  mainEntity?: { "@id"?: string };
  itemReviewed?: { aggregateRating?: unknown };
  reviewRating?: { ratingValue?: string };
  datePublished?: string;
  dateModified?: string;
  breadcrumb?: unknown;
  about?: unknown;
}
const html = (...path: string[]) => readFileSync(join("dist", ...path, "index.html"), "utf8");
const sitemapDate = (sitemap: string, url: string) => {
  const entry = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
    .find((match) => match[1] === url);
  assert.ok(entry, `${url}: missing sitemap date`);
  assert.match(entry[2], /^\d{4}-\d{2}-\d{2}$/);
  return entry[2];
};
const nodes = (page: string): SchemaNode[] => {
  const scripts = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0);
  return scripts.flatMap((script) => {
    const data = JSON.parse(script[1]);
    return data["@graph"] ?? [data];
  });
};

test("individual articles have visible author metadata and connected schema", () => {
  for (const section of sections) {
    const articles = readdirSync(join("dist", section), { withFileTypes: true })
      .filter((entry) => entry.isDirectory());
    assert.ok(articles.length > 0);
    for (const { name } of articles) {
      const page = html(section, name);
      const graph = nodes(page);
      const article = graph.find((node) => node["@type"] === "Article" || node["@type"] === "BlogPosting");
      assert.ok(article, `${section}/${name}: missing article`);
      assert.equal(article.author?.["@id"], person);
      assert.equal(article.publisher?.["@id"], organization);
      assert.ok(article.dateModified);
      assert.match(page, /<\/h1>\s*<div class="meta article-byline">/);
      const byline = page.match(/<div class="meta article-byline">[\s\S]*?<\/div>/)?.[0];
      assert.ok(byline?.includes('href="/about/"'), `${section}/${name}: missing About link`);
      assert.ok(byline.includes('href="/editorial-policy/"'), `${section}/${name}: missing policy link`);
      assert.match(page, /Last Updated:.*?<time datetime=/);
      assert.ok(page.includes(`datetime="${article.dateModified.slice(0, 10)}"`));
      if (article.datePublished) {
        assert.ok(byline.includes(`datetime="${article.datePublished.slice(0, 10)}"`), `${section}/${name}: missing publication date`);
      } else {
        assert.doesNotMatch(byline, /Published:/, `${section}/${name}: unexpected publication date`);
      }
      assert.match(page, /class="callout author-bio"/);
      assert.match(page, /I distinguish research from direct testing\./);
      assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList" || node.breadcrumb));
      if (section === "blog") {
        assert.doesNotMatch(page, /aria-label="How I evaluate software"/);
      } else {
        assert.match(page, /aria-label="How I evaluate software"/);
      }
      if (section === "reviews") {
        const review = graph.find((node) => node["@type"] === "Review");
        if (review) {
          assert.ok(review.itemReviewed, `${section}/${name}: missing reviewed item`);
          assert.equal(review.author?.["@id"], person);
        }
      }
    }
  }
  const trends = html("blog", "martech-trends");
  const trendsArticle = nodes(trends).find((node) => node["@type"] === "Article");
  assert.equal(trendsArticle?.datePublished?.slice(0, 10), "2026-12-01");
  assert.equal(trendsArticle?.dateModified?.slice(0, 10), "2027-01-02");
  assert.equal(trendsArticle?.author?.["@id"], person);
  assert.match(trends, /<h1>MarTech Trends for 2027: AI, Budgets and Measurement<\/h1>/);
  assert.equal(nodes(html("blog", "crm-analytics")).find((node) => node["@type"] === "Article")?.datePublished, undefined);
  assert.equal(nodes(html("reviews", "monday-com")).find((node) => node["@type"] === "Article")?.datePublished?.slice(0, 10), "2026-12-19");
});

test("hub pages identify their editor without article-only components", () => {
  for (const section of sections) {
    const page = html(section);
    const collection = nodes(page).find((node) => node["@type"] === "CollectionPage");
    assert.equal(collection?.editor?.["@id"], person);
    assert.equal(collection?.publisher?.["@id"], organization);
    assert.match(page, /independently researched and written by/);
    assert.doesNotMatch(page, /article-byline|author-bio|aria-label="How I evaluate software"/);
  }
});

test("homepage and directory sitemap dates are no earlier than visible updates", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  for (const section of ["", "best-tools", "blog", "comparisons", "reviews", "tools"]) {
    const page = section ? html(section) : html();
    const label = section ? "Directory" : "Homepage";
    const date = page.match(new RegExp(`${label} updated <time datetime="([^"]+)"`))?.[1];
    assert.ok(date, `${section || "homepage"}: missing visible update date`);
    const url = `https://martech.blog/${section ? `${section}/` : ""}`;
    assert.ok(sitemapDate(sitemap, url) >= date, url);
    if (section) {
      const collection = nodes(page).find((node) => node["@type"] === "CollectionPage");
      assert.equal(collection?.dateModified?.slice(0, 10), date, url);
    }
  }
});

test("blog directory dates and starting guides match its collection markup", () => {
  const page = html("blog");
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
  const collection = graph["@graph"].find((node: SchemaNode) => node["@type"] === "CollectionPage");
  assert.ok(collection);
  assert.match(page, new RegExp(`Directory updated <time datetime="${collection.dateModified.slice(0, 10)}"`));
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  assert.ok(sitemapDate(sitemap, "https://martech.blog/blog/") >= collection.dateModified.slice(0, 10));
  assert.equal(collection.mainEntity["@type"], "ItemList");
  for (const item of collection.mainEntity.itemListElement) {
    const path = new URL(item.url).pathname;
    assert.ok(page.includes(`href="${path}"`), `${path}: schema entry is not linked`);
    const destination = readFileSync(join("dist", path.slice(1), "index.html"), "utf8");
    assert.ok(destination.includes(`href="${item.url}"`), `${path}: destination is not canonical`);
  }
  assert.ok(!graph["@graph"].some((node: SchemaNode) => ["Article", "BlogPosting"].includes(node["@type"] ?? "")));
  assert.match(page, /General experience is not evidence that a particular product was tested/);
});

test("author profile lists every individual article and about links the entities", () => {
  const profile = html("author", "kurma-prasad");
  assert.equal(nodes(profile).find((node) => node["@type"] === "ProfilePage")?.mainEntity?.["@id"], person);
  for (const section of sections) {
    for (const entry of readdirSync(join("dist", section), { withFileTypes: true })) {
      if (entry.isDirectory()) assert.ok(profile.includes(`href="/${section}/${entry.name}/"`));
    }
  }
  const about = nodes(html("about")).find((node) => node["@type"] === "AboutPage");
  assert.deepEqual(about?.about, [{ "@id": organization }, { "@id": person }]);
});

test("trust pages identify their page type and current modification date", () => {
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  for (const [path, type] of [
    ["author/kurma-prasad", "ProfilePage"],
    ["editorial-policy", "AboutPage"],
    ["affiliate-disclosure", "AboutPage"],
    ["privacy-policy", "WebPage"],
    ["terms-of-service", "WebPage"],
    ["contact", "ContactPage"]
  ]) {
    const page = html(...path.split("/"));
    const graph = nodes(page);
    const matching = graph.filter((node) => node["@type"] === type);
    assert.equal(matching.length, 1, path);
    const date = matching[0].dateModified?.slice(0, 10);
    assert.ok(date, path);
    assert.ok(page.includes(`datetime="${date}"`), path);
    assert.ok(sitemap.includes(`<loc>https://martech.blog/${path}/</loc><lastmod>${date}</lastmod>`), path);
    assert.ok(!graph.some((node) => ["Article", "BlogPosting", "Review"].includes(node["@type"] ?? "")), path);
    if (type === "ProfilePage") assert.equal(matching[0].mainEntity?.["@id"], person);
  }
  assert.match(html("privacy-policy"), /current tag configuration has not been independently verified/);
  assert.match(html("editorial-policy"), /not evidence of an independently documented test/);
  assert.match(html("contact"), /Do not post a private quote or contract in a public issue/);
});

test("buying directory provides dated guidance and truthful examples", () => {
  const page = html("best-tools");
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
  const collection = graph["@graph"].find((node: SchemaNode) => node["@type"] === "CollectionPage");
  const date = collection.dateModified.slice(0, 10);
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  assert.ok(page.includes(`Directory updated <time datetime="${date}"`));
  assert.ok(sitemapDate(sitemap, "https://martech.blog/best-tools/") >= date);
  assert.equal(collection.mainEntity["@type"], "ItemList");
  for (const item of collection.mainEntity.itemListElement) {
    assert.ok(page.includes(`href="${new URL(item.url).pathname}"`));
  }
  assert.match(page, /hypothetical example/);
  assert.match(page, /This is not a price for any product/);
  assert.match(page, /not a claim that I tested these products/);
  for (const id of ["trial-plan", "buying-faq"]) {
    assert.ok(page.includes(`href="#${id}"`));
    assert.ok(page.includes(`id="${id}"`));
  }
});

test("ratings match visible review scores and unscored research is not assigned a rating", () => {
  for (const [slug, score] of Object.entries({ activecampaign: "8.5", hubspot: "8.6", pipedrive: "8.7", salesforce: "8.9", semrush: "8.3" })) {
    const review = nodes(html("reviews", slug)).find((node) => node["@type"] === "Review");
    assert.equal(review?.reviewRating?.ratingValue, score);
    assert.equal(review?.itemReviewed?.aggregateRating, undefined);
  }
  for (const slug of ["close-crm", "amperity", "liveramp"]) {
    const research = html("reviews", slug);
    assert.ok(!nodes(research).some((node) => node["@type"] === "Review"), slug);
  }
  assert.match(html("reviews", "liveramp"), /no hands-on testing/);
});

test("FAQ structured data matches the visible questions and answers", () => {
  for (const [section, slug] of [
    ["reviews", "close-crm"],
    ["comparisons", "close-vs-pipedrive"],
    ["comparisons", "hubspot-vs-marketo"],
    ["blog", "customer-retention-software"],
    ["comparisons", "pipedrive-vs-hubspot"],
    ["comparisons", "salesforce-marketing-cloud-alternatives"]
  ]) {
    const page = html(section, slug);
    const json = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(json, slug);
    const faq = JSON.parse(json)["@graph"].find((node: { "@type"?: string }) => node["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity?.length, 6, slug);
    const visible = page.replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'");
    for (const question of faq.mainEntity) {
      assert.ok(visible.includes(`<h3>${question.name}</h3><p>${question.acceptedAnswer.text}</p>`), `${slug}: ${question.name}`);
    }
  }
});

test("editorial voice changes preserve reader examples and the footer disclosure", () => {
  const comparison = html("comparisons", "activecampaign-vs-hubspot");
  assert.match(comparison, /My pick for/);
  assert.match(comparison, /Read my full <a href="\/reviews\/activecampaign\/">ActiveCampaign review<\/a>/);
  assert.match(comparison, /If I use affiliate links, I may earn a commission at no extra cost to you\. It never changes my verdicts\./);

  const workflows = html("blog", "email-automation-workflows");
  assert.match(workflows, /Questions\? Reply to this email and we will help\./);
  assert.match(workflows, /Do you still want to hear from us\?/);
  assert.match(html("comparisons", "cdp-vs-identity-resolution-platforms"), /We need a customer profile and campaigns/);
});

test("pricing check dates and limitations remain visible", () => {
  const comparison = html("comparisons", "activecampaign-vs-hubspot");
  assert.match(comparison, /<caption>ActiveCampaign vs HubSpot at a glance\. Most pricing was checked in November 2026/);
  assert.match(comparison, /Other claims have not all been reverified/);
  assert.doesNotMatch(comparison, /Pricing and plan details need review/);

  const crm = html("best-tools", "crm-software");
  assert.match(crm, /Most prices were checked in November 2026; Pipedrive was checked on December 15, 2026/);
  assert.match(crm, /Where a current price could not be confirmed/);
  assert.doesNotMatch(crm, /Pricing and plan details need review/);
});

test("comparison directory identifies its own update and linked starting guides", () => {
  const page = html("comparisons");
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
  const collection = graph["@graph"].find((node: SchemaNode) => node["@type"] === "CollectionPage");
  const date = collection.dateModified.slice(0, 10);
  assert.ok(page.includes(`Directory updated <time datetime="${date}"`));
  assert.equal(collection.datePublished, undefined);
  for (const item of collection.mainEntity.itemListElement) {
    const path = new URL(item.url).pathname;
    assert.ok(page.includes(`href="${path}"`));
    assert.ok(html("comparisons", path.split("/")[2]).includes(`href="${item.url}"`));
  }
  assert.match(page, /general experience is not evidence that a particular product was tested/);
  assert.ok(!graph["@graph"].some((node: SchemaNode) => ["Article", "BlogPosting"].includes(node["@type"] ?? "")));
});

test("reviews directory provides substantial guidance with truthful collection metadata", () => {
  const page = html("reviews");
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
  const collection = graph["@graph"].find((node: SchemaNode) => node["@type"] === "CollectionPage");
  assert.ok(collection);
  assert.ok(page.includes(`<h1>${collection.name}</h1>`));
  assert.ok(page.includes(`<p class="lead">${collection.description}</p>`));
  assert.ok(page.includes(`<h3>${collection.mainEntity.name}</h3>`));
  const date = collection.dateModified.slice(0, 10);
  assert.ok(page.includes(`Directory updated <time datetime="${date}"`));
  const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
  assert.ok(sitemapDate(sitemap, "https://martech.blog/reviews/") >= date);
  assert.equal(collection.datePublished, undefined);
  assert.ok(!graph["@graph"].some((node: SchemaNode) => ["Article", "BlogPosting", "Review"].includes(node["@type"] ?? "")));
  for (const item of collection.mainEntity.itemListElement) {
    const path = new URL(item.url).pathname;
    assert.ok(page.includes(`href="${path}"`));
    assert.ok(html("reviews", path.split("/")[2]).includes(`href="${item.url}"`));
  }
  const guidance = page.match(/<section[^>]*id="review-guidance"[\s\S]*?<\/section>/)?.[0];
  assert.ok(guidance);
  const text = guidance.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " ");
  assert.ok((text.match(/\b[\w]+(?:['-][\w]+)*\b/g) ?? []).length > 2500);
  assert.match(guidance, /Standalone lab test logs for individual articles are not on file/);
  assert.match(guidance, /subjective editorial judgment/);
  assert.match(guidance, /hypothetical quote/);
  assert.match(guidance, /Google also emphasizes quality and originality rather than length/);
  assert.ok(guidance.includes('href="https://knowledge.hubspot.com/records/marketing-contacts"'));
  assert.ok(guidance.includes('href="https://mailchimp.com/help/about-your-contacts/"'));
});

test("author card and Person schema share the verified biography", () => {
  const biography = "Kurma Prasad is the founder of MarTech Blog and has spent more than 5 years as a Performance Marketing Specialist at Stirista, a B2B data and identity platform, working on data-driven B2B campaigns, multi-channel execution, and audience targeting. With over 10 years across paid acquisition, account-based marketing (ABM), CRM implementation, lead routing, marketing automation, and technical SEO, he writes software reviews and buying guides that clearly separate practical campaign experience from public vendor documentation.";
  for (const path of [["reviews", "hubspot"], ["author", "kurma-prasad"]]) {
    const page = html(...path);
    const bio = page.match(/<aside class="callout author-bio"[\s\S]*?<\/aside>/)?.[0];
    assert.ok(bio, `${path.join("/")}: missing bio`);
    const body = bio.match(/<p class="author-bio__text">([\s\S]*?)<\/p>/)?.[1];
    assert.equal(body?.replace(/<[^>]*>/g, ""), biography);
    assert.match(bio, /class="author-bio__avatar" aria-hidden="true">KP<\/div>/);
    assert.match(bio, /href="\/author\/kurma-prasad\/" rel="author">Kurma Prasad<\/a>/);
    assert.doesNotMatch(bio, /href="https:\/\/www\.stirista\.com\/"/);
    assert.match(bio, /href="\/author\/kurma-prasad\/">More by Kurma/);
    assert.match(bio, /href="https:\/\/www\.linkedin\.com\/in\/kurma-prasad\/" target="_blank" rel="noopener noreferrer">LinkedIn<\/a>/);
    assert.ok(bio.includes('href="/editorial-policy/"'));
    const personNode = nodes(page).find((node) => node["@id"] === person);
    assert.equal(personNode?.description, biography);
    assert.equal(personNode?.jobTitle, "Performance Marketing Specialist");
    assert.deepEqual(personNode?.worksFor, { "@type": "Organization", name: "Stirista", url: "https://www.stirista.com/" });
    assert.deepEqual(personNode?.sameAs, ["https://www.linkedin.com/in/kurma-prasad/"]);
    for (const topic of ["B2B performance marketing", "Account-based marketing (ABM)", "Audience targeting", "CRM implementation", "Lead routing", "Marketing automation", "Email marketing", "Technical SEO", "Analytics"]) {
      assert.ok(personNode?.knowsAbout?.includes(topic), topic);
    }
  }
  assert.match(html("author", "kurma-prasad"), /not independently documented test results/);
  for (const path of [["reviews"], ["best-tools"], ["author", "kurma-prasad"]]) {
    assert.doesNotMatch(html(...path), /career details are self-reported|professional profile describes|roles and dates are self-reported/i);
  }
});

test("Stirista is linked only from the author and About pages", () => {
  const allowed = new Set([join("dist", "author", "kurma-prasad", "index.html"), join("dist", "about", "index.html")]);
  const checkDirectory = (directory: string) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) {
        checkDirectory(path);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        const page = readFileSync(path, "utf8");
        const links = [...page.matchAll(/<a\b[^>]*href="https:\/\/www\.stirista\.com\/"[^>]*>/g)];
        assert.equal(links.length, allowed.has(path) ? 1 : 0, path);
        for (const [link] of links) assert.match(link, /target="_blank" rel="noopener noreferrer"/);
      }
    }
  };
  checkDirectory("dist");
});


test("buying directory distinguishes hypothetical trial and cost examples", () => {
  const page = html("best-tools");
  assert.match(page, /hypothetical example/);
  assert.match(page, /This is not a price for any product/);
  assert.match(page, /not a claim that I tested these products/);
  assert.ok(page.includes('href="https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/multi-factor-authentication"'));
  for (const id of ["trial-plan", "buying-faq"]) {
    assert.ok(page.includes(`href="#${id}"`));
    assert.ok(page.includes(`id="${id}"`));
  }
});

test("comparison and CRM pricing explain verification dates and limits", () => {
  const comparison = html("comparisons", "activecampaign-vs-hubspot");
  assert.match(comparison, /<caption>ActiveCampaign vs HubSpot at a glance\. Most pricing was checked in November 2026/);
  assert.match(comparison, /Other claims have not all been reverified/);
  assert.doesNotMatch(comparison, /Pricing and plan details need review/);

  const crm = html("best-tools", "crm-software");
  assert.match(crm, /Most prices were checked in November 2026; Pipedrive was checked on December 15, 2026/);
  assert.match(crm, /Where a current price could not be confirmed, check the vendor's quote/);
  assert.match(crm, /Pipedrive says more than 100,000 sales teams use it/);
  assert.doesNotMatch(crm, /Pricing and plan details need review/);
});

test("email experiment guidance distinguishes workflows from unproven winners", () => {
  const workflows = html("blog", "email-automation-workflows");
  assert.match(workflows, /a small or inconclusive test does not establish a winner/);
  assert.match(workflows, /test a single email or compare entire workflows/);
  assert.match(workflows, /href="\/blog\/a-b-test-statistical-significance\/"/);
  assert.doesNotMatch(workflows, /Do not A\/B test the entire workflow/);
  assert.doesNotMatch(workflows, /The most effective workflows are/);

  const significance = html("blog", "a-b-test-statistical-significance");
  assert.match(significance, /larger absolute z-score means a stronger signal/);
  assert.doesNotMatch(significance, /why the other direction is impossible/);
});

test("lead-scoring guidance distinguishes recorded activity from buying intent", () => {
  const scoring = html("blog", "b2b-lead-scoring-models");
  assert.match(scoring, /recorded engagement describes observed activity, not necessarily current interest or intent/);
  assert.match(scoring, /href="https:\/\/www\.apple\.com\/legal\/privacy\/data\/en\/mail-privacy-protection\/"/);
  assert.match(scoring, /Do not assume a particular response time guarantees a conversion/);
  assert.match(scoring, /a score cannot prove that a conversation will never lead to a sale/);
  assert.doesNotMatch(scoring, /contacted within minutes converts far better/);
  assert.doesNotMatch(scoring, /conversations that will never convert/);
});

test("CRM benefits guidance does not promise complete records or discard essential history", () => {
  const crm = html("blog", "crm-benefits");
  assert.match(crm, /not automatically a complete or accurate source of truth/);
  assert.match(crm, /which historical records, permissions, and suppression information must be retained or migrated/);
  assert.doesNotMatch(crm, /import only active customers and open opportunities/);
});

test("CRM introduction recognizes overlapping capabilities and qualified adoption advice", () => {
  const crm = html("blog", "what-is-crm");
  assert.match(crm, /CRM can support customer relationships and opportunities across sales, marketing, and service/);
  assert.match(crm, /Their capabilities overlap/);
  assert.match(crm, /ask whether the process is useful, clear, and practical/);
  assert.doesNotMatch(crm, /If logging a call takes two minutes and happens right after the call, it gets done/);
  assert.doesNotMatch(crm, /Adoption follows usefulness, not mandates/);
});

test("CRM implementation guidance labels its example and avoids unverified adoption claims", () => {
  const implementation = html("blog", "crm-implementation-checklist");
  assert.match(implementation, /Imagine a team inherits a spreadsheet with 140 columns/);
  assert.match(implementation, /Usage alone does not establish a financial return/);
  assert.doesNotMatch(implementation, /Most CRM rollouts stall/);
  assert.doesNotMatch(implementation, /data quality decays within weeks/);
});

test("marketing research articles link to the sources for current claims", () => {
  const statistics = html("blog", "content-marketing-statistics");
  assert.match(statistics, /href="https:\/\/blog\.hubspot\.com\/marketing\/optimizing-performance-metrics"/);
  assert.match(statistics, /measuring marketing ROI as a challenge for 33% of marketers/);

  const cookieless = html("blog", "cookieless-marketing-strategies");
  assert.match(cookieless, /href="https:\/\/privacysandbox\.google\.com\/overview\/status"/);
  assert.match(cookieless, /Attribution Reporting and Protected Audience APIs as deprecated and removed/);
  assert.doesNotMatch(cookieless, /Privacy Sandbox technologies would be retired/);
});

test("email deliverability guidance qualifies bulk-sender status and open tracking", () => {
  const deliverability = html("blog", "email-deliverability-checklist");
  assert.match(deliverability, /close to 5,000 or more messages to personal Gmail accounts within 24 hours/);
  assert.match(deliverability, /status does not expire once assigned/);
  assert.match(deliverability, /Do not rely on opens alone/);
  assert.match(deliverability, /href="https:\/\/support\.apple\.com\/en-euro\/guide\/mail\/mlhlp1205\/mac"/);
  assert.doesNotMatch(deliverability, /If opens are fine but clicks are low, the issue is likely/);
});

test("ActiveCampaign refund terms are qualified and linked across buying pages", () => {
  for (const [section, slug] of [
    ["reviews", "activecampaign"],
    ["comparisons", "activecampaign-vs-hubspot"],
    ["best-tools", "email-marketing"],
  ]) {
    const page = html(section, slug);
    assert.match(page, /href="https:\/\/www\.activecampaign\.com\/legal\/money-back-guarantee-terms-and-conditions"/);
    assert.match(page, /within 30 days of purchase/);
    assert.doesNotMatch(page, /full refund if you are not satisfied after 30 days/);
  }
});
