import { access, open, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from 'astro/markdown';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function exists(path) {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().startsWith(value);
}

export async function publishArticle(slug, root = projectRoot) {
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('Provide a lowercase article slug containing only letters, numbers, and hyphens.');
  }

  const draftPath = join(root, 'src', 'content', 'editor-drafts', 'blog', `${slug}.md`);
  const targetPath = join(root, 'src', 'content', 'blog', `${slug}.md`);
  const sitemapPath = join(root, 'public', 'sitemap.xml');
  const canonical = `https://martech.blog/blog/${slug}/`;
  const source = await readFile(draftPath, 'utf8');
  const { frontmatter, content } = parseFrontmatter(source);
  for (const field of ['title', 'h1', 'meta_description', 'primary_keyword']) {
    if (typeof frontmatter[field] !== 'string' || !frontmatter[field].trim() || /[\r\n]/.test(frontmatter[field])) {
      throw new Error(`The draft needs a single-line ${field}.`);
    }
  }
  if (frontmatter.slug !== slug || frontmatter.planned_url !== canonical) {
    throw new Error(`The draft slug and canonical URL must match ${canonical}.`);
  }
  if (!validDate(frontmatter.pubDate) || !validDate(frontmatter.updatedDate) || frontmatter.pubDate > frontmatter.updatedDate) {
    throw new Error('Provide valid publication and update dates, with the update no earlier than publication.');
  }
  if (!content.trim()) throw new Error('The article body is empty.');
  const heading = content.match(/^\s*#[ \t]+([^\r\n]+?)[ \t]*(?:\r?\n|$)/);
  if (heading && heading[1].trim() !== frontmatter.h1.trim()) {
    throw new Error('The article H1 must match its page heading.');
  }
  if (frontmatter.editorial_status === 'hold' || frontmatter.publication_hold_reason) {
    throw new Error('Remove the editorial hold only after the article is ready to publish.');
  }
  const staticPaths = [
    targetPath,
    join(root, 'src', 'pages', 'blog', `${slug}.astro`),
    join(root, 'src', 'pages', 'blog', slug, 'index.astro'),
    join(root, 'docs', 'content-drafts', 'blog', `${slug}.md`)
  ];
  for (const path of staticPaths) {
    if (await exists(path)) throw new Error(`An article or page already exists at ${path}.`);
  }
  const redirectsPath = join(root, 'public', '_redirects');
  if (await exists(redirectsPath)) {
    const redirects = await readFile(redirectsPath, 'utf8');
    if (redirects.split(/\r?\n/).some((line) => line.trim().split(/\s+/)[0]?.replace(/\/$/, '') === `/blog/${slug}`)) {
      throw new Error('A redirect already uses this article URL.');
    }
  }

  const sitemap = await readFile(sitemapPath, 'utf8');
  if (sitemap.includes(`<loc>${canonical}</loc>`)) throw new Error('The article URL already exists in the sitemap.');
  if ((sitemap.match(/<\/urlset>/g) ?? []).length !== 1) throw new Error('The sitemap does not have one closing urlset.');
  const newline = sitemap.includes('\r\n') ? '\r\n' : '\n';
  const sitemapEntry = `  <url><loc>${canonical}</loc><lastmod>${frontmatter.updatedDate}</lastmod></url>${newline}`;
  const nextSitemap = sitemap.replace('</urlset>', `${sitemapEntry}</urlset>`);
  const publishedSource = heading ? source : source.replace(
    /^(---\r?\n[\s\S]*?\r?\n---\r?\n)/,
    (frontmatterBlock) => `${frontmatterBlock}${newline}# ${frontmatter.h1.trim()}${newline}`
  );
  if (publishedSource === source && !heading) throw new Error('Could not insert the article heading.');

  const tempSitemap = `${sitemapPath}.${randomUUID()}.tmp`;
  let tempCreated = false;
  await writeFile(targetPath, publishedSource, { flag: 'wx' });
  try {
    const tempFile = await open(tempSitemap, 'wx');
    tempCreated = true;
    try {
      await tempFile.writeFile(nextSitemap);
    } finally {
      await tempFile.close();
    }
    if (await readFile(sitemapPath, 'utf8') !== sitemap) {
      throw new Error('The sitemap changed during publication. Review it and try again.');
    }
    await rename(tempSitemap, sitemapPath);
  } catch (error) {
    const cleanup = await Promise.allSettled([
      (async () => {
        if (await readFile(targetPath, 'utf8') !== publishedSource) {
          throw new Error(`The new article changed during publication; inspect it manually: ${targetPath}`);
        }
        await unlink(targetPath);
      })(),
      ...(tempCreated ? [unlink(tempSitemap)] : [])
    ]);
    const failed = cleanup.filter((result) => result.status === 'rejected').map((result) => result.reason);
    if (failed.length) throw new AggregateError([error, ...failed], 'Publication failed and cleanup needs attention.');
    throw error;
  }
  try {
    await unlink(draftPath);
  } catch (error) {
    throw new Error(`Article and sitemap were written, but the original draft could not be removed: ${draftPath}`, { cause: error });
  }
  return canonical;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  publishArticle(process.argv[2]).then(
    (url) => console.log(`Article prepared for publication: ${url}`),
    (error) => {
      console.error(error);
      process.exitCode = 1;
    }
  );
}
