# Internal-link audit

- **Site:** martech.blog
- **Reviewed:** 2027-01-02
- **Crawl source:** [Live crawl report](./site-crawl/report.md) and its [URL/link data](./site-crawl/audit.json).

## Link graph

The live crawl read 299 HTML pages that returned HTTP 200. Its internal-link graph found:

- 0 orphan pages in the crawled set.
- 0 weakly linked pages under the audit’s threshold.
- 0 pages deeper than the configured click-depth threshold.

These are crawl-graph results, not a measure of link usefulness or user engagement. Sitewide navigation, breadcrumbs, related links, and in-content links all contribute to reachability. A zero-orphan result does not mean every page has ideal contextual links.

## Contextual link correction already made

| From | To | Anchor | Context |
| --- | --- | --- | --- |
| `/blog/marketing-automation-guide/` | `/blog/crm-marketing-automation-integration/` | “CRM and marketing automation integration guide” | The paragraph explaining how the two systems exchange lead and customer data. |

The destination is present in the local route inventory and is an existing site route. The source page also links to `/blog/what-is-marketing-automation/` from its implementation overview. These links help readers move from the implementation guide to more focused resources; they were not added merely to increase link counts.

## Recommendations

1. Keep the contextual links in place and ensure their destinations remain canonical and indexable.
2. The Semrush map now assigns definition intent to the dedicated “what is marketing automation” page; see [keyword and intent map review](./keyword-intent-map.md).
3. Use the crawl graph again after a future migration or major content release. Review suggested links for reader value before adding them.
4. Do not add sitewide footer links as a substitute for contextual navigation.

Google’s link guidance recommends crawlable links with descriptive anchor text. It does not justify inserting exact-match anchors unnaturally. [Google Search Central, Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), accessed 2027-01-02.

## Limits

The crawl is a snapshot of reachable live HTML and does not assess links from other websites, Search Console link reports, or how often visitors use a link. Cloudflare firewall behavior was not available for inspection.
