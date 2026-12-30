"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, RefreshCw } from "lucide-react";
import { ALL_ARTICLES, getFeaturedArticles } from "@/data/articles";
import { CATEGORIES, DAILY_QUOTES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { assetUrl } from "@/lib/paths";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [quoteIdx, setQuoteIdx] = useState(0);

  const featuredArticles = getFeaturedArticles().slice(0, 6);
  const leadLatest = ALL_ARTICLES[0];
  const secondaryLatest = ALL_ARTICLES.slice(2, 4);
  const asymmetricalLatest = ALL_ARTICLES.slice(6, 10);
  const currentQuote = DAILY_QUOTES[quoteIdx];

  return (
    <div className="w-full">
      {/* B. CINEMATIC EDITORIAL HERO */}
      <section className="relative w-full min-h-[84vh] flex items-end bg-[#292B28] overflow-hidden">
        <img
          src={assetUrl("/images/mountain-dawn-hero.jpg")}
          alt="Өглөөний манан дундах уулс ба нам гүм байгаль"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(41, 43, 40, 0.88) 0%, rgba(41, 43, 40, 0.35) 55%, rgba(41, 43, 40, 0.15) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 md:px-10 py-14 md:py-20 text-[#F5F1E9]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#DCCFBC]">
                <span>{t("ДУГААР 001", "ISSUE 001")}</span>
                <span className="w-8 h-[1px] bg-[#B69B68]" />
                <span>{t("ӨВӨЛ 2026", "WINTER 2026")}</span>
              </div>

              <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-light leading-[0.98] tracking-[-0.01em]">
                {t("Дотоод Ертөнц", "The Inner Universe")}
              </h1>

              <p className="text-base md:text-lg text-[#F5F1E9]/85 max-w-xl leading-relaxed font-light">
                {t(
                  "Ухамсар, дотоод эрч хүч, ухамсарт хөдөлгөөн болон нам гүм байдлын хоорондох нарийн уялдааг шинжлэх ухаан ба гүн ухааны нүдээр нээх анхны бүрэн дугаар.",
                  "Discover the relationship between consciousness, inner vitality, mindful movement, and stillness in our inaugural complete edition."
                )}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  href="/issue/001"
                  className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#F5F1E9] text-[#292B28] text-[11px] tracking-[0.2em] uppercase hover:bg-[#DCCFBC] transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t("Дугаарыг унших", "Explore the Issue")}</span>
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F5F1E9]/45 text-[#F5F1E9] text-[11px] tracking-[0.2em] uppercase hover:bg-[#F5F1E9]/10 transition-colors"
                >
                  <span>{t("15 нийтлэл үзэх", "Browse 15 Essays")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 lg:text-right hidden md:block">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#DCCFBC]/80 mb-2">
                {t("Онцлох сэдвүүд", "In This Edition")}
              </p>
              <p className="font-editorial italic text-xl text-[#F5F1E9]/90 leading-snug">
                {t(
                  "Йог · Бясалгал · Далд Ухамсар · Амьсгал · Цогц Амьдрал",
                  "Yoga · Meditation · Subconscious · Breathwork · Holistic Living"
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. FEATURED STORIES */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-20 md:py-28 hairline-b">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68] mb-2">
              {t("Редакцын сонголт", "Curated Features")}
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28]">
              {t("Онцлох нийтлэлүүд", "Featured Stories")}
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#34483C] hover:text-[#292B28] transition-colors"
          >
            <span>{t("Бүх нийтлэлийг харах", "View all stories")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {featuredArticles.map((article, idx) => (
            <ArticleCard
              key={article.slug}
              article={article}
              aspectClass={idx % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}
            />
          ))}
        </div>
      </section>

      {/* D. LATEST ARTICLES — ASYMMETRICAL EDITORIAL GRID */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-20 md:py-28 hairline-b">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68] mb-2">
              {t("Дугаар 001 — Цуврал", "Issue 001 — Dispatches")}
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28]">
              {t("Шинэ нийтлэлүүд", "Latest Articles")}
            </h2>
          </div>
          <Link
            href="/issue/001"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#34483C] hover:text-[#292B28]"
          >
            <span>{t("Дижитал сэтгүүлээр унших", "Open Issue Reader")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Row 1: 7-col Large Feature + 5-col Stacked Pair */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 hairline-b">
          <div className="lg:col-span-7">
            <ArticleCard
              article={leadLatest}
              variant="large"
              aspectClass="aspect-[16/11]"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:border-l lg:border-[#292B28]/14 lg:pl-10">
            {secondaryLatest.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                variant="compact"
                aspectClass="aspect-[16/9]"
              />
            ))}
          </div>
        </div>

        {/* Row 2: 4-column editorial strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-14">
          {asymmetricalLatest.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              variant="compact"
              aspectClass="aspect-[4/5]"
            />
          ))}
        </div>
      </section>

      {/* E. EXPLORE BY CATEGORY (8 Categories) */}
      <section className="bg-[#DCCFBC]/35 py-20 md:py-28 hairline-b">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68] mb-2">
              {t("Сэдвээр судлах", "Explore by Category")}
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28]">
              {t("Ухамсрын найман чиглэл", "Eight Pillars of Inquiry")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/explore?category=${cat.slug}`}
                className="group bg-[#F5F1E9] p-6 hairline-all flex flex-col justify-between hover:border-[#34483C] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-[#B69B68]">
                    <span>{cat.number}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#34483C] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div className="editorial-img-wrap aspect-[16/10]">
                    <img
                      src={assetUrl(cat.image)}
                      alt={lang === "mn" ? cat.titleMn : cat.titleEn}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-editorial text-2xl text-[#292B28] group-hover:text-[#34483C] transition-colors">
                    {lang === "mn" ? cat.titleMn : cat.titleEn}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#292B28]/70">
                    {lang === "mn" ? cat.descriptionMn : cat.descriptionEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. QUOTE OF THE DAY (Inspired by uploaded spread layout) */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-20 md:py-28 hairline-b">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FFFFFF] p-6 md:p-12 hairline-all">
          <div className="lg:col-span-5 editorial-img-wrap aspect-[4/5]">
            <img
              src={assetUrl("/images/misty-shore-stillness.jpg")}
              alt="Манан дундах нам гүм эрэг"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 md:px-8 space-y-8">
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
                {t("Өдрийн эргэцүүлэл", "Quote of the Day")}
              </span>
              <button
                type="button"
                onClick={() => setQuoteIdx((i) => (i + 1) % DAILY_QUOTES.length)}
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#34483C] hover:text-[#292B28] cursor-pointer"
                aria-label={t("Дараагийн эшлэл", "Next quote")}
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t("Шинэчлэх", "Another")}</span>
              </button>
            </div>

            <blockquote className="font-editorial text-3xl sm:text-4xl md:text-[42px] font-light leading-[1.2] text-[#292B28]">
              “{lang === "mn" ? currentQuote.textMn : currentQuote.textEn}”
            </blockquote>

            <div className="pt-4 hairline-t flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#292B28]/65">
              <span>— {currentQuote.author}</span>
              <span>{currentQuote.context}</span>
            </div>
          </div>
        </div>
      </section>

      {/* G. NEWSLETTER */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-20 md:pt-28 pb-6">
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
            {t("AURA Мэдээллийн товхимол", "The AURA Dispatch")}
          </p>
          <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28]">
            {t("Долоо хоногийн нам гүм захидал", "A Quiet Weekly Letter")}
          </h2>
          <p className="text-sm md:text-base text-[#292B28]/75 leading-relaxed">
            {t(
              "Шинэ дугаар, сэтгэл судлал ба бясалгалын баталгаат судалгааны тойм, өглөөний эргэцүүллийг долоо хоногт нэг удаа имэйлээр хүлээн аваарай.",
              "Receive new issues, evidence-based essays on neuroscience and mindfulness, and weekly reflections once a week."
            )}
          </p>
          <div className="pt-3">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
