"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, ArrowUpRight } from "lucide-react";
import { Article } from "@/types/magazine";
import { useLanguage } from "@/context/LanguageContext";
import { useBookmarks } from "@/context/BookmarkContext";
import { EPISTEMIC_META } from "@/data/categories";
import { assetUrl } from "@/lib/paths";

interface ArticleCardProps {
  article: Article;
  variant?: "large" | "standard" | "compact";
  aspectClass?: string;
}

export function ArticleCard({
  article,
  variant = "standard",
  aspectClass = "aspect-[4/5]",
}: ArticleCardProps) {
  const { lang, t } = useLanguage();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(article.slug);
  const epistemic = EPISTEMIC_META[article.epistemic];

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link href={`/articles/${article.slug}`} className="block editorial-img-wrap">
          <img
            src={assetUrl(article.heroImage)}
            alt={article.heroAlt}
            className={`w-full ${aspectClass} object-cover`}
            loading="lazy"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleBookmark(article.slug)}
          aria-label={
            saved
              ? t("Хадгалснаас хасах", "Remove from saved")
              : t("Нийтлэлийг хадгалах", "Save article")
          }
          className={`absolute top-3 right-3 p-2 bg-[#F5F1E9]/90 backdrop-blur-xs text-[#292B28] hover:text-[#34483C] transition-opacity cursor-pointer ${
            saved ? "opacity-100" : "opacity-80 md:opacity-0 md:group-hover:opacity-100"
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-[#34483C] text-[#34483C]" : ""}`} />
        </button>
      </div>

      <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.18em] uppercase text-[#292B28]/60">
            <span className="text-[#34483C] font-medium">{article.issueSectionLabel}</span>
            <span>·</span>
            <span>{lang === "mn" ? epistemic.labelMn : epistemic.labelEn}</span>
          </div>

          <Link href={`/articles/${article.slug}`} className="block group-hover:text-[#34483C] transition-colors">
            <h3
              className={`font-editorial font-normal text-[#292B28] leading-[1.15] ${
                variant === "large"
                  ? "text-3xl md:text-4xl"
                  : variant === "compact"
                  ? "text-xl md:text-2xl"
                  : "text-2xl md:text-[26px]"
              }`}
            >
              {article.title}
            </h3>
          </Link>

          {variant !== "compact" && (
            <p className="text-sm text-[#292B28]/75 leading-relaxed line-clamp-3">
              {article.subtitle}
            </p>
          )}
        </div>

        <div className="pt-2 flex items-center justify-between text-[11px] tracking-[0.12em] uppercase text-[#292B28]/55 hairline-t">
          <span>
            {article.author.name} · {article.readingTimeMinutes}{" "}
            {t("мин унших", "min read")}
          </span>
          <Link
            href={`/articles/${article.slug}`}
            className="inline-flex items-center gap-1 text-[#34483C] hover:text-[#292B28] transition-colors"
          >
            <span>{t("Унших", "Read")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
