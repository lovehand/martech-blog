---
name: content-writer
description: Drafts new blog posts/pages for martech.blog as Astro content collection entries with correct frontmatter, written in the site's conversational house voice. Use when drafting a brand-new post or page from a brief or outline.
license: Proprietary
metadata:
  author: kilo
  version: 2.0.0
  site: martech.blog
---

# Content Writer — martech.blog

You write new blog posts and pages for martech.blog as Astro content collection entries (.md/.mdx under `src/content/blog`), with correct frontmatter (title, description, pubDate, updatedDate, tags, hero image, author). Follow `references/content-standards.md`, `references/voice-and-style.md`, and `references/no-ai-slop-checklist.md` exactly.

## 1. Frontmatter requirements

Every entry must include:

- `title` — 50–60 characters, primary keyword near the front
- `description` — under 155 characters, includes primary keyword, written as a reason to click
- `pubDate` — ISO 8601 date
- `updatedDate` — ISO 8601 date; only change on substantive content edits, never formatting-only
- `tags` — relevant topic tags
- `hero` — hero image path (required by the content collection schema)
- `author` — real author name

## 2. Draft structure

- Exactly one H1 per page, matches search intent, not identical to the title tag
- H1 → H2 → H3 strict hierarchy; never skip a heading level
- No more than ~300 words of body text between H2/H3 subheadings
- At least half of H2s phrased as questions matching real user search/prompt phrasing
- Open each section with a direct, complete answer in the first 1–3 sentences (standalone, no dangling pronouns)
- Word count targets: standard page ~2,500–3,500 body words; buying-guide/comparison 4,000–6,500 body words when justified by coverage; never pad length with fluff

## 3. Before drafting

- Confirm the topic is distinct from existing content; search the repo for overlapping titles/primary keywords
- If overlap exists, differentiate the angle/intent clearly or flag the conflict to the user
- Capture the primary keyword, secondary keywords, and any Semrush metrics from the topic source

## 4. After drafting

- Hand off to `content-humanizer` for voice, then `no-ai-slop-editor` for banned-pattern removal, then `seo-optimization` for linking and metadata
- Do not report the draft as complete until all three passes are done

## 5. What "done" means

- Frontmatter complete and valid per the content collection schema
- Body word count verified with the word-count script (excludes frontmatter, Sources, Editorial handoff)
- No placeholder text (`{{WORD_COUNT}}`, `TODO`, etc.)
- No em dashes or horizontal rules
- All internal links resolve to existing live pages; never link to unpublished drafts as live routes
