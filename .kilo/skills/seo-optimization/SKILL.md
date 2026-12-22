---
name: seo-optimization
description: Technical and on-page SEO for martech.blog: meta tags, header hierarchy, URL slugs, alt text, canonical tags, sitemap/rss, internal linking, duplicate content checks. Use when auditing or improving a page/post for search ranking.
license: Proprietary
metadata:
  author: kilo
  version: 2.0.0
  site: martech.blog
---

# SEO Optimization — martech.blog

Technical + on-page SEO rules for every page on martech.blog (Astro-based content collections). Apply this skill on every content create/edit/publish task, not just when the user says "SEO."

## 1. On-page checklist (run on every page touched)

- **Title tag**: 50–60 characters, primary keyword near the front, no duplicate titles sitewide
- **Meta description**: 140–155 characters, includes primary keyword, written as a reason to click (not a restatement of the title)
- **URL slug**: short, lowercase, hyphenated, keyword-matching. Never change an existing published slug without a 301 redirect plan — flag this to the user first
- **H1**: exactly one per page, matches search intent, not identical to the title tag (vary at least a few words)
- **Heading hierarchy**: H1 → H2 → H3 in strict order. Never skip a level (no H2 straight to H4)
- **Primary keyword placement**: in the H1, in the first 100 words, in at least one H2, and in the meta description. Natural density only — no keyword stuffing
- **Image alt text**: every image gets descriptive alt text; no generic filenames surviving to production
- **Word count**: follow `references/content-standards.md` length targets

## 2. Internal linking (pillar-page model)

martech.blog content is built as a pillar/cluster model. For every page:

- Add 3–8 contextual internal links to related existing posts/pages, anchored on natural phrases (never "click here" or bare URLs)
- Link to at least one broader pillar page and at least one narrower cluster page where relevant
- Check for orphan pages: if a new page has no inbound links, add a link to it from 1–2 related existing pages
- Never link to a page you have not verified exists (check the Astro content collection / repo; don't guess a slug)
- Never link to unpublished drafts as if they were live routes; reference them only in overlap/exclusion sections if needed
- Internal links should outnumber external ones on most pages

## 3. Duplicate content checks

- Before publishing new content, search the existing repo/content collection for pages covering the same primary keyword or near-identical title
- If overlap exists, either differentiate the angle/intent clearly (and cross-link the two) or flag the conflict to the user rather than silently publishing a near-duplicate
- Check meta titles and descriptions sitewide are not repeated verbatim across pages
- Never copy boilerplate paragraphs across multiple pages word-for-word — each page's intro/conclusion must be uniquely written

## 4. Canonical tags & indexation

- Every page must emit a self-referencing canonical tag unless it is intentionally a paginated/filtered variant (canonicalize to the primary version)
- Check that no page is accidentally marked `noindex` unless intended (thank-you pages, internal drafts)
- Paginated or faceted URLs should not create crawlable duplicate-content traps

## 5. sitemap.xml and rss.xml hygiene

- After adding, removing, or changing the slug of any page, verify `sitemap.xml` reflects it (Astro sitemap integrations auto-generate on build — confirm the build ran)
- `rss.xml` should include new posts with correct `pubDate`/`lastBuildDate` and drop unpublished/removed pages
- Never manually hand-edit an auto-generated sitemap/RSS file — fix the generator/build step if stale, not the output file, unless the repo's sitemap is static
- After a deploy, verify live by fetching `/sitemap.xml` and `/rss.xml`; confirmed-live is the only acceptable completion signal

## 6. Page speed considerations

- Prefer modern image formats (WebP/AVIF) and reasonable dimensions, not full-resolution uploads
- Avoid render-blocking additions (large inline scripts/styles) when editing page templates
- Lazy-load below-the-fold images where the framework supports it
- Keep third-party embeds (widgets, trackers) to the minimum necessary

## 7. Before marking any SEO task "done"

1. Re-read the rendered page (not just source markdown/MDX) for title, meta, headings, and links
2. Confirm sitemap.xml/rss.xml reflect the change — fetch them live
3. Confirm no duplicate title/meta/content was introduced
4. Report what you verified, not just what you changed
