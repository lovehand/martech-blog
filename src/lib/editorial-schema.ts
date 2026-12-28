import { author, authorDescription } from "../data/author.ts";
import { siteUrl } from "./site-url.ts";

const site = "https://martech.blog";
const websiteId = `${site}/#website`;
export const organizationId = `${site}/#organization`;
export const personId = `${site}/author/kurma-prasad/#person`;
const logoId = `${site}/#logo`;

type Node = Record<string, unknown>;

function isNode(value: unknown): value is Node {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function schemaNodes(data: unknown): Node[] {
  if (Array.isArray(data)) return data.flatMap(schemaNodes);
  if (!isNode(data)) return [];
  const { "@context": _context, "@graph": graph, ...node } = data;
  return [...(node["@type"] || node["@id"] ? [node] : []), ...schemaNodes(graph)];
}

function clean(value: unknown, key = ""): unknown {
  if (value === null || value === undefined || value === "") return undefined;
  if (typeof value === "string" && (key === "image" || key === "logo") &&
      /^https?:\/\/(?:www\.)?martech\.blog\/?$/.test(value)) return undefined;
  if (Array.isArray(value)) {
    const items = value.map((item) => clean(item, key)).filter((item) => item !== undefined);
    return items.length ? items : undefined;
  }
  if (!isNode(value)) return value;
  if ((key === "image" || key === "logo") && typeof value.url === "string" &&
      /^https?:\/\/(?:www\.)?martech\.blog\/?$/.test(value.url)) return undefined;
  const entries = Object.entries(value)
    .filter(([name, item]) => !((key === "image" || key === "logo") && name === "@id" &&
      typeof item === "string" && /^https?:\/\/(?:www\.)?martech\.blog\/?$/.test(item)))
    .map(([name, item]) => [name, clean(item, name)] as const)
    .filter(([, item]) => item !== undefined);
  return entries.length ? Object.fromEntries(entries) : undefined;
}

function normalizeSchemaDates(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeSchemaDates);
  if (!isNode(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => {
    if ((key === "datePublished" || key === "dateModified") && typeof item === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item)) {
      return [key, `${item}T00:00:00Z`];
    }
    return [key, normalizeSchemaDates(item)];
  }));
}

export function articleNode(data?: Node): Node | undefined {
  return schemaNodes(data).find((node) =>
    node["@type"] === "Article" || node["@type"] === "BlogPosting" || node["@type"] === "TechArticle"
  );
}

