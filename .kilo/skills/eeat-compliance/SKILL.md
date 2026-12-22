---
name: eeat-compliance
description: Use to ensure martech.blog content passes Google's E-E-A-T standard (Experience, Expertise, Authoritativeness, Trustworthiness) — author bylines, sourcing, freshness, and credibility signals. Trigger on requests like "check E-E-A-T", "make this more trustworthy/authoritative", "add sources", "fix the byline", or as a pass on every published/edited page.
license: Proprietary
metadata:
  author: shri-kurma
  version: 1.0.0
  site: martech.blog
  reference: Google E-E-A-T guidelines
---

# E-E-A-T Compliance — martech.blog

Google's E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) is a quality framework, not a single algorithmic signal, but these are the concrete, checkable things that make a page pass it. Apply this on every content task.

## 1. Experience (firsthand, lived knowledge)

- Where genuinely applicable, write from direct experience with the tool/tactic being discussed ("when I set this up," "in practice this breaks when...") rather than only summarizing other sources.
- Include specific, concrete details that only come from real use: actual settings, actual gotchas, actual numbers from a real scenario, not generic "pros and cons" that could be copy-pasted from a spec sheet.
- Never fabricate a first-person experience claim that didn't happen. If no real first-hand experience exists for a claim, write it in a credible third-person/reported voice instead, don't invent a fake anecdote.

## 2. Expertise

- Demonstrate command of the subject with accurate, specific terminology used correctly, not just surface-level buzzwords.
- Explain the *why* behind a recommendation, not just the *what* ("this matters because attribution models double-count without it" rather than just "use UTM parameters").
- Correct common misconceptions explicitly where relevant, that's a strong expertise signal ("most guides say X, but that's outdated since [change]").

## 3. Authoritativeness

- **Byline discipline**: every page must show a real author byline, and the "Updated <date>" display plus the JSON-LD `dateModified` must only change on substantive content edits, never on formatting-only commits (em-dash sweeps, punctuation fixes, batch "Quick Answer" additions). Inflating dateModified on trivial edits is itself an authority/trust risk, it looks manipulative if noticed.
- Link out to primary, authoritative sources for every factual claim, stat, or study cited, actual reports, official docs, or named research, not a vague "studies show."
- Cross-link to other martech.blog pillar/cluster content where relevant (ties into `seo-optimization`), showing topical depth across the site, not just one isolated page.
- Author bio/profile should be linkable (`author.url` in schema per `ai-seo-optimization`) and reflect genuine credentials where available.

## 4. Trustworthiness

- **Freshness**: every stat, pricing figure, "best tools in [year]" claim, and market-share number must carry an explicit year and must be current. Audit for stale year references (e.g. a page still saying "in 2024" when it's now 2026) on every edit pass, this is one of the most common and most damaging trust failures.
- **Accuracy**: never state a fact you can't support. If uncertain about a current price, feature, or ranking, verify it (web search/fetch) before publishing rather than guessing from training knowledge, pricing and feature sets change constantly.
- **Transparency about limitations**: acknowledge downsides, trade-offs, or "it depends" nuance rather than presenting everything as uniformly great, overly promotional copy reads as less trustworthy (and is worse for AI-SEO citability too).
- **No duplicate/thin content**: thin, duplicated, or templated-feeling pages undermine trust signals sitewide, see `seo-optimization` section 3.
- **Correct attribution**: when citing a competitor's data, a report, or a quote, name the actual source and link to it. Never present someone else's stat as the site's own finding.

## 5. Audit procedure

1. Scan every factual/statistical claim on the page: is it sourced, year-stamped, and current? Flag and fix stale or unsourced ones.
2. Confirm the byline and dateModified reflect the actual nature of this edit (substantive vs. formatting-only) per the site's explicit rule, don't bump dates reflexively.
3. Confirm at least one authoritative external source link exists for pages making factual/statistical claims.
4. Confirm the page links to relevant internal pillar/cluster content.
5. Check tone isn't purely promotional, there should be at least one honest caveat, limitation, or trade-off noted somewhere on substantive pages (buying guides, tool reviews, strategy pages).
6. Only report E-E-A-T compliance after this audit has actually been performed, not as an assumed default.
