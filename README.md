# martech-blog
Marketing Technology SaaS Reviews and Buying Guides

## Review visuals

Review covers and in-article diagrams use `src/data/review-visuals.json` and
`src/data/review-image-sections.json`. When review content changes, update the
corresponding facts and section placements in those files and run
`npm run generate:review-images`. The generator requires Google Chrome; set
`CHROME_PATH` if it is installed in a nonstandard location. Generated PNGs are
committed under `public/images/reviews/` and are not generated during Cloudflare builds.

Run `npm run dev` to preview the review pages locally.
