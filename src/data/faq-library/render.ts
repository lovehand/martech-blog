import { faqResources } from "./resources.ts";

export type AnswerSegment = { text: string; href?: string };

const linkPattern = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Splits an answer into paragraphs (blank-line separated) and inline links written as [text](/path/). */
export function parseAnswer(answer: string): AnswerSegment[][] {
  return answer.split(/\n\s*\n/).map((paragraph) => {
    const segments: AnswerSegment[] = [];
    let last = 0;
    for (const match of paragraph.matchAll(linkPattern)) {
      if (match.index > last) segments.push({ text: paragraph.slice(last, match.index) });
      segments.push({ text: match[1], href: match[2] });
      last = match.index + match[0].length;
    }
    if (last < paragraph.length) segments.push({ text: paragraph.slice(last) });
    return segments;
  });
}

export function inlineLinks(answer: string): string[] {
  return [...answer.matchAll(linkPattern)].map((match) => match[2]);
}

/** Plain text for structured data and search: link markup removed, paragraphs joined by a space. */
export function plainAnswer(answer: string): string {
  return answer.replace(linkPattern, "$1").split(/\n\s*\n/).map((paragraph) => paragraph.trim()).join(" ");
}

export function resourceLabel(path: string): string {
  return faqResources[path]?.label ?? path.split("/").filter(Boolean).pop()?.replaceAll("-", " ") ?? path;
}
