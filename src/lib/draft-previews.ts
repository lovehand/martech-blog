import { createSatteriMarkdownProcessor } from "@astrojs/markdown-satteri";
import { parseFrontmatter } from "astro/markdown";

import aiMarketingStatistics from "../../docs/content-drafts/blog/ai-marketing-statistics.md?raw";
import composableVsPackagedCdp from "../../docs/content-drafts/blog/composable-vs-packaged-cdp.md?raw";
import crmMarketing from "../../docs/content-drafts/blog/crm-marketing.md?raw";
import customerDataIntegration from "../../docs/content-drafts/blog/customer-data-integration.md?raw";
import customerLifecycleManagement from "../../docs/content-drafts/blog/customer-lifecycle-management.md?raw";
import emailMarketingStatistics from "../../docs/content-drafts/blog/email-marketing-statistics.md?raw";
import martechStatistics from "../../docs/content-drafts/blog/martech-statistics.md?raw";
import demandSidePlatform from "../../docs/content-drafts/blog/what-is-a-demand-side-platform.md?raw";
import emailDeliverability from "../../docs/content-drafts/blog/what-is-email-deliverability.md?raw";
import cdpSoftware from "../../docs/content-drafts/best-tools/cdp-software.md?raw";
import supplySidePlatform from "../../docs/content-drafts/blog/what-is-a-supply-side-platform.md?raw";
import tagManager from "../../docs/content-drafts/blog/what-is-a-tag-manager.md?raw";
import emailMarketing from "../../docs/content-drafts/blog/what-is-email-marketing.md?raw";

export type DraftSection = "blog" | "best-tools";

export interface DraftPreview {
  slug: string;
  section: DraftSection;
  canonical: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  draftUpdated: string;
  publicationReady: boolean;
  leadHtml: string;
  contentHtml: string;
  structuredData: Record<string, unknown>;
  holdReason?: string;
  reviewNotes: string[];
}

const sources: Record<DraftSection, Record<string, string>> = {
  blog: {
    "ai-marketing-statistics": aiMarketingStatistics,
    "composable-vs-packaged-cdp": composableVsPackagedCdp,
    "crm-marketing": crmMarketing,
    "customer-data-integration": customerDataIntegration,
    "customer-lifecycle-management": customerLifecycleManagement,
    "email-marketing-statistics": emailMarketingStatistics,
    "martech-statistics": martechStatistics,
    "what-is-a-demand-side-platform": demandSidePlatform,
    "what-is-email-deliverability": emailDeliverability,
    "what-is-a-supply-side-platform": supplySidePlatform,
    "what-is-a-tag-manager": tagManager,
    "what-is-email-marketing": emailMarketing
  },
  "best-tools": {
    "cdp-software": cdpSoftware
  }
};

const markdownRenderer = createSatteriMarkdownProcessor({ syntaxHighlight: false });
const pageCache = new Map<DraftSection, Promise<DraftPreview[]>>();
const legacyPublicationDate = "2026-12-23";
const publishedBlogSources = import.meta.glob<string>("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default"
});
const publishedBlogSlugs = new Set<string>();
for (const [path, source] of Object.entries(publishedBlogSources)) {
  const slug = path.match(/\/([^/]+)\.md$/)?.[1];
  if (!slug || slug in sources.blog) {
    throw new Error(`Invalid or duplicate published blog source: ${path}`);
  }
  sources.blog[slug] = source;
  publishedBlogSlugs.add(slug);
}
const publicationReadySlugs = new Set([
  "composable-vs-packaged-cdp",
  "customer-data-integration",
  "customer-lifecycle-management",
  "email-marketing-statistics",
  "martech-statistics",
  "what-is-a-demand-side-platform",
  "what-is-email-deliverability",
  "what-is-a-supply-side-platform",
  "what-is-a-tag-manager",
  "what-is-email-marketing",
  "cdp-software"
]);

