"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  ExternalLink,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { Article } from "@/types/magazine";
import { EPISTEMIC_META } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { useBookmarks } from "@/context/BookmarkContext";
import { ReadingProgress } from "./ReadingProgress";
import { ArticleCard } from "./ArticleCard";
import { assetUrl } from "@/lib/paths";

interface ArticleReaderClientProps {
  article: Article;
  prevArticle: Article | null;
  nextArticle: Article | null;
  relatedArticles: Article[];
}

export function ArticleReaderClient({
  article,
  prevArticle,
  nextArticle,
  relatedArticles,
}: ArticleReaderClientProps) {
  const { lang, t } = useLanguage();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [copied, setCopied] = useState(false);

  const saved = isBookmarked(article.slug);
  const epistemic = EPISTEMIC_META[article.epistemic];

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.subtitle,
          url,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <>
      <ReadingProgress />

      <article className="pb-16">
        {/* Editorial Article Header */}
        <header className="max-w-[1120px] mx-auto px-5 md:px-10 pt-12 md:pt-18 pb-10 text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] tracking-[0.2em] uppercase text-[#34483C]">
            <Link href="/issue/001" className="hover:underline underline-offset-4">
              {t("ДУГААР", "ISSUE")} {article.issueNumber}
            </Link>
            <span className="text-[#292B28]/30">·</span>
            <span>{article.issueSectionLabel}</span>
            <span className="text-[#292B28]/30">·</span>
            <span className="text-[#B69B68]">
              {lang === "mn" ? epistemic.labelMn : epistemic.labelEn}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light text-[#292B28] leading-[1.08] max-w-4xl mx-auto">
            {article.title}
          </h1>

          <p className="text-base md:text-xl text-[#292B28]/75 max-w-2xl mx-auto leading-relaxed font-light">
            {article.subtitle}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#292B28]/65">
            <div>
              <span className="font-medium text-[#292B28]">{article.author.name}</span>
              <span className="mx-2 text-[#292B28]/30">|</span>
              <span>{article.author.role}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#B69B68]" />
              <span>
                {article.readingTimeMinutes} {t("мин унших", "min read")}
              </span>
            </div>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          </div>

          {/* Action Bar: Bookmark & Share */}
          <div className="pt-2 flex items-center justify-center gap-3 no-print">
            <button
              type="button"
              onClick={() => toggleBookmark(article.slug)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#292B28]/20 text-[11px] tracking-[0.14em] uppercase hover:border-[#34483C] transition-colors cursor-pointer"
            >
              <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-[#34483C] text-[#34483C]" : ""}`} />
              <span>
                {saved ? t("Хадгалсан", "Saved") : t("Хадгалах", "Save")}
              </span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#292B28]/20 text-[11px] tracking-[0.14em] uppercase hover:border-[#34483C] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34483C]" />
                  <span>{t("Холбоос хуулагдлаа", "Link copied")}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{t("Хуваалцах", "Share")}</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Full-bleed Framed Hero Image */}
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 mb-14 md:mb-20">
          <figure>
            <div className="editorial-img-wrap aspect-[16/9] md:aspect-[21/10] bg-[#DCCFBC]">
              <img
                src={assetUrl(article.heroImage)}
                alt={article.heroAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[11px] tracking-[0.08em] text-[#292B28]/55 text-right">
              {article.heroAlt}
            </figcaption>
          </figure>
        </div>

        {/* Main Editorial Body with Section Navigation */}
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sticky Section Navigation (Desktop) */}
          <aside className="lg:col-span-3 hidden lg:block no-print">
            <div className="sticky top-32 space-y-6">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69B68] mb-3">
                  {t("Нийтлэлийн бүтэц", "In This Essay")}
                </p>
                <nav aria-label="Article sections" className="space-y-2.5 hairline-t pt-3">
                  {article.sections.map((sec, i) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block text-xs leading-relaxed text-[#292B28]/70 hover:text-[#34483C] transition-colors"
                    >
                      <span className="text-[#B69B68] mr-2">0{i + 1}</span>
                      {sec.heading}
                    </a>
                  ))}
                  {article.reflection && (
                    <a
                      href="#reflection-exercise"
                      className="block text-xs leading-relaxed text-[#34483C] font-medium pt-1"
                    >
                      → {t("Эргэцүүлэх дасгал", "Reflection Exercise")}
                    </a>
                  )}
                </nav>
              </div>

              {/* Epistemic Clarity Note */}
              <div className="p-4 bg-[#DCCFBC]/35 hairline-all space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#34483C] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{lang === "mn" ? epistemic.labelMn : epistemic.labelEn}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#292B28]/75">
                  {epistemic.descriptionMn}
                </p>
              </div>
            </div>
          </aside>

          {/* Article Content Column */}
          <div className="lg:col-span-8 lg:col-start-5 space-y-10">
            {/* Lead Excerpt */}
            <p className="editorial-dropcap text-lg md:text-[19px] leading-[1.85] text-[#292B28] font-normal">
              {article.excerpt}
            </p>

            {/* Sections */}
            {article.sections.map((sec, index) => (
              <React.Fragment key={sec.id}>
                <section id={sec.id} className="scroll-mt-32 space-y-5 pt-2">
                  <h2 className="font-editorial text-3xl md:text-[34px] font-normal text-[#292B28] leading-tight">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[16px] md:text-[17px] leading-[1.85] text-[#292B28]/90"
                    >
                      {p}
                    </p>
                  ))}
                </section>

                {/* Insert Pull Quote after first section */}
                {index === 0 && (
                  <blockquote className="my-12 py-8 px-6 md:px-10 hairline-t hairline-b bg-[#FFFFFF]/60">
                    <p className="font-editorial italic text-2xl md:text-3xl leading-[1.35] text-[#34483C]">
                      “{article.pullQuote}”
                    </p>
                  </blockquote>
                )}

                {/* Insert Secondary Image if present after second section */}
                {index === 1 && article.secondaryImage && (
                  <figure className="my-10">
                    <div className="editorial-img-wrap aspect-[16/10]">
                      <img
                        src={assetUrl(article.secondaryImage)}
                        alt={article.secondaryAlt || article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {article.secondaryAlt && (
                      <figcaption className="mt-2.5 text-[11px] text-[#292B28]/55">
                        {article.secondaryAlt}
                      </figcaption>
                    )}
                  </figure>
                )}
              </React.Fragment>
            ))}

            {/* Practical Reflection Exercise */}
            {article.reflection && (
              <section
                id="reflection-exercise"
                className="scroll-mt-32 my-12 p-7 md:p-10 bg-[#34483C] text-[#F5F1E9] space-y-5"
              >
                <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#DCCFBC]">
                  <span>{t("Практик эргэцүүлэл", "Mindful Practice")}</span>
                  <span>{article.reflection.duration}</span>
                </div>
                <h3 className="font-editorial text-3xl font-light">
                  {article.reflection.title}
                </h3>
                <ol className="space-y-3 text-sm md:text-[15px] leading-relaxed text-[#F5F1E9]/90 list-decimal list-inside">
                  {article.reflection.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                <p className="pt-3 border-t border-[#F5F1E9]/20 text-xs text-[#DCCFBC]/85 italic">
                  {article.reflection.note}
                </p>
              </section>
            )}

            {/* References & Sources */}
            {article.references.length > 0 && (
              <section className="pt-8 hairline-t space-y-4">
                <h3 className="text-[11px] tracking-[0.2em] uppercase text-[#34483C] font-semibold">
                  {t("Эх сурвалж ба судалгаа", "References & Credible Sources")}
                </h3>
                <ul className="space-y-2.5">
                  {article.references.map((ref, idx) => (
                    <li key={idx} className="text-sm text-[#292B28]/80 flex items-start gap-2">
                      <span className="text-[#B69B68] text-xs mt-1">[{idx + 1}]</span>
                      <div>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#292B28] hover:text-[#34483C] underline underline-offset-4"
                        >
                          <span>{ref.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                        <span className="block text-xs text-[#292B28]/55">{ref.source}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Prev / Next Article Navigation */}
            <nav
              aria-label="Article navigation"
              className="pt-10 hairline-t grid grid-cols-1 sm:grid-cols-2 gap-6 no-print"
            >
              {prevArticle ? (
                <Link
                  href={`/articles/${prevArticle.slug}`}
                  className="group p-5 hairline-all hover:border-[#34483C] transition-colors space-y-1.5"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#B69B68]">
                    <ArrowLeft className="w-3 h-3" />
                    {t("Өмнөх нийтлэл", "Previous Essay")}
                  </span>
                  <p className="font-editorial text-xl text-[#292B28] group-hover:text-[#34483C]">
                    {prevArticle.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle ? (
                <Link
                  href={`/articles/${nextArticle.slug}`}
                  className="group p-5 hairline-all hover:border-[#34483C] transition-colors space-y-1.5 sm:text-right"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#B69B68]">
                    {t("Дараагийн нийтлэл", "Next Essay")}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <p className="font-editorial text-xl text-[#292B28] group-hover:text-[#34483C]">
                    {nextArticle.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      {relatedArticles.length > 0 && (
        <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-16 pb-8 hairline-t no-print">
          <div className="mb-10">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69B68] mb-2">
              {t("Үргэлжлүүлэн унших", "Continue Reading")}
            </p>
            <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#292B28]">
              {t("Холбоотой нийтлэлүүд", "Related Stories")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((rel) => (
              <ArticleCard key={rel.slug} article={rel} aspectClass="aspect-[4/5]" />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
