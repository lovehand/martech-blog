import { author, authorDescription } from "../data/author.ts";

const site = "https://martech.blog";
export const organizationId = `${site}/#organization`;
export const personId = `${site}/author/kurma-prasad/#person`;

type Node = Record<string, unknown>;

function normalizeSchemaDates(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeSchemaDates);
  if (value === null || typeof value !== "object" || Object.getPrototypeOf(value) !== Object.prototype) return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => {
    if ((key === "datePublished" || key === "dateModified") && typeof item === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item)) {
      // Midnight UTC is a placeholder for source dates without a recorded time.
      return [key, `${item}T00:00:00Z`];
    }
    return [key, normalizeSchemaDates(item)];
  }));
}

export function articleNode(data?: Node): Node | undefined {
  const graph = data?.["@graph"];
  const nodes = Array.isArray(graph) ? graph : data ? [data] : [];
  return nodes.find((node): node is Node =>
    typeof node === "object" && node !== null &&
    (node["@type"] === "Article" || node["@type"] === "BlogPosting")
  );
}

export function editorialGraph(path: string, title: string, data: Node | undefined, image: string, description?: string): Node {
  const organization: Node = {
    "@type": "Organization",
    "@id": organizationId,
    name: "MarTech Blog",
    url: `${site}/`,
    logo: `${site}/favicon.svg`,
    founder: { "@id": personId },
    publishingPrinciples: `${site}/about/`,
    sameAs: [
      "https://www.linkedin.com/company/martech-blog/",
      "https://www.facebook.com/people/Martechblog/61593297787128/"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Editorial",
      url: `${site}/contact/`
    }
  };
  const person: Node = {
    "@type": "Person",
    "@id": personId,
    name: author.name,
    url: `${site}${author.path}`,
    jobTitle: author.jobTitle,
    description: authorDescription,
    worksFor: { "@type": "Organization", name: author.employer.name, url: author.employer.url },
    affiliation: { "@id": organizationId },
    sameAs: [author.linkedin],
    knowsAbout: ["B2B performance marketing", "Paid acquisition", "Account-based marketing (ABM)", "Audience targeting", "CRM implementation", "Lead routing", "Marketing automation", "Email marketing", "Technical SEO", "Analytics"]
  };
  const graph = data?.["@graph"];
  const nodes: Node[] = (Array.isArray(graph) ? graph : data ? [data] : [])
    .filter((node): node is Node => typeof node === "object" && node !== null)
    .map((node) => {
      const { "@context": _context, ...rest } = node;
      return rest;
    });

  for (const node of nodes) {
    if ((node["@type"] === "Article" || node["@type"] === "BlogPosting") && !node.image) {
      node.image = image;
    }
  }

  const sectionMatch = path.match(/^\/(blog|reviews|comparisons|best-tools)\/(?:([^/]+)\/?)?$/);
  const section = sectionMatch?.[1];
  const isArticle = Boolean(sectionMatch?.[2]);
  const toolMatch = path.match(/^\/tools\/(?:([^/]+)\/?)?$/);
  const sectionLabels: Record<string, string> = {
    blog: "Guides", reviews: "Reviews", comparisons: "Comparisons", "best-tools": "Best tools"
  };

  if (section && isArticle) {
    const article = articleNode({ "@graph": nodes });
    if (article) {
      article.headline = title;
      if (description) article.description = description;
      article.author = { "@id": personId };
      article.publisher = { "@id": organizationId };
      const mentioned = Array.isArray(article.mentions) ? article.mentions[0] : undefined;
      const reviewed = article.about ?? mentioned;
      if (section === "reviews" && reviewed && typeof reviewed === "object" &&
          !nodes.some((node) => node["@type"] === "Review")) {
        const { review, aggregateRating: _aggregateRating, ...itemReviewed } = reviewed as Node;
        if (review && typeof review === "object") {
          article.about = itemReviewed;
          nodes.push({ ...review as Node, "@type": "Review", author: { "@id": personId }, itemReviewed });
        }
      }
    }
    for (const node of nodes) {
      if (node["@type"] === "Review") node.author = { "@id": personId };
    }
  } else if (section) {
    let collection = nodes.find((node) => node["@type"] === "CollectionPage");
    if (!collection) {
      collection = { "@type": "CollectionPage", name: title, url: `${site}/${section}/` };
      nodes.push(collection);
    }
    collection.name = title;
    collection.publisher = { "@id": organizationId };
    collection.editor = { "@id": personId };
  } else if (path === "/author/kurma-prasad/") {
    let profile = nodes.find((node) => node["@type"] === "ProfilePage");
    if (!profile) {
      profile = { "@type": "ProfilePage", "@id": `${site}${path}#profile`, url: `${site}${path}` };
      nodes.push(profile);
    }
    profile.mainEntity = { "@id": personId };
  } else if (path === "/about/") {
    nodes.push({ "@type": "AboutPage", "@id": `${site}${path}#about`, url: `${site}${path}`, author: { "@id": personId }, publisher: { "@id": organizationId }, about: [{ "@id": organizationId }, { "@id": personId }] });
  } else if (toolMatch?.[1]) {
    let application = nodes.find((node) => node["@type"] === "SoftwareApplication" || node["@type"] === "WebApplication");
    if (!application) {
      const page = nodes.find((node) => node["@type"] === "WebPage");
      application = {
        "@type": "WebApplication",
        name: page?.name ?? title,
        url: `${site}${path}`,
        description: page?.description
      };
      nodes.push(application);
    }
    application["@type"] = "WebApplication";
    application.author = { "@id": personId };
    application.publisher = { "@id": organizationId };
  } else if (toolMatch) {
    let collection = nodes.find((node) => node["@type"] === "CollectionPage");
    if (!collection) {
      collection = { "@type": "CollectionPage", name: title, url: `${site}/tools/` };
      nodes.push(collection);
    }
    collection.name = title;
    collection.author = { "@id": personId };
    collection.publisher = { "@id": organizationId };
  }

  if (section && !nodes.some((node) => node["@type"] === "BreadcrumbList" || (node.breadcrumb && typeof node.breadcrumb === "object"))) {
    const items = [{ "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
      { "@type": "ListItem", position: 2, name: sectionLabels[section], item: `${site}/${section}/` }];
    if (isArticle) items.push({ "@type": "ListItem", position: 3, name: String(articleNode({ "@graph": nodes })?.headline ?? title), item: `${site}${path}` });
    nodes.push({ "@type": "BreadcrumbList", itemListElement: items });
  }
  return { "@context": "https://schema.org", "@graph": [organization, person, ...nodes].map(normalizeSchemaDates) };
}
