import { Article, CategorySlug, IssueSectionSlug } from "@/types/magazine";
import { YOGA_ARTICLES } from "./articles-yoga";
import { MEDITATION_ARTICLES } from "./articles-meditation";
import { SUBCONSCIOUS_ARTICLES } from "./articles-subconscious";
import { ENERGY_HOLISTIC_ARTICLES } from "./articles-energy-holistic";

export const ALL_ARTICLES: Article[] = [
  ...YOGA_ARTICLES,
  ...MEDITATION_ARTICLES,
  ...SUBCONSCIOUS_ARTICLES,
  ...ENERGY_HOLISTIC_ARTICLES,
].sort((a, b) => a.orderInIssue - b.orderInIssue);

export function getArticleBySlug(slug: string): Article | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getFeaturedArticles(): Article[] {
  return ALL_ARTICLES.filter((article) => article.featured);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return ALL_ARTICLES.filter((article) => article.category === category);
}

export function getArticlesByIssueSection(section: IssueSectionSlug): Article[] {
  return ALL_ARTICLES.filter((article) => article.issueSection === section);
}

export function getRelatedArticles(article: Article): Article[] {
  return article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is Article => Boolean(item));
}

export function getAdjacentArticles(slug: string): {
  prev: Article | null;
  next: Article | null;
} {
  const index = ALL_ARTICLES.findIndex((a) => a.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ALL_ARTICLES[index - 1] : null,
    next: index < ALL_ARTICLES.length - 1 ? ALL_ARTICLES[index + 1] : null,
  };
}

export function searchArticles(
  query: string,
  category?: CategorySlug | "all",
  section?: IssueSectionSlug | "all"
): Article[] {
  const q = query.trim().toLowerCase();
  return ALL_ARTICLES.filter((article) => {
    if (category && category !== "all" && article.category !== category) {
      return false;
    }
    if (section && section !== "all" && article.issueSection !== section) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      article.title,
      article.titleEn,
      article.subtitle,
      article.excerpt,
      article.author.name,
      article.issueSectionLabel,
      ...article.tags,
      ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}
