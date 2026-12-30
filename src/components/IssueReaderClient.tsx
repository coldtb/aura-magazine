"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  List,
  Loader2,
  Printer,
} from "lucide-react";
import { ALL_ARTICLES } from "@/data/articles";
import { ISSUE_001_SECTIONS } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { assetUrl, pdfDownloadUrl } from "@/lib/paths";

export function IssueReaderClient() {
  const { t } = useLanguage();
  // 0 = Cover, 1 = Intro & TOC, 2..16 = 15 Article Spreads
  const totalSpreads = 2 + ALL_ARTICLES.length;
  const [spread, setSpread] = useState(0);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const goPrev = useCallback(() => {
    setSpread((s) => Math.max(0, s - 1));
  }, []);

  const goNext = useCallback(() => {
    setSpread((s) => Math.min(totalSpreads - 1, s + 1));
  }, [totalSpreads]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const res = await fetch(pdfDownloadUrl("digital"));
      if (!res.ok) throw new Error("PDF generation failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "AURA-Issue-001-Digital.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const progressPct = Math.round(((spread + 1) / totalSpreads) * 100);
  const activeArticle = spread >= 2 ? ALL_ARTICLES[spread - 2] : null;

  return (
    <div className="min-h-[calc(100vh-120px)] bg-[#DCCFBC]/40 py-8 md:py-12 px-4 md:px-10">
      <div className="max-w-[1320px] mx-auto space-y-6">
        {/* Top Reader Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 hairline-b">
          <div className="flex items-center gap-4">
            <span className="text-[11px] tracking-[0.22em] uppercase text-[#34483C] font-semibold">
              {t("AURA — ДУГААР 001", "AURA — ISSUE 001")}
            </span>
            <span className="text-xs text-[#292B28]/60">
              {t("Хуудас", "Spread")} {spread + 1} / {totalSpreads}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSpread(0)}
              className="px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase border border-[#292B28]/20 hover:border-[#34483C] cursor-pointer"
            >
              {t("Хавтас", "Cover")}
            </button>
            <button
              type="button"
              onClick={() => setSpread(1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase border border-[#292B28]/20 hover:border-[#34483C] cursor-pointer"
            >
              <List className="w-3.5 h-3.5" />
              <span>{t("Агуулга", "Contents")}</span>
            </button>
            <Link
              href="/issue/001/print"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase border border-[#292B28]/20 hover:border-[#34483C]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t("Цаасан сэтгүүл", "Paper Edition")}</span>
            </Link>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.14em] uppercase hover:bg-[#292B28] disabled:opacity-60 cursor-pointer"
            >
              {downloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{t("PDF хувилбар татах", "Download PDF Edition")}</span>
            </button>
          </div>
        </div>

        {/* Reading Progress Track */}
        <div className="w-full h-[2px] bg-[#292B28]/10">
          <div
            className="h-full bg-[#B69B68] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Magazine Spread Canvas */}
        <div className="bg-[#F5F1E9] shadow-[0_24px_60px_-15px_rgba(41,43,40,0.18)] hairline-all min-h-[600px] md:min-h-[680px] grid grid-cols-1 lg:grid-cols-2">
          {/* SPREAD 0: COVER PAGE */}
          {spread === 0 && (
            <>
              <div className="relative min-h-[380px] lg:min-h-[680px] bg-[#292B28]">
                <img
                  src={assetUrl("/images/mountain-dawn-hero.jpg")}
                  alt="AURA Дугаар 001 Хавтас"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-14 flex flex-col justify-between bg-[#F5F1E9]">
                <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
                  <span>{t("ДУГААР 001", "ISSUE 001")}</span>
                  <span>{t("ӨВӨЛ 2026", "WINTER 2026")}</span>
                </div>

                <div className="space-y-6 my-12">
                  <p className="font-editorial text-5xl md:text-6xl tracking-[0.22em] text-[#292B28] font-light">
                    AURA
                  </p>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#34483C]">
                    {t("Дотоод сэрэхүйн урлаг", "The Art of Inner Awakening")}
                  </p>
                  <div className="w-14 h-[1px] bg-[#B69B68]" />
                  <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28] leading-tight">
                    {t("Дотоод Ертөнц", "The Inner Universe")}
                  </h1>
                  <p className="text-sm md:text-base text-[#292B28]/75 leading-relaxed max-w-md">
                    {t(
                      "Ухамсар, эрч хүч, хөдөлгөөн болон дотоод сэрэхүйн хоорондох нарийн уялдааг нээн судлах 15 бүрэн эсээ.",
                      "Discover the relationship between consciousness, vitality, movement, and inner awareness across 15 complete essays."
                    )}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 hairline-t">
                  <span className="text-xs text-[#292B28]/60">
                    {t("15 Нийтлэл · 5 Бүлэг", "15 Essays · 5 Sections")}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.18em] uppercase hover:bg-[#292B28] cursor-pointer"
                  >
                    <span>{t("Нээж унших", "Open Magazine")}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* SPREAD 1: EDITOR'S LETTER & TABLE OF CONTENTS */}
          {spread === 1 && (
            <>
              <div className="p-8 md:p-14 flex flex-col justify-between lg:border-r lg:border-[#292B28]/12">
                <div className="space-y-6">
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
                    {t("Редакцын өмнөх үг", "Editor's Letter")}
                  </p>
                  <h2 className="font-editorial text-4xl font-light text-[#292B28]">
                    {t("Чимээгүй эргэцүүлэлд урьж байна", "An Invitation to Quiet Inquiry")}
                  </h2>
                  <p className="editorial-dropcap text-sm md:text-[15px] leading-[1.85] text-[#292B28]/85">
                    Хурд, мэдээллийн хэт ачаалал давамгайлсан өнөөгийн ертөнцөд хүн өөрийн дотоод дуу хоолойг сонсох орон зай улам ховордож байна. AURA сэтгүүлийн анхны дугаар болох “Дотоод Ертөнц” нь танд яаралгүй унших, шинжлэх ухааны бодит баримтыг Дорно дахины эртний гүн ухаанаас ялган таних, мөн өдөр тутмын амьдралдаа энгийн дадлыг шингээх боломжийг олгоно.
                  </p>
                  <p className="text-sm md:text-[15px] leading-[1.85] text-[#292B28]/85">
                    Бид эрүүл мэнд, сэтгэл судлалын асуудлыг хариуцлагатайгаар хөндөж, нотлогдоогүй амлалт өгөхөөс зайлсхийдэг. Таны өмнө 5 бүлэг, 15 бүрэн нийтлэл бүхий цогц аялал нээгдэж байна.
                  </p>
                </div>
                <div className="pt-8 text-xs text-[#292B28]/65">
                  <p className="font-medium text-[#292B28]">Д. Энхжин</p>
                  <p>{t("AURA Сэтгүүлийн Ерөнхий Редактор", "Editor-in-Chief, AURA")}</p>
                </div>
              </div>

              <div className="p-8 md:p-14 bg-[#FFFFFF]/65 space-y-6 overflow-y-auto max-h-[680px]">
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#34483C] font-semibold">
                  {t("ДУГААР 001 — АГУУЛГА", "ISSUE 001 — TABLE OF CONTENTS")}
                </p>
                <div className="space-y-6">
                  {ISSUE_001_SECTIONS.map((sec) => {
                    const secArticles = ALL_ARTICLES.filter(
                      (a) => a.issueSection === sec.slug
                    );
                    return (
                      <div key={sec.slug} className="space-y-2 hairline-b pb-4 last:border-b-0">
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#B69B68]">
                          {sec.number} — {sec.titleMn}
                        </p>
                        <ul className="space-y-1.5">
                          {secArticles.map((art) => (
                            <li key={art.slug} className="flex items-baseline justify-between gap-3">
                              <button
                                type="button"
                                onClick={() => setSpread(art.orderInIssue + 1)}
                                className="text-left font-editorial text-lg text-[#292B28] hover:text-[#34483C] hover:underline underline-offset-4 cursor-pointer"
                              >
                                <span className="text-xs font-sans text-[#B69B68] mr-2">
                                  {String(art.orderInIssue).padStart(2, "0")}
                                </span>
                                {art.title}
                              </button>
                              <span className="text-[11px] text-[#292B28]/50 shrink-0">
                                {art.readingTimeMinutes} {t("мин", "min")}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* SPREADS 2..16: ARTICLE TWO-PAGE SPREADS */}
          {activeArticle && (
            <>
              <div className="relative min-h-[340px] lg:min-h-[680px] bg-[#292B28] flex flex-col justify-end">
                <img
                  src={assetUrl(activeArticle.heroImage)}
                  alt={activeArticle.heroAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="relative z-10 p-6 md:p-8 text-[#F5F1E9]"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(41,43,40,0.85) 0%, transparent 100%)",
                  }}
                >
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#DCCFBC]">
                    {String(activeArticle.orderInIssue).padStart(2, "0")} / 15 ·{" "}
                    {activeArticle.heroAlt}
                  </p>
                </div>
              </div>

              <div className="p-8 md:p-14 flex flex-col justify-between bg-[#F5F1E9]">
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#34483C]">
                    <span>{activeArticle.issueSectionLabel}</span>
                    <span className="text-[#B69B68]">{activeArticle.epistemicLabel}</span>
                  </div>

                  <h2 className="font-editorial text-3xl md:text-[40px] font-light text-[#292B28] leading-[1.12]">
                    {activeArticle.title}
                  </h2>

                  <p className="font-editorial italic text-xl md:text-2xl text-[#34483C] leading-snug hairline-t hairline-b py-4">
                    “{activeArticle.pullQuote}”
                  </p>

                  <p className="editorial-dropcap text-sm md:text-[15px] leading-[1.8] text-[#292B28]/85">
                    {activeArticle.excerpt}
                  </p>
                </div>

                <div className="pt-8 hairline-t flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-[#292B28]/65">
                    <span className="font-medium text-[#292B28]">
                      {activeArticle.author.name}
                    </span>
                    <span className="mx-2">·</span>
                    <span>
                      {activeArticle.readingTimeMinutes} {t("мин унших", "min read")}
                    </span>
                  </div>

                  <Link
                    href={`/articles/${activeArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.18em] uppercase hover:bg-[#292B28] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t("Бүрэн эхээр унших", "Read Full Essay")}</span>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Spread Navigation */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={spread === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5F1E9] hairline-all text-[11px] tracking-[0.16em] uppercase text-[#292B28] hover:border-[#34483C] disabled:opacity-35 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t("Өмнөх хуудас", "Previous")}</span>
          </button>

          <span className="hidden sm:inline text-xs text-[#292B28]/60">
            {t("Гарын сумаар (← / →) эргүүлэх боломжтой", "Use keyboard arrows (← / →) to turn pages")}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={spread === totalSpreads - 1}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5F1E9] hairline-all text-[11px] tracking-[0.16em] uppercase text-[#292B28] hover:border-[#34483C] disabled:opacity-35 cursor-pointer"
          >
            <span>{t("Дараагийн хуудас", "Next")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
