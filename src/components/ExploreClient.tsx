"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, Bookmark } from "lucide-react";
import { searchArticles } from "@/data/articles";
import { CATEGORIES, ISSUE_001_SECTIONS } from "@/data/categories";
import { CategorySlug, IssueSectionSlug } from "@/types/magazine";
import { useLanguage } from "@/context/LanguageContext";
import { useBookmarks } from "@/context/BookmarkContext";
import { ArticleCard } from "./ArticleCard";

export function ExploreClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { bookmarks } = useBookmarks();

  const initialQ = searchParams.get("q") || "";
  const initialCat = (searchParams.get("category") as CategorySlug | "all") || "all";
  const initialSec = (searchParams.get("section") as IssueSectionSlug | "all") || "all";
  const initialSaved = searchParams.get("saved") === "true";

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState<CategorySlug | "all">(initialCat);
  const [section, setSection] = useState<IssueSectionSlug | "all">(initialSec);
  const [savedOnly, setSavedOnly] = useState(initialSaved);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setCategory((searchParams.get("category") as CategorySlug | "all") || "all");
    setSection((searchParams.get("section") as IssueSectionSlug | "all") || "all");
    setSavedOnly(searchParams.get("saved") === "true");
  }, [searchParams]);

  const filteredArticles = useMemo(() => {
    const base = searchArticles(query, category, section);
    if (savedOnly) {
      return base.filter((a) => bookmarks.includes(a.slug));
    }
    return base;
  }, [query, category, section, savedOnly, bookmarks]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSection("all");
    setSavedOnly(false);
    router.replace("/explore");
  };

  return (
    <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 md:py-20 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
          {t("Архив ба Хайлт", "Archive & Discovery")}
        </p>
        <h1 className="font-editorial text-4xl md:text-6xl font-light text-[#292B28]">
          {t("Нийтлэлүүдийг судлах", "Explore AURA")}
        </h1>
        <p className="text-sm md:text-base text-[#292B28]/75 leading-relaxed">
          {t(
            "Дугаар 001-ийн бүх 15 эсээг сэдэв, бүлэг болон түлхүүр үгээр шүүж уншина уу.",
            "Filter and search all 15 essays in Issue 001 by category, section, or keyword."
          )}
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-6 pb-8 hairline-b">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#34483C] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Гарчиг, сэдэв, зохиогч эсвэл түлхүүр үгээр хайх...",
                "Search by title, topic, author, or keyword..."
              )}
              className="w-full pl-11 pr-4 py-3 bg-[#FFFFFF] border border-[#292B28]/20 text-sm text-[#292B28] placeholder-[#292B28]/45 focus:outline-none focus:border-[#34483C]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
                savedOnly
                  ? "bg-[#34483C] text-[#F5F1E9] border-[#34483C]"
                  : "bg-[#FFFFFF] text-[#292B28] border-[#292B28]/20 hover:border-[#34483C]"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>
                {t("Хадгалсан", "Saved")} ({bookmarks.length})
              </span>
            </button>

            {(query || category !== "all" || section !== "all" || savedOnly) && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-[11px] tracking-[0.15em] uppercase text-[#292B28]/70 hover:text-[#292B28] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t("Цэвэрлэх", "Reset")}</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#292B28]/55">
            {t("Ангилал", "Categories")}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                category === "all"
                  ? "bg-[#292B28] text-[#F5F1E9] border-[#292B28]"
                  : "bg-transparent text-[#292B28]/80 border-[#292B28]/20 hover:border-[#292B28]"
              }`}
            >
              {t("Бүгд", "All")}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                  category === cat.slug
                    ? "bg-[#292B28] text-[#F5F1E9] border-[#292B28]"
                    : "bg-transparent text-[#292B28]/80 border-[#292B28]/20 hover:border-[#292B28]"
                }`}
              >
                {lang === "mn" ? cat.titleMn : cat.titleEn}
              </button>
            ))}
          </div>
        </div>

        {/* Issue Section Pills */}
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#292B28]/55">
            {t("Дугаар 001 — Бүлэг", "Issue 001 — Sections")}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSection("all")}
              className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                section === "all"
                  ? "bg-[#34483C] text-[#F5F1E9] border-[#34483C]"
                  : "bg-transparent text-[#292B28]/80 border-[#292B28]/20 hover:border-[#34483C]"
              }`}
            >
              {t("Бүх бүлэг", "All Sections")}
            </button>
            {ISSUE_001_SECTIONS.map((sec) => (
              <button
                key={sec.slug}
                type="button"
                onClick={() => setSection(sec.slug)}
                className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                  section === sec.slug
                    ? "bg-[#34483C] text-[#F5F1E9] border-[#34483C]"
                    : "bg-transparent text-[#292B28]/80 border-[#292B28]/20 hover:border-[#34483C]"
                }`}
              >
                {sec.number}: {lang === "mn" ? sec.titleMn : sec.titleEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs tracking-[0.14em] uppercase text-[#292B28]/60">
        {t("Нийт олдсон:", "Showing")} {filteredArticles.length}{" "}
        {t("нийтлэл", "articles")}
      </div>

      {/* Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 hairline-all bg-[#FFFFFF]/50">
          <p className="font-editorial text-3xl text-[#292B28]">
            {t("Тохирох нийтлэл олдсонгүй", "No matching articles found")}
          </p>
          <p className="text-sm text-[#292B28]/65">
            {t(
              "Хайлтын үг эсвэл шүүлтүүрээ өөрчилж дахин оролдоно уу.",
              "Try adjusting your search query or clearing the active filters."
            )}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-5 py-2.5 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.18em] uppercase cursor-pointer"
          >
            {t("Бүх нийтлэлийг харуулах", "Show All Articles")}
          </button>
        </div>
      )}
    </div>
  );
}
