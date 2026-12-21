# Copilot instructions for MarTech Blog

These are durable design, editorial, and SEO constraints for changes to this site.

## Brand and design

- Keep the MarTech Blog identity and editorial character: practical, evidence-led, and readable.
- Use self-hosted Manrope for headings and interface, Source Serif 4 for editorial prose, and IBM Plex Mono for figures and tables. Keep prose at 1.09375rem, 1.78 line-height, and a 64–68ch measure.
- Preserve the shared paper, navy, cobalt, and orange tokens in `src/styles/global.css`. Use `#c94a0c` (hover `#ad3e08`) for orange buttons with white text.
- Use the shared tokens in `src/styles/global.css`. Do not introduce one-off colors or parallel design systems.
- Keep labels and controls in sentence case; reserve tracking and uppercase only for true codes or acronyms.
- Keep article text at a comfortable reading measure, with clear heading hierarchy, adequate line height, and responsive margins.
- Prefer semantic HTML, native controls, visible keyboard focus, descriptive accessible names, and reduced-motion support. Keep mobile tables horizontally scrollable and preserve a visible scroll cue when content overflows.
- The homepage should stay decision-focused: one primary hero action, eight primary category links, additional category links, a quote-based CRM estimator, one featured guide, a six-item guide grid, and a side-by-side comparison spotlight. Long supporting explanations belong in native `<details>` blocks with a useful one-sentence introduction visible before each collapsed block.
- Keep the original `/assets/images/logo.svg` in the header and footer; reuse shared components for other UI patterns.

## Editorial and evidence

- Do not invent prices, test results, product capabilities, testimonials, author credentials, or sources. Identify estimates as user-entered scenarios and claims as such.
- Cite primary sources for product facts where available, and distinguish verified research from hands-on testing or reader-run exercises.
- Keep editorial independence: vendors do not pay for placement, review drafts, or approve verdicts.
- Keep the recurring affiliate disclosure in the site footer; do not repeat it across page content.

## SEO and content structure

- Give every page a distinct, accurate title and meta description, one descriptive H1, a canonical URL where appropriate, and useful Open Graph metadata.
- Preserve accurate schema.org structured data and ensure it agrees with visible page content.
- Use descriptive internal-link text, logical heading order, meaningful image alt text, and crawlable server-rendered page content.
- Preserve existing internal links, SEO prose, routes, canonical tags, and structured data. Editorial images need descriptive alt text, explicit dimensions, and optimized SVG, WebP, or AVIF.
- When publishing an article, update the blog index, search index, RSS feed, and the single sitemap at `public/sitemap.xml`. Do not create a duplicate root sitemap. Set accurate page-specific update dates.
- Keep the sitemap and RSS synchronized with published content. Do not add a page to discovery files before it is ready to publish.
- Avoid keyword stuffing, doorway copy, unsupported superlatives, and duplicate pages targeting the same intent.

## Implementation and verification

- Follow existing Astro conventions and reuse existing components and data sources.
- Keep client-side features lightweight and dependency-free when native HTML and vanilla JavaScript are sufficient.
- Preserve user changes already present in the worktree; do not revert unrelated edits.
- Run `npm run build` after changes to layouts, components, styles, or page templates. Add focused tests only for new behavior that existing validation does not cover.