export function editorialGraph(path: string, title: string, data: Node | undefined, image: string, description?: string): Node {
  const rawPath = new URL(siteUrl(path)).pathname;
  const pathname = /\.[^/]+$/.test(rawPath) ? rawPath : rawPath.replace(/\/?$/, "/");
  const canonicalUrl = siteUrl(pathname);
  const pageId = `${canonicalUrl}#webpage`;
  const nodes = schemaNodes(data).map((node) => structuredClone(node));
  const sectionMatch = pathname.match(/^\/(blog|reviews|comparisons|best-tools|tools)\/(?:([^/]+)\/)?$/);
  const section = sectionMatch?.[1];
  const slug = sectionMatch?.[2];
  const isArticle = Boolean(slug && section !== "tools");
  const labels: Record<string, string> = {
    blog: "Guides", reviews: "Reviews", comparisons: "Comparisons", "best-tools": "Best tools", tools: "Free tools"
  };
  const pageType = section && !slug ? "CollectionPage"
    : pathname === "/author/kurma-prasad/" ? "ProfilePage"
    : ["/about/", "/editorial-policy/", "/affiliate-disclosure/"].includes(pathname) ? "AboutPage"
    : pathname === "/contact/" ? "ContactPage" : "WebPage";
  const pageTypes = ["WebPage", "CollectionPage", "ProfilePage", "AboutPage", "ContactPage"];
  const pages = nodes.filter((node) => pageTypes.includes(String(node["@type"])));
  const sites = nodes.filter((node) => node["@type"] === "WebSite");
  const organizations = nodes.filter((node) => node["@id"] === organizationId ||
    (node["@type"] === "Organization" && node.name === "MarTech Blog"));
  const people = nodes.filter((node) => node["@id"] === personId ||
    (node["@type"] === "Person" && node.name === author.name));
  const existingPage = Object.assign({}, ...pages);
  const existingSite = Object.assign({}, ...sites);
  const aliases = new Map<string, string>();
  for (const [group, id] of [[pages, pageId], [sites, websiteId], [organizations, organizationId], [people, personId]] as const) {
    for (const node of group) {
      if (typeof node["@id"] === "string" && !/^https?:\/\/(?:www\.)?martech\.blog\/?$/.test(node["@id"])) {
        aliases.set(node["@id"], id);
      }
    }
  }
  function rewriteIds(value: unknown): void {
    if (Array.isArray(value)) { value.forEach(rewriteIds); return; }
    if (!isNode(value)) return;
    if (typeof value["@id"] === "string" && aliases.has(value["@id"])) value["@id"] = aliases.get(value["@id"]);
    Object.values(value).forEach(rewriteIds);
  }
  nodes.forEach(rewriteIds);
  const page: Node = {
    ...existingPage,
    "@type": pageType,
    "@id": pageId,
    url: canonicalUrl,
    name: title,
    description: pageType === "CollectionPage" ? existingPage.description ?? description : description ?? existingPage.description,
    isPartOf: { "@id": websiteId },
    inLanguage: "en-US",
    ...(section && !slug ? {
      editor: { "@id": personId },
      publisher: { "@id": organizationId },
      ...(section === "tools" ? { author: { "@id": personId } } : {})
    } : {}),
    ...(pathname === "/about/" ? {
      author: { "@id": personId },
      publisher: { "@id": organizationId },
      about: [{ "@id": organizationId }, { "@id": personId }]
    } : {}),
    ...(pathname === "/" ? {
      primaryImageOfPage: { "@type": "ImageObject", url: image },
      dateModified: existingPage?.dateModified ?? "2026-12-22",
      about: existingSite?.about
    } : {}),
    ...(pageType === "ProfilePage" ? { mainEntity: { "@id": personId } } : {})
  };
  const website: Node = {
    ...existingSite,
    "@type": "WebSite",
    "@id": websiteId,
    name: "MarTech Blog",
    url: `${site}/`,
    description: "Independent marketing technology reviews, software comparisons, buying guides, and free MarTech planning tools.",
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${site}/search/?q={search_term_string}` },
      "query-input": "required name=search_term_string"
    }
  };
  const organization: Node = {
    ...Object.assign({}, ...organizations),
    "@type": "Organization", "@id": organizationId, name: "MarTech Blog", url: `${site}/`,
    foundingDate: "2026-06",
    description: "Independent marketing technology publication offering software reviews, side-by-side comparisons, buying guides, and free planning calculators.",
    logo: { "@id": logoId }, image: { "@id": logoId },
    founder: { "@id": personId }, publishingPrinciples: `${site}/editorial-policy/`,
    correctionsPolicy: `${site}/editorial-policy/`,
    sameAs: ["https://www.linkedin.com/company/martech-blog/", "https://www.facebook.com/people/Martechblog/61593297787128/"],
    contactPoint: { "@type": "ContactPoint", contactType: "Editorial", url: `${site}/contact/` }
  };
  const person: Node = {
    ...Object.assign({}, ...people),
    "@type": "Person", "@id": personId, name: author.name, url: siteUrl(author.path),
    jobTitle: author.jobTitle, description: authorDescription,
    worksFor: { "@type": "Organization", name: author.employer.name, url: author.employer.url },
    affiliation: { "@id": organizationId }, sameAs: [author.linkedin],
    knowsAbout: ["B2B performance marketing", "Paid acquisition", "Account-based marketing (ABM)", "Audience targeting", "CRM implementation", "Lead routing", "Marketing automation", "Email marketing", "Technical SEO", "Analytics"]
  };
  const logo: Node = {
    "@type": "ImageObject", "@id": logoId, url: siteUrl("/assets/images/logo-raster.png"),
    width: 1280, height: 256, caption: "MarTech Blog"
  };

  const remaining = nodes.filter((node) => !pages.includes(node) && !sites.includes(node) &&
    !organizations.includes(node) && !people.includes(node));
  const article = remaining.find((node) =>
    node["@type"] === "Article" || node["@type"] === "BlogPosting" || node["@type"] === "TechArticle"
  );
  if (isArticle) {
    const current = article ?? { "@type": "Article" };
    if (!article) remaining.push(current);
    const headline = title.length <= 110 ? title : title.slice(0, 110).replace(/\s+\S*$/, "").trim() || title.slice(0, 110);
    Object.assign(current, {
      "@id": `${canonicalUrl}#article`, headline, description: description || current.description,
      image: clean(current.image, "image") ?? [image],
      author: { "@id": personId }, publisher: { "@id": organizationId },
      mainEntityOfPage: { "@id": pageId }, inLanguage: "en-US"
    });
    page.mainEntity = { "@id": current["@id"] };
    if (section === "blog" && slug?.startsWith("what-is-") && !current.about) {
      const term = title.match(/^what is (.+?)\?/i)?.[1];
      if (term) current.about = { "@type": "DefinedTerm", name: term };
    }
    if (section === "reviews") {
      const mentioned = Array.isArray(current.mentions) ? current.mentions.find(isNode) : undefined;
      const reviewed = isNode(current.about) && ["SoftwareApplication", "Thing"].includes(String(current.about["@type"])) &&
        typeof current.about.name === "string" ? current.about : mentioned;
      if (reviewed) {
        const { review, aggregateRating: _aggregateRating, ...software } = reviewed;
        const softwareId = `${canonicalUrl}#software`;
        const softwareNode: Node = { ...software, "@type": "SoftwareApplication", "@id": softwareId, applicationCategory: software.applicationCategory ?? "BusinessApplication", operatingSystem: software.operatingSystem ?? "Web" };
        remaining.push(softwareNode);
        current.about = { "@id": softwareId, name: software.name };
        if (isNode(review) && isNode(review.reviewRating) && review.reviewRating.ratingValue !== "" &&
            review.reviewRating.ratingValue != null && Number.isFinite(Number(review.reviewRating.ratingValue))) {
          remaining.push({ ...review, "@type": "Review", "@id": `${canonicalUrl}#review`, author: { "@id": personId }, itemReviewed: { "@id": softwareId, name: software.name } });
          softwareNode.review = { "@id": `${canonicalUrl}#review` };
        }
      }
    }
    if (section === "comparisons" && !remaining.some((node) => node["@type"] === "ItemList") && Array.isArray(current.mentions)) {
      const compared = current.mentions.filter((item): item is Node => isNode(item) && typeof item.name === "string");
      if (compared.length >= 2) remaining.push({
        "@type": "ItemList",
        itemListElement: compared.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item }))
      });
    }
  }
  if (section === "tools" && slug) {
    let app = remaining.find((node) => node["@type"] === "SoftwareApplication" || node["@type"] === "WebApplication");
    if (!app) { app = {}; remaining.push(app); }
    Object.assign(app, {
      "@type": "WebApplication", "@id": `${canonicalUrl}#webapp`, name: app.name ?? title,
      description: app.description ?? description, url: canonicalUrl,
      applicationCategory: app.applicationCategory ?? "BusinessApplication",
      operatingSystem: app.operatingSystem ?? "All",
      browserRequirements: "Requires JavaScript", isAccessibleForFree: true,
      offers: app.offers ?? { "@type": "Offer", price: "0", priceCurrency: "USD" },
      creator: { "@id": organizationId }, author: { "@id": personId }, publisher: { "@id": organizationId }
    });
    page.mainEntity = { "@id": app["@id"] };
  }
  if (pathname !== "/" && (section || ["/author/kurma-prasad/", "/about/", "/editorial-policy/", "/affiliate-disclosure/", "/contact/", "/privacy-policy/", "/terms-of-service/"].includes(pathname))) {
    let breadcrumb = remaining.find((node) => node["@type"] === "BreadcrumbList");
    if (!breadcrumb) {
      const items: Node[] = [{ "@type": "ListItem", position: 1, name: "Home", item: `${site}/` }];
      if (section && slug) items.push({ "@type": "ListItem", position: 2, name: labels[section], item: siteUrl(`/${section}/`) });
      items.push({ "@type": "ListItem", position: items.length + 1, name: title, item: canonicalUrl });
      breadcrumb = { "@type": "BreadcrumbList", itemListElement: items };
      remaining.push(breadcrumb);
    }
    breadcrumb["@id"] = `${canonicalUrl}#breadcrumb`;
    page.breadcrumb = { "@id": breadcrumb["@id"] };
  }
  for (const node of remaining) {
    if (node["@type"] === "ItemList" && !node["@id"]) node["@id"] = `${canonicalUrl}#itemlist`;
    if (node["@type"] === "FAQPage" && !node["@id"]) node["@id"] = `${canonicalUrl}#faq`;
  }

  const graph: Node[] = [];
  const byId = new Map<string, Node>();
  for (const node of [website, organization, person, logo, page, ...remaining]) {
    const id = typeof node["@id"] === "string" ? node["@id"] : undefined;
    const previous = id ? byId.get(id) : undefined;
    if (previous) Object.assign(previous, node);
    else {
      graph.push(node);
      if (id) byId.set(id, node);
    }
  }
  return { "@context": "https://schema.org", "@graph": graph.map((node) => clean(normalizeSchemaDates(node))) };
}
