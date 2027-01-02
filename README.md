# martech-blog
Marketing Technology SaaS Reviews and Buying Guides

## Local editing

The development-only Astro Visual Editor can edit supported text on existing
Astro pages. On Windows, start the site from the project directory with:

```powershell
npm.cmd run dev -- --host 127.0.0.1
```

### Edit existing Astro pages

Open the local URL printed in the terminal, navigate to the page, and select
**Visual Editor** in the Astro toolbar. Click text, enter a replacement, and
queue it. Review the changes, then select **Commit changes** to write them to
local source files; this does not create a Git commit or publish the site.
The visual editor is a beta: some component-driven content may need source
mapping, and section editing requires declared regions. SEO changes need
particular care because metadata, schema, and discovery files may be maintained
separately.

### Write articles and upload images

In Chrome or Edge, open `/__local-editor/index.html` on the same local URL.
Choose **Work with Local Repository**, select this project's root folder, and
grant the browser access. Use **New article drafts** to create an article or
**Published Markdown articles** to edit an existing Markdown guide. The rich
text editor can upload images, add alt text, and insert tables and links.
Images are saved in `public/images/editor/`; raster uploads are normally
converted to WebP. Images in `public/` are included in builds even while their
article is a draft, so do not upload private images there.

For a new draft, enter a unique lowercase URL slug, title, page heading,
description, keyword, and publication and update dates in `YYYY-MM-DD` format.
Start the article with the opening paragraph: the page heading is supplied
separately. Save, then open `/draft-previews/blog/<slug>/` on the local site to preview it.
Drafts in `src/content/editor-drafts/blog/` are excluded from production.

When the article is ready, run:

```powershell
npm.cmd run publish:article -- your-article-slug
```

This checks the draft and URL, moves the article into `src/content/blog/`, and
adds its URL and update date to `public/sitemap.xml`. The blog directory,
search, author profile, and RSS feed include it on the next build. Check the
dates, sources, image alt text, internal links, and Git diff before deployment.
When editing an already published guide, update its sitemap date if needed.
Run `npm.cmd run build` and `npm.cmd test`, then use the usual Git and
deployment process. Saving or preparing an article does not deploy it.

The CMS is only available during `astro dev`, uses the browser's local file
access, and is not included in production. It does not edit arbitrary Astro
page structure; use the visual editor or source code for those pages. Keep the
server on loopback and stop it when finished: neither editor is authenticated,
and other users on a shared machine may be able to access a loopback server.

## HSTS

`public/_headers` sets a seven-day HSTS policy on compatible static hosts such
as Cloudflare Pages. Configure the same policy at the Cloudflare zone level to
cover HTTPS redirects and errors that the static host does not serve. Confirm
that production responses send `Strict-Transport-Security: max-age=604800`
after deployment. Increase the duration after verifying HTTPS reliability;
do not enable `includeSubDomains` or preload until all subdomains are ready.

## Review visuals

Review covers and in-article diagrams use `src/data/review-visuals.json` and
`src/data/review-image-sections.json`. When review content changes, update the
corresponding facts and section placements in those files and run
`npm run generate:review-images`. The generator requires Google Chrome; set
`CHROME_PATH` if it is installed in a nonstandard location. Generated PNGs are
committed under `public/images/reviews/` and are not generated during Cloudflare builds.

Run `npm run dev` to preview the review pages locally.

## Published Markdown guides

Published blog Markdown lives in `src/content/blog/`. Each guide requires
`planned_url`, `primary_keyword`, `title`, `meta_description`, `h1`, `pubDate`,
and `updatedDate`; dates use quoted `YYYY-MM-DD` strings. The shared article
renderer supplies the byline and structured data. Add the canonical URL and
update date to `public/sitemap.xml`; the blog directory, search, author profile,
and RSS feed include published Markdown guides automatically.

After content or template changes, run `npm run build`, then `npm test`. The build synchronizes the
tracked root `rss.xml` with the generated feed.

## FAQ publishing

FAQ categories and answers live in `src/data/faqs.ts`. Keep AI-generated answers in
`Needs Review` and `Draft` until Kurma Prasad has approved them. To publish an
answer, record the actual approval in `approval` (`by` and `date`), set its
editorial status to `Approved` or `Published`, and its publication status to
`Published`. Set the category to `Published` and add its URL to
`public/sitemap.xml` only when it has at least one approved, published answer.

To preview all FAQ drafts locally, run:

```powershell
npm.cmd run preview:faqs
```

Open the **FAQ preview** URL printed in that terminal (normally
`http://127.0.0.1:4321/faqs/`). This loopback server sets `FAQ_LOCAL_PREVIEW=1`
for its own process and disables Astro's floating toolbar. It can run alongside
`npm.cmd run dev`; the regular server and `astro preview` still show only
published content. The FAQ preview is noindex. The production build excludes
draft answers, category routes and related links even if the flag is set.
Stop the FAQ preview with Ctrl+C in its own terminal when finished.
Run the build and tests after publishing.
