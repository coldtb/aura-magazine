import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ALL_ARTICLES,
  getAdjacentArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/articles";
import { ArticleReaderClient } from "@/components/ArticleReaderClient";

export function generateStaticParams() {
  return ALL_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Нийтлэл олдсонгүй" };
  }

  return {
    title: article.title,
    description: article.subtitle,
    openGraph: {
      title: `${article.title} | AURA`,
      description: article.subtitle,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [article.heroImage],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { prev, next } = getAdjacentArticles(slug);
  const related = getRelatedArticles(article);

  return (
    <ArticleReaderClient
      article={article}
      prevArticle={prev}
      nextArticle={next}
      relatedArticles={related}
    />
  );
}
