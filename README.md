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
