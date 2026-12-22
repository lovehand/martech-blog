# martech.blog Content Standards

Shared baseline referenced by `content-writer`, `seo-specialist`, `martech-marketer`, and other content skills. Every piece of content on martech.blog must meet these standards unless the user explicitly overrides them.

## 1. Length and structure targets

- **Standard page**: ~2,500–3,500 body words (excluding frontmatter, Sources, Editorial handoff)
- **Buying-guide / comparison page**: 4,000–6,500 body words when covering multiple tools or a full lifecycle; extra length must come from real coverage, never padding
- **Calculator / narrow tool page**: 1,200–2,000 body words
- **Meta description**: under 155 characters, includes primary keyword, written as a reason to click
- **Title tag**: 50–60 characters, primary keyword near the front
- **H1**: exactly one per page, matches search intent, not identical to the title tag
- **Heading hierarchy**: H1 → H2 → H3 in strict order; never skip a level
- **Subheading distribution**: no more than ~300 words of body text between H2/H3 subheadings
- **Question-form H2s**: at least ~half of H2s should be phrased as questions matching how users ask

## 2. Sourcing and factual integrity

- Never invent statistics, prices, features, sources, or author credentials
- Every factual/statistical claim needs a named source and a year; link out to primary/authoritative sources where accessible
- If a price, feature, or ranking cannot be verified against an accessible source, keep it out of reader-facing copy; put unresolved details in an Editorial handoff / sources section, not in body text
- Do not describe a source as "checked" unless it has actually been opened and read
- Hypothetical examples must be labeled as fictional (disclaimer: fictional company, not measured results)

## 3. Tone and voice

- Conversational, direct, like a knowledgeable person explaining to a peer over coffee
- Use "you" freely; avoid third-person distancing
- Short declarative sentences mixed with longer explanatory ones; vary sentence length
- Contractions are fine ("it's," "you'll," "don't")
- No em dashes (—); replace with period, comma, colon, or parentheses
- No horizontal rules (`---`, `***`) as section dividers
- Bold sparingly, only for genuinely key terms
- At least one honest caveat, limitation, or trade-off on substantive pages
- No AI slop patterns (see `no-ai-slop-checklist.md`)

## 4. Internal linking

- Link only to pages that exist; search the repo first, never guess a slug
- 3–8 contextual internal links per page where relevant
- Anchor on natural phrases, never "click here" or bare URLs
- Never link to unpublished drafts as if they were live routes; reference them only in overlap/exclusion sections if needed
- Add at least one link to a broader pillar page and one to a narrower cluster page where relevant
- Check for orphan pages: new pages need inbound links from 1–2 related existing pages

## 5. E-E-A-T signals

- Every page must show a real author byline
- `dateModified` / "Updated" must only change on substantive content edits, never formatting-only changes
- Author bio/profile should be linkable in schema where available
- Cross-link to relevant internal pillar/cluster content to show topical depth

## 6. What "done" means for content

- Word count verified with the site's word-count script (excludes frontmatter, Sources, Editorial handoff)
- No placeholder text (`{{WORD_COUNT}}`, `TODO`, etc.)
- No em dashes or horizontal rules
- All internal links resolve to existing live pages
- All external source links point to real, accessible URLs
- E-E-A-T audit performed (sourced claims, honest dateModified, at least one caveat)
- No-AI-slop pass performed (banned phrases removed, sentence rhythm varied)
