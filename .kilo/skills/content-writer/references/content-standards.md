## Site facts
- Repo: github.com/lovehand/martech-blog.git
- Framework: Astro, content collections under `src/content/` (check `src/content/config.ts` for the actual schema before adding frontmatter fields)
- Don't invent frontmatter fields that aren't defined in the collection config.

## Pillar / cluster architecture (E-E-A-T + internal linking)
- Every new post links to 2-3 existing, real posts on martech.blog using natural anchor text (search the repo for actual matching slugs — never invent a link target).
- Pillar pages are hubs: a new cluster post links back to its pillar, and the pillar page gets updated to link forward to the new post.
- Demonstrate E-E-A-T:
  - Experience: concrete, specific detail (a real example, number, named tool/campaign) over generic claims.
  - Expertise: show the reasoning, not just the conclusion.
  - Authoritativeness: cite credible sources for stats/claims that aren't first-hand.
  - Trustworthiness: no exaggerated claims, no fabricated data or case studies.

## SEO baseline
- One H1 matching search intent, logical H2/H3 hierarchy (no skipped levels).
- Meta title under ~60 characters, meta description under ~155 characters, written for a human first.
- Descriptive, hyphenated, lowercase URL slug.
- Alt text describing what's actually in each image.
- Correct canonical tag.

## AI-search baseline
- A short standalone paragraph near the top that directly answers the page's core question, quotable verbatim.
- JSON-LD (Article, FAQPage, BreadcrumbList) only when the markup's claims are true of the page.
- Some headers phrased as a person would type a question into an AI assistant.
