---
name: yoast-readability-structure
description: Use to structure and format martech.blog content so it would score "green" on Yoast SEO's readability analysis — sentence length, paragraph length, passive voice, transition words, subheading distribution, and consecutive-sentence-start variation. Trigger on requests like "make this pass Yoast readability", "check readability", "fix the readability score", or as a structural pass on any long-form content.
license: Proprietary
metadata:
  author: shri-kurma
  version: 1.0.0
  site: martech.blog
  reference: Yoast SEO readability analysis
---

# Yoast Readability Structure — martech.blog

Yoast SEO's readability analysis checks a fixed set of measurable rules. Structure every page to pass all of them. This is a structural/mechanical pass, separate from (but compatible with) the voice work in `humanize-content`.

## 1. Sentence length

- **Target**: no more than 25% of sentences on the page should exceed 20 words.
- Flag any sentence over 20 words and consider splitting it into two, unless splitting would wreck the voice/rhythm — a few long sentences are fine, just keep them under a quarter of the total.
- Count sentences per paragraph when auditing; don't eyeball it on long pages, actually count on sampled paragraphs.

## 2. Paragraph length

- **Target**: no paragraph longer than 150 words; aim for most paragraphs in the 40-100 word range.
- Break up any wall-of-text paragraph at a natural idea boundary, not just at a word-count cutoff.
- Short paragraphs (even 1-2 sentences) are good and expected, especially for emphasis or transitions.

## 3. Passive voice

- **Target**: passive voice in no more than 10% of sentences.
- Default to active voice: "The team launched the campaign," not "The campaign was launched by the team."
- Passive voice is acceptable occasionally when the actor is genuinely unknown/irrelevant ("the feature was deprecated in 2024") but should not be the default construction.

## 4. Transition words

- **Target**: at least 30% of sentences contain a transition word or phrase (e.g. "because," "however," "for example," "as a result," "in addition," "specifically," "on the other hand," "which means").
- Use transitions that genuinely connect ideas (cause/effect, contrast, addition, example) rather than inserting them mechanically — a transition word with no real logical connection is itself a slop pattern.

## 5. Subheading distribution

- **Target**: no more than 300 words of body text between subheadings (H2/H3).
- On a 2,500-3,500 word page this means roughly 8-12+ subheadings minimum. Buying-guide pages running 4,000-5,500+ words need proportionally more.
- Each subheading should reflect the content that follows it specifically (ties into the answer-first structure in `ai-seo-optimization`), not a vague label.

## 6. Consecutive sentences starting with the same word

- **Target**: no more than 2 consecutive sentences should start with the same word.
- Watch especially for repeated starts with "The," "This," "It," "Marketers," or the subject/tool name being discussed. Vary the opener (restructure the sentence, use a pronoun, lead with a dependent clause, etc.).

## 7. Sentence beginnings variety

- Mix sentence openers across a paragraph: subject-first, dependent-clause-first ("Because X, Y..."), prepositional-phrase-first ("In most cases,..."), and occasional short fragments.

## 8. Flesch reading ease / keyword density guardrails

- Favor shorter, common words over complex/jargon alternatives where a simpler word carries the same meaning ("use" over "utilize," "help" over "facilitate"), while still using necessary industry terms accurately.
- Keyword density should look natural when scanned, not stuffed. If the primary keyword appears in more than roughly 2-3% of sentences, that's likely over-optimized, rewrite some occurrences to synonyms or pronouns.

## 9. Audit procedure before marking content "readability-passed"

1. Sample at least 4-5 paragraphs spread across the page (intro, middle, conclusion) and manually count: sentence lengths, passive constructions, transition-word presence.
2. Scan for any paragraph over ~150 words and split it.
3. Scan heading spacing — count words between each pair of subheadings, flag any gap over 300 words.
4. Scan for 3+ consecutive same-starting-word sentences.
5. Only report the readability pass as done after this audit, with a short note on what was fixed (don't just claim "readability optimized" without having actually counted anything).
