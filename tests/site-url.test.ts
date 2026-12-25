import assert from "node:assert/strict";
import test from "node:test";
import { siteUrl } from "../src/lib/site-url.ts";

test("site URLs use the canonical HTTPS origin", () => {
  assert.equal(siteUrl("/blog/example/?a=1"), "https://martech.blog/blog/example/?a=1");
  assert.equal(siteUrl("http://www.martech.blog/blog/example/"), "https://martech.blog/blog/example/");
  assert.equal(siteUrl("https://martech.blog/assets/images/og-default.png"), "https://martech.blog/assets/images/og-default.png");
});

test("site URLs reject external or credentialed destinations", () => {
  for (const url of ["https://example.com/", "https://martech.blog.example.com/", "https://user@martech.blog/", "https://martech.blog:444/", "javascript:alert(1)"]) {
    assert.throws(() => siteUrl(url), /Expected a MarTech Blog URL/);
  }
});