function requiredString(data: Record<string, unknown>, key: string, slug: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Draft ${slug} is missing the ${key} field.`);
  }
  return value.trim();
}

function optionalString(data: Record<string, unknown>, key: string): string | undefined {
  const value = data[key];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().startsWith(value);
}

function removeSection(markdown: string, heading: string): { markdown: string; note?: string } {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === heading);
  if (start < 0) return { markdown };

  let end = start + 1;
  while (end < lines.length && !/^##\s+/.test(lines[end])) end += 1;

  return {
    markdown: [...lines.slice(0, start), ...lines.slice(end)].join("\n").trim(),
    note: lines.slice(start, end).join("\n").trim()
  };
}

function extractHoldReason(markdown: string): string | undefined {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.includes("**Editorial hold:**"));
  if (start < 0) return undefined;

  const heldLines: string[] = [];
  for (let index = start; index < lines.length && (index === start || lines[index].startsWith(">")); index += 1) {
    heldLines.push(lines[index].replace(/^>\s?/, ""));
  }
  return heldLines.join(" ").replace("**Editorial hold:**", "").replace(/\s+/g, " ").trim();
}

function isParagraphBlock(block: string): boolean {
  return !/^(#{1,6}\s|>|[-*+]\s|\d+[.)]\s|\||```|<)/.test(block);
}

function extractLead(markdown: string): { lead: string; markdown: string } {
  const blocks = markdown.split(/\r?\n\s*\r?\n/).map((block) => block.trim()).filter(Boolean);
  if (blocks.length === 0) return { lead: "", markdown };

  if (!isParagraphBlock(blocks[0])) return { lead: "", markdown };
  const lead = blocks.shift()!;
  return { lead, markdown: blocks.join("\n\n") };
}

