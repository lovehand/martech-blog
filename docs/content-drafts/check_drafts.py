"""Check MarTech.blog content drafts. Usage: python docs/content-drafts/check_drafts.py [file.md ...]

The body is the text from the H1 to before "## Sources". Word counts exclude headings.
"""
import collections
import pathlib
import re
import sys

BANNED_HEADINGS = re.compile(r"(?im)^#+ .*(direct answer|quick answer|short version|tl;dr|key takeaways)")
BANNED_WORDS = re.compile(r"(?i)\b(delve|leverage|robust|seamless|game-changer|unlock|elevate|in today's fast-paced|it's important to note|in conclusion)\b")


def field(text, name):
    m = re.search(rf"(?m)^{name}:\s*(.+)$", text)
    return m.group(1).strip().strip('"') if m else ""


def check(path):
    text = path.read_text(encoding="utf-8")
    h1 = re.search(r"(?m)^# .+", text)
    sources = re.search(r"(?m)^## Sources", text)
    if not (h1 and sources):
        return [f"{path}: INCOMPLETE (missing H1 or ## Sources)"]
    body = text[h1.start():sources.start()]
    prose = "\n".join(line for line in body.splitlines() if not line.startswith("#"))
    words = len(re.findall(r"\b[\w'’-]+\b", prose))
    h2 = re.findall(r"(?m)^## .+", body)
    questions = sum("?" in h for h in h2)
    paragraphs = [p.strip() for p in re.split(r"\n\s*\n", body) if len(p.strip()) > 120]
    duplicates = sum(1 for n in collections.Counter(paragraphs).values() if n > 1)
    faq_sections = len(re.findall(r"(?m)^## Frequently asked questions", body))
    faq_questions = len(re.findall(r"(?m)^(### .*\?|\*\*[^*\n]+\?\*\*\s*$)", body))
    title, meta = field(text, "title"), field(text, "meta_description")

    problems = []
    if not 2500 <= words <= 3500:
        problems.append(f"body words {words} (need 2,500-3,500)")
    if body.count("—"):
        problems.append(f"{body.count('—')} em dashes in body")
    if duplicates:
        problems.append(f"{duplicates} repeated paragraphs")
    if faq_sections != 1 or faq_questions < 5:
        problems.append(f"FAQ sections {faq_sections}, FAQ questions {faq_questions} (need 1 section, 5+ questions)")
    if "TODO" in body:
        problems.append("TODO markers in body")
    if BANNED_HEADINGS.search(body):
        problems.append("banned heading")
    banned = sorted({w.lower() for w in BANNED_WORDS.findall(body)})
    if banned:
        problems.append("banned words: " + ", ".join(banned))
    if not 50 <= len(title) <= 60:
        problems.append(f"title {len(title)} chars")
    if not 140 <= len(meta) <= 155:
        problems.append(f"meta {len(meta)} chars")
    if "martech.blog/pricing/" in text or re.search(r"(?m)^\s*-\s*/pricing/", text):
        problems.append("/pricing/ URL")

    summary = f"{path.name}: words {words}, question H2s {questions}/{len(h2)}, FAQ {faq_questions}"
    return [summary + (" | PASS" if not problems else " | FIX: " + "; ".join(problems))]


if __name__ == "__main__":
    root = pathlib.Path(__file__).parent
    files = [pathlib.Path(a) for a in sys.argv[1:]] or sorted(root.rglob("*.md"))
    for f in files:
        print("\n".join(check(f)))
