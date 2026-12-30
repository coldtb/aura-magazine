import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  ALL_ARTICLES,
  getAdjacentArticles,
  getArticleBySlug,
  getRelatedArticles,
  searchArticles,
} from "../src/data/articles";
import { CATEGORIES, ISSUE_001_SECTIONS } from "../src/data/categories";

const PUBLIC_DIR = path.join(process.cwd(), "public");

test("Issue 001 contains at least 15 complete unique articles", () => {
  assert.ok(ALL_ARTICLES.length >= 15, `Expected >= 15 articles, got ${ALL_ARTICLES.length}`);

  const slugs = new Set(ALL_ARTICLES.map((a) => a.slug));
  assert.equal(slugs.size, ALL_ARTICLES.length, "All article slugs must be unique");

  for (const article of ALL_ARTICLES) {
    assert.ok(article.title.length > 5, `Missing title for ${article.slug}`);
    assert.ok(article.subtitle.length > 10, `Missing subtitle for ${article.slug}`);
    assert.ok(article.excerpt.length > 20, `Missing excerpt for ${article.slug}`);
    assert.ok(article.pullQuote.length > 10, `Missing pullQuote for ${article.slug}`);
    assert.ok(article.sections.length >= 2, `Expected >= 2 sections for ${article.slug}`);
    assert.ok(article.references.length >= 1, `Expected >= 1 reference for ${article.slug}`);
    assert.ok(article.readingTimeMinutes >= 5, `Expected realistic reading time for ${article.slug}`);

    const heroPath = path.join(PUBLIC_DIR, article.heroImage.replace(/^\//, ""));
    assert.ok(fs.existsSync(heroPath), `Hero image missing on disk: ${heroPath}`);
  }
});

test("All 8 categories and 5 Issue 001 sections are defined with valid images", () => {
  assert.equal(CATEGORIES.length, 8);
  assert.equal(ISSUE_001_SECTIONS.length, 5);

  for (const cat of CATEGORIES) {
    const imgPath = path.join(PUBLIC_DIR, cat.image.replace(/^\//, ""));
    assert.ok(fs.existsSync(imgPath), `Category image missing: ${imgPath}`);
  }
});

test("Search, category filtering, adjacent navigation, and related articles work", () => {
  const yogaResults = searchArticles("", "yoga");
  assert.ok(yogaResults.length >= 3, "Should find yoga articles");

  const queryResults = searchArticles("нейропластик");
  assert.ok(
    queryResults.some((a) => a.slug === "meditation-and-the-changing-brain"),
    "Search should match Mongolian body text"
  );

  const first = getArticleBySlug("yoga-is-more-than-movement");
  assert.ok(first, "Should find first article by slug");

  const adj = getAdjacentArticles("yoga-is-more-than-movement");
  assert.equal(adj.prev, null);
  assert.equal(adj.next?.slug, "eight-limbs-of-yoga");

  const related = getRelatedArticles(first);
  assert.ok(related.length >= 2, "Should resolve related articles");
});
