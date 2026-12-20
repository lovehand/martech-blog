const site = "https://martech.blog";
export const organizationId = `${site}/#organization`;
export const personId = `${site}/author/kurma-prasad/#person`;

type Node = Record<string, unknown>;

export function articleNode(data?: Node): Node | undefined {
  const graph = data?.["@graph"];
  const nodes = Array.isArray(graph) ? graph : data ? [data] : [];
  return nodes.find((node): node is Node =>
    typeof node === "object" && node !== null &&
    (node["@type"] === "Article" || node["@type"] === "BlogPosting")
  );
}

export function editorialGraph(path: string, title: string, data?: Node): Node {
  const organization: Node = {
    "@type": "Organization",
    "@id": organizationId,
    name: "MarTech Blog",
    url: `${site}/`,
    logo: `${site}/favicon.svg`,
    founder: { "@id": personId },
    publishingPrinciples: `${site}/about/`,
    sameAs: [
      "https://www.facebook.com/martech.blog",
      "https://twitter.com/martechblog",
      "https://www.linkedin.com/company/martech-blog"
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
    name: "Kurma Prasad",
    url: `${site}/author/kurma-prasad/`,
    jobTitle: "Performance Marketing Specialist",
    description: "Founder of MarTech Blog and Performance Marketing Specialist with over 10 years of experience in B2B marketing technology, SEO, paid acquisition, and CRM workflows.",
    worksFor: { "@type": "Organization", name: "Stirista", url: "https://www.stirista.com/" },
    affiliation: { "@id": organizationId },
    sameAs: ["https://www.linkedin.com/in/kurma-prasad/"],
    knowsAbout: ["Marketing Technology", "B2B SaaS", "Customer Relationship Management (CRM)", "Email Marketing Software", "Marketing Automation", "Performance Marketing", "Search Engine Optimization (SEO)", "B2B Data and Identity Resolution", "Lead Generation"]
  };
  const graph = data?.["@graph"];
  const nodes: Node[] = (Array.isArray(graph) ? graph : data ? [data] : [])
    .filter((node): node is Node => typeof node === "object" && node !== null)
    .map((node) => {
      const { "@context": _context, ...rest } = node;
      return rest;
    });

  const sectionMatch = path.match(/^\/(blog|reviews|comparisons|best-tools)\/(?:([^/]+)\/?)?$/);
  const section = sectionMatch?.[1];
  const isArticle = Boolean(sectionMatch?.[2]);
  const sectionLabels: Record<string, string> = {
    blog: "Guides", reviews: "Reviews", comparisons: "Comparisons", "best-tools": "Best tools"
  };

  if (section && isArticle) {
    const article = articleNode({ "@graph": nodes });
    if (article) {
      article.author = { "@id": personId };
      article.publisher = { "@id": organizationId };
      const mentioned = Array.isArray(article.mentions) ? article.mentions[0] : undefined;
      const reviewed = article.about ?? mentioned;
      if (section === "reviews" && reviewed && typeof reviewed === "object" &&
          !nodes.some((node) => node["@type"] === "Review")) {
        const { review, aggregateRating: _aggregateRating, ...itemReviewed } = reviewed as Node;
        const existingReview = review && typeof review === "object" ? review as Node : {};
        article.about = itemReviewed;
        nodes.push({ ...existingReview, "@type": "Review", author: { "@id": personId }, itemReviewed });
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
    collection.publisher = { "@id": organizationId };
    collection.editor = { "@id": personId };
  } else if (path === "/author/kurma-prasad/") {
    nodes.push({ "@type": "ProfilePage", "@id": `${site}${path}#profile`, url: `${site}${path}`, mainEntity: { "@id": personId } });
  } else if (path === "/about/") {
    nodes.push({ "@type": "AboutPage", "@id": `${site}${path}#about`, url: `${site}${path}`, about: [{ "@id": organizationId }, { "@id": personId }] });
  }

  if (section && !nodes.some((node) => node["@type"] === "BreadcrumbList" || (node.breadcrumb && typeof node.breadcrumb === "object"))) {
    const items = [{ "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
      { "@type": "ListItem", position: 2, name: sectionLabels[section], item: `${site}/${section}/` }];
    if (isArticle) items.push({ "@type": "ListItem", position: 3, name: String(articleNode({ "@graph": nodes })?.headline ?? title), item: `${site}${path}` });
    nodes.push({ "@type": "BreadcrumbList", itemListElement: items });
  }
  return { "@context": "https://schema.org", "@graph": [organization, person, ...nodes] };
}
