# martech-blog
Marketing Technology SaaS Reviews and Buying Guides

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
