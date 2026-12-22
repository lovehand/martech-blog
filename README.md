# martech-blog
Marketing Technology SaaS Reviews and Buying Guides

## HSTS

`public/_headers` sets a seven-day HSTS policy on compatible static hosts such
as Cloudflare Pages. Configure the same policy at the Cloudflare zone level to
cover HTTPS redirects and errors that the static host does not serve. Confirm
that production responses send `Strict-Transport-Security: max-age=604800`
after deployment. Increase the duration after verifying HTTPS reliability;
do not enable `includeSubDomains` or preload until all subdomains are ready.