function wrapTables(html: string): string {
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (table, offset: number, fullHtml: string) => {
    const precedingHtml = fullHtml.slice(Math.max(0, offset - 100), offset);
    if (/class=["']table-wrap["'][^>]*>\s*$/.test(precedingHtml)) return table;
    return `<div class="table-wrap">${table}</div>`;
  });
}

function formatFaqAccordions(html: string): string {
  return html.replace(
    /<h2\b[^>]*>\s*Frequently asked questions\s*<\/h2>([\s\S]*?)(?=<h2\b|$)/gi,
    (section) => {
      const heading = section.match(/^<h2\b[^>]*>[\s\S]*?<\/h2>/i)?.[0];
      if (!heading) return section;

      const body = section.slice(heading.length);
      const questions = /<h3\b/i.test(body)
        ? body.replace(
            /<h3\b[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3\b|$)/gi,
            (_match, question: string, answer: string) =>
              `<details><summary>${question.trim()}</summary>${answer.trim()}</details>`
          )
        : body.replace(
            /<p>\s*<strong>([\s\S]*?)<\/strong>\s*<\/p>([\s\S]*?)(?=<p>\s*<strong>[\s\S]*?<\/strong>\s*<\/p>|$)/gi,
            (_match, question: string, answer: string) =>
              `<details><summary>${question.trim()}</summary>${answer.trim()}</details>`
          );
      if (!questions.includes("<details>")) return section;

      return `<h2 id="faq">Frequently asked questions</h2><div class="faq">${questions}</div>`;
    }
  );
}

async function buildDraftPreview(section: DraftSection, slug: string, source: string, isEditorDraft = false): Promise<DraftPreview> {
  const { frontmatter, content } = parseFrontmatter(source);
  const metadata = frontmatter as Record<string, unknown>;
  const h1Match = content.match(isEditorDraft ? /^\s*#[ \t]+([^\r\n]+?)[ \t]*(?:\r?\n|$)/ : /^#\s+(.+?)\s*$/m);
  if ((!h1Match || h1Match.index === undefined) && !isEditorDraft) {
    throw new Error(`Draft ${slug} is missing its H1.`);
  }

  const h1 = requiredString(metadata, "h1", slug);
  if (h1Match && h1 !== h1Match[1].trim()) {
    throw new Error(`Draft ${slug} has an H1 that does not match its frontmatter.`);
  }
  const title = requiredString(metadata, "title", slug);
  const description = requiredString(metadata, "meta_description", slug);
  const primaryKeyword = requiredString(metadata, "primary_keyword", slug);
  const canonical = requiredString(metadata, "planned_url", slug);
  const isPublishedContent = !isEditorDraft && section === "blog" && publishedBlogSlugs.has(slug);
  const draftUpdated = requiredString(metadata, isPublishedContent || isEditorDraft ? "updatedDate" : "draft_updated", slug);
  const publishedDate = isPublishedContent || isEditorDraft ? requiredString(metadata, "pubDate", slug) : legacyPublicationDate;
  const expectedPath = `/${section}/${slug}/`;
  const canonicalUrl = new URL(canonical);
  if (canonicalUrl.origin !== "https://martech.blog" || canonicalUrl.pathname !== expectedPath) {
    throw new Error(`Draft ${slug} must use canonical URL https://martech.blog${expectedPath}.`);
  }
  if (!validDate(draftUpdated)) {
    throw new Error(`Draft ${slug} has an invalid update date.`);
  }
  if ((isPublishedContent || isEditorDraft) && (!validDate(publishedDate) || publishedDate > draftUpdated)) {
    throw new Error(`Published article ${slug} has an invalid publication date.`);
  }

  const notes: string[] = [];
  const preamble = h1Match ? content.slice(0, h1Match.index).trim() : "";
  if (preamble) notes.push(preamble);

  let markdown = h1Match ? content.slice(h1Match.index! + h1Match[0].length).trim() : content.trim();
  const citeSection = removeSection(markdown, "## Cite this page");
  markdown = citeSection.markdown;
  const editorialSection = removeSection(markdown, "## Editorial note");
  markdown = editorialSection.markdown;
  if (editorialSection.note) notes.push(editorialSection.note);

  markdown = markdown
    .replace(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/^By \[Kurma Prasad\]\([^)]+\)[^\r\n]*\r?\n(?:\r?\nDraft updated:[^\r\n]*)?\r?\n?/m, "")
    .replace(/^Draft updated:[^\r\n]*\r?\n?/gm, "")
    .trim();

  const { lead, markdown: articleMarkdown } = extractLead(markdown);
  const renderer = await markdownRenderer;
  const renderedArticle = await renderer.render(articleMarkdown, { frontmatter: metadata });
  const renderedLead = lead ? await renderer.render(lead, { frontmatter: metadata }) : undefined;
  const leadHtml = renderedLead?.code.replace(/^<p>/, "").replace(/<\/p>\s*$/, "") ?? "";
  const publicationHoldReason =
    optionalString(metadata, "publication_hold_reason") ??
    (optionalString(metadata, "editorial_status") === "hold" ? "This draft is on editorial hold." : undefined) ??
    extractHoldReason(preamble);
  const publicationReady = !isEditorDraft && (isPublishedContent || publicationReadySlugs.has(slug));
  if (publicationReady && publicationHoldReason) {
    throw new Error(`Draft ${slug} cannot be publication-ready while an editorial hold is present.`);
  }

  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    url: canonical,
    headline: h1,
    ...(!import.meta.env.DEV && publicationReady
      ? { datePublished: publishedDate, dateModified: draftUpdated }
      : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical }
  };

  return {
    slug,
    section,
    canonical,
    title,
    h1,
    description,
    primaryKeyword,
    draftUpdated,
    publicationReady,
    leadHtml,
    contentHtml: wrapTables(formatFaqAccordions(renderedArticle.code)),
    structuredData,
    holdReason: publicationHoldReason,
    reviewNotes: notes
  };
}

export function getDraftPreviews(section: DraftSection): Promise<DraftPreview[]> {
  const cached = pageCache.get(section);
  if (cached) return cached;

  const result = (async () => {
    const pages: DraftPreview[] = [];
    for (const [slug, source] of Object.entries(sources[section])) {
      pages.push(await buildDraftPreview(section, slug, source));
    }
    return pages;
  })();

  pageCache.set(section, result);
  return result;
}

export async function getEditorDraftPreviews(): Promise<DraftPreview[]> {
  if (!import.meta.env.DEV) return [];
  const editorDraftSources = import.meta.glob<string>("../content/editor-drafts/blog/*.md", {
    eager: true,
    query: "?raw",
    import: "default"
  });
  return Promise.all(Object.entries(editorDraftSources).map(([path, source]) => {
    const slug = path.match(/\/([^/]+)\.md$/)?.[1];
    if (!slug) throw new Error(`Invalid editor draft source: ${path}`);
    return buildDraftPreview("blog", slug, source, true);
  }));
}
