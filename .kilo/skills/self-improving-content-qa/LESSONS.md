# martech.blog Content Lessons Log

## 2026-12-08 — Byline/dateModified inflated on formatting-only commit
Mistake: bumped "Updated <date>" byline and JSON-LD dateModified after a formatting-only commit (em-dash sweep, batch "Quick Answer" additions, punctuation fixes) with no real content change.
Correction (user, 2026-12-08): only update byline/dateModified when a commit makes a substantial content change.
Rule going forward: before touching dateModified, ask "did the actual claims/information on this page change?" If no, leave the date untouched.

## 2026-12-07 — Reported a fix as live before verifying
Mistake: told the user a year-reference fix and a 27-page em-dash sweep were deployed without checking the live site first.
Correction: CDN/deploy lag meant the fix was not actually visible yet; a same-day check showed several pages still had the broken strings/em dashes. A recheck about 16 hours later confirmed the fixes were in fact live.
Rule going forward: always fetch the live URL after any deploy-dependent fix before declaring it done. If still stale, say "committed, not yet confirmed live" rather than "done" — and don't conclude the original report was false just because an immediate recheck looks stale; allow for propagation lag and recheck later before assigning blame.

## Notes
- martech.blog runs on Astro with content organized as content-collection entries (repo: https://github.com/lovehand/martech-blog.git).
- Standard page length target: 2,500-3,500 words (1,200-2,000 for narrow calculator-type pages). Multi-tool "best tools" buying guides may run 4,000-5,500+ words if the extra length comes from covering more tools, not padding.
- House voice reference: charliepage.com. No em dashes, no horizontal-rule style breaks anywhere in generated content.
