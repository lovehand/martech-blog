---
name: seo-readability
description: Audits and rewrites web copy, markdown articles, and HTML/JSX templates to improve SEO structure, scannability, reading ease, and AI search extractability. Use when asked to optimize content readability, fix walls of text, or improve on-page SEO.
---

# SEO & Readability Optimization Workflow

When auditing or rewriting content, apply these rules systematically and provide a brief summary of changes made.

## 1. Readability & Flow
* **Target Grade Level:** Aim for a Flesch-Kincaid Grade Level of 6–8 (clear, conversational, and accessible).
* **Sentence Length:** Keep sentences under 20 words on average. Break up compound sentences.
* **Paragraph Length:** Limit paragraphs to 2–3 sentences (max 40–50 words) to prevent walls of text.
* **Active Voice:** Convert passive constructions into direct, active voice (keep passive voice under 10%).
* **Transition Words:** Use clear transitions (*however*, *therefore*, *for example*, *in addition*) to connect ideas smoothly.

## 2. Scannability & Formatting
* **Front-Load Value:** Start sections with the direct answer or core takeaway in the first 40–60 words (optimizes for Featured Snippets and AI Overviews).
* **Subheadings:** Insert descriptive `H2` or `H3` headings every 200–300 words. Phrase headings as questions or clear topic labels.
* **Visual Breaks:** Convert lists of 3+ items, steps, or comparisons into bulleted lists, numbered steps, or Markdown tables.
* **Bold Key Phrases:** Bold key concepts or list lead-ins so scanners can grasp the main points without reading every word.

## 3. On-Page SEO Signals
* **Keyword Placement:** Include the primary target keyword naturally in the `H1`, the first 100 words, at least one `H2`, and the meta description. Avoid keyword stuffing.
* **Meta Elements:** Ensure the Title Tag is 50–60 characters and the Meta Description is 140–155 characters with a clear call to action.
* **Link Anchor Text:** Replace generic anchors (*"click here"*, *"read more"*) with descriptive text explaining the destination.
* **Image Alt Text:** Verify all `<img>` or Markdown image tags have concise, descriptive `alt` attributes.

## Execution Steps
1. **Audit:** Score the existing file against the rules above and list specific bottlenecks (e.g., long paragraphs, missing H2s, passive voice).
2. **Rewrite/Patch:** Apply edits directly to the file while preserving code syntax, frontmatter, or JSX/HTML tags.
3. **Verify:** Confirm the primary keyword appears naturally and no links or components were broken.
