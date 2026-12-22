---
name: self-improving-content-qa
description: Use at the start and end of every martech.blog content task to check a running lessons log before working, and append new lessons after a mistake is caught or a user correction is given. Trigger on every task as a wrapper (check log first, update log last), and explicitly on requests like "don't make that mistake again", "remember this for next time", "update your lessons", or "what have you learned so far".
license: Proprietary
metadata:
  author: shri-kurma
  version: 1.0.0
  site: martech.blog
---

# Self-Improving Content QA — martech.blog

This skill makes Kilo Code learn from its own past mistakes on this project instead of repeating them. It works through one plain file that acts as a running memory: `.kilo/skills/self-improving-content-qa/LESSONS.md` (create it if it doesn't exist). Every other content skill (seo-optimization, ai-seo-optimization, no-ai-slop-writing, humanize-content, yoast-readability-structure, eeat-compliance) stays authoritative for *what good looks like*; this skill is the feedback loop that keeps catching project-specific mistakes those general rules don't cover.

## 1. LESSONS.md format

Keep one running Markdown file, newest entries at the top:

```
# martech.blog Content Lessons Log

## 2026-12-19 — Byline/dateModified inflated on formatting-only commit
Mistake: bumped "Updated" date and JSON-LD dateModified after an em-dash sweep with no real content change.
Correction (user, 2026-12-08): only update byline/dateModified on substantive content changes.
Rule going forward: before touching dateModified, ask "did the actual claims/information on this page change?" If no, leave the date untouched.

## 2026-12-07 — Reported a fix as live before verifying
Mistake: told the user the year-reference fix and em-dash sweep were deployed without checking the live site.
Correction: CDN/deploy lag meant the fix wasn't actually visible yet; a same-day check showed stale content still live.
Rule going forward: always fetch the live URL after any deploy-dependent fix before declaring it done. If still stale, say "committed, not yet confirmed live" rather than "done."
```

Each entry: date, one-line mistake description, what correction was given (by the user or by catching it yourself), and a concrete forward-looking rule phrased as an instruction, not just a complaint.

## 2. Before starting any content task

1. Open and read `.kilo/skills/self-improving-content-qa/LESSONS.md` in full (it should stay short enough to read every time; if it grows past ~50 entries, archive the oldest half into `LESSONS-ARCHIVE.md` and keep only recent/high-signal entries in the active file).
2. Check whether any existing lesson applies to the current task (same page, same type of edit, same category of mistake). If one does, apply its rule explicitly, don't just read it and move on.
3. If the task resembles a past mistake category closely, say so briefly before proceeding ("last time a formatting-only commit incorrectly bumped dateModified, I will not do that here").

## 3. During the task

- If you catch yourself about to repeat a logged mistake, stop and apply the corrected rule instead.
- If the user corrects something mid-task that isn't already logged, treat that as a new lesson candidate, don't just fix it silently and move on without capturing it.

## 4. After finishing any content task

1. Ask: did anything go wrong this task that required a correction (from the user, or caught on self-review via the other skills' audit passes)? If yes, append a new entry to `LESSONS.md` following the format in section 1.
2. Ask: did I discover a new project-specific fact worth remembering that isn't a "mistake" but is useful context (e.g. "the Astro sitemap integration doesn't rebuild rss.xml automatically, that's a separate script")? If yes, log it too, in a lightweight `## Notes` section at the bottom of the file, separate from dated mistake entries.
3. Do not log vague lessons ("be more careful"). Every entry must have a concrete, checkable rule that changes future behavior.
4. Don't duplicate an existing lesson, if a very similar entry already exists, strengthen/clarify that entry instead of adding a near-duplicate.

## 5. Periodic review

When asked to "review lessons" or "what have you learned," summarize LESSONS.md grouped by theme (e.g. deploy verification, byline discipline, word-count padding, duplicate content) rather than just dumping the raw log, this surfaces patterns the user can act on structurally (e.g. a recurring deploy-lag issue might mean the build pipeline itself needs fixing, not just more careful checking).
