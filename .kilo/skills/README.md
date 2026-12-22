# Kilo Code Skills for martech.blog

Skills live one per folder under `.kilo/skills/`, each containing a `SKILL.md` per the Kilo Code Agent Skills spec. Shared reference files live in `.kilo/skills/references/`.

## Active skills

| Skill | Purpose |
|-------|---------|
| `content-writer` | Drafts new blog posts/pages as Astro content collection entries with correct frontmatter, in the site's conversational voice |
| `seo-optimization` | Technical + on-page SEO: meta tags, header hierarchy, URL slugs, alt text, canonical tags, sitemap/rss, internal linking, duplicate content |
| `ai-seo-optimization` | AI answer-engine optimization (AEO/GEO): JSON-LD structured data, answer-first structure, entity clarity, FAQ sections |
| `content-humanizer` | Rewrites stiff/AI copy into the site's conversational charliepage.com voice without changing facts |
| `no-ai-slop-editor` | Final pass removing AI writing patterns (banned phrases, em dashes, stock openers, hedging, fake specificity) |
| `martech-marketer` | Content/growth strategy: pillar/cluster architecture, funnel stage, CTAs, distribution planning, content calendars |
| `eeat-compliance` | E-E-A-T checks: author bylines, sourcing, freshness, trustworthiness signals |
| `yoast-readability-structure` | Yoast-style mechanical readability: sentence/paragraph length, passive voice, transitions, subheading distribution |
| `self-improving-content-qa` | Running lessons log (`.kilo/skills/self-improving-content-qa/LESSONS.md`) — check before each task, update after mistakes |

## Deprecated skills (consolidated)

| Old skill | Use instead |
|-----------|-------------|
| `ai-seo-specialist` | `ai-seo-optimization` |
| `seo-specialist` | `seo-optimization` |
| `humanize-content` | `content-humanizer` |
| `no-ai-slop-writing` | `no-ai-slop-editor` |

## Shared references

- `references/content-standards.md` — baseline content standards (length, sourcing, tone, linking, E-E-A-T)
- `references/voice-and-style.md` — charliepage.com house voice and sentence rhythm rules
- `references/no-ai-slop-checklist.md` — banned phrases and structural slop patterns

## Install

Project-level: skills are already at `<repo-root>/.kilo/skills/`. Project-level skills override global ones of the same name.

After adding or changing skills, run `/reload` in Kilo Code (or start a new session) to pick them up.
