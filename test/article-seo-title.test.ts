import assert from "node:assert/strict";
import { test } from "node:test";

import { SEO_TITLE_LIMIT, articleSeoTitle } from "../src/lib/seo/title";

test("a short headline keeps the brand suffix", () => {
  assert.equal(articleSeoTitle("EB-1A criteria"), "EB-1A criteria | Immigration Horizons");
});

test("a headline that fits only without the brand drops the suffix", () => {
  const headline = "How to organize an EB-1A petition evidence packet well";
  assert.ok(headline.length <= SEO_TITLE_LIMIT);
  assert.equal(articleSeoTitle(headline), headline);
});

test("an over-long headline is cut at a word boundary within the limit", () => {
  const headline =
    "How to Organize Your EB-1A Extraordinary Ability Evidence Into a Clear, Reviewable Petition Packet for USCIS";
  const result = articleSeoTitle(headline);
  assert.ok(result.length <= SEO_TITLE_LIMIT, `${result.length}: ${result}`);
  assert.ok(result.endsWith("…"));
  assert.ok(headline.startsWith(result.slice(0, -1)));
});

test("whitespace in CMS titles is normalised", () => {
  assert.equal(articleSeoTitle("  EB-2   NIW  guide "), "EB-2 NIW guide | Immigration Horizons");
});
