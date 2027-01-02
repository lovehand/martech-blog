import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { publishArticle } from '../scripts/publish-article.mjs';

const slug = 'editor-test-article';
const draft = `---
slug: "${slug}"
planned_url: "https://martech.blog/blog/${slug}/"
title: "Test article"
h1: "A $& heading"
meta_description: "An article for testing publication."
primary_keyword: "test article"
pubDate: "2026-12-29"
updatedDate: "2026-12-30"
---

An opening paragraph.
`;
const initialSitemap = '<?xml version="1.0"?>\n<urlset>\n</urlset>\n';

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'martech-publish-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of ['src/content/editor-drafts/blog', 'src/content/blog', 'src/pages/blog', 'public']) {
    await mkdir(join(root, ...dir.split('/')), { recursive: true });
  }
  await writeFile(join(root, 'src', 'content', 'editor-drafts', 'blog', `${slug}.md`), draft);
  await writeFile(join(root, 'public', 'sitemap.xml'), initialSitemap);
  return root;
}

test('publishes a CMS draft with its heading and sitemap entry', async (t) => {
  const root = await fixture(t);
  assert.equal(await publishArticle(slug, root), `https://martech.blog/blog/${slug}/`);
  const article = await readFile(join(root, 'src', 'content', 'blog', `${slug}.md`), 'utf8');
  assert.match(article, /# A \$& heading\n/);
  assert.match(article, /An opening paragraph\./);
  assert.match(await readFile(join(root, 'public', 'sitemap.xml'), 'utf8'),
    /<loc>https:\/\/martech\.blog\/blog\/editor-test-article\/<\/loc><lastmod>2026-12-30<\/lastmod>/);
  await assert.rejects(readFile(join(root, 'src', 'content', 'editor-drafts', 'blog', `${slug}.md`)), { code: 'ENOENT' });
});

test('refuses existing page URLs without changing the draft or sitemap', async (t) => {
  const root = await fixture(t);
  await writeFile(join(root, 'src', 'pages', 'blog', `${slug}.astro`), 'existing page');
  await assert.rejects(publishArticle(slug, root), /already exists/);
  assert.equal(await readFile(join(root, 'src', 'content', 'editor-drafts', 'blog', `${slug}.md`), 'utf8'), draft);
  assert.equal(await readFile(join(root, 'public', 'sitemap.xml'), 'utf8'), initialSitemap);
});

test('refuses invalid dates, editorial holds, and mismatched headings', async (t) => {
  const root = await fixture(t);
  const path = join(root, 'src', 'content', 'editor-drafts', 'blog', `${slug}.md`);
  for (const [source, message] of [
    [draft.replace('2026-12-30', '2026-02-30'), /valid publication and update dates/],
    [draft.replace('primary_keyword:', 'editorial_status: "hold"\nprimary_keyword:'), /editorial hold/],
    [draft.replace('An opening paragraph.', '# Different heading\n\nAn opening paragraph.'), /must match/]
  ]) {
    await writeFile(path, source);
    await assert.rejects(publishArticle(slug, root), message);
    assert.equal(await readFile(join(root, 'public', 'sitemap.xml'), 'utf8'), initialSitemap);
  }
});
