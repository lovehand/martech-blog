import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { generateRedirects } from "../src/lib/redirect-mapper.ts";

test("generates anchored rules for both servers without broad path-prefix matches", () => {
  const input = "/old.html -> /new\n/other => https://example.com/new";
  assert.equal(generateRedirects(input, "apache").config,
    'RedirectMatch 301 "^/old\\.html$" "/new"\nRedirectMatch 301 "^/other$" "https://example.com/new"');
  assert.equal(generateRedirects(input, "nginx").config,
    "rewrite ^/old\\.html$ /new permanent;\nrewrite ^/other$ https://example.com/new permanent;");
});

test("rejects a malformed or unsupported line instead of silently omitting it", () => {
  for (const line of ["bad line", "https://example.com/old -> /new", "/old?x=1 -> /new",
    "/old -> /new;return", "/old -> //example.com", "/old -> /new?x=1", "/old -> https://example.com/a/../b",
    "/old -> /new\n/ignored", "/old -> /new -> /other"]) {
    assert.throws(() => generateRedirects(line, "nginx"), /Line \d+ is invalid/);
  }
});

test("warns about duplicate sources and identical mappings", () => {
  const result = generateRedirects("/old -> /old\n/old, /new", "apache");
  assert.deepEqual(result.warnings, [
    "Source and destination are identical: /old",
    "Duplicate source mapped more than once: /old",
  ]);
});

test("the tool hub does not promise redirect chain detection", () => {
  const hub = readFileSync(join("src", "pages", "tools", "index.astro"), "utf8");
  assert.doesNotMatch(hub, /catch redirect chains/);
});
