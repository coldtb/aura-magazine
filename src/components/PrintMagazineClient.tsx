"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer, Download } from "lucide-react";
import { ALL_ARTICLES } from "@/data/articles";
import { ISSUE_001_SECTIONS } from "@/data/categories";

export function PrintMagazineClient() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#D8CBB8] py-8 md:py-12 px-3 md:px-8 print:bg-white print:p-0">
      {/* Sticky Print Control Bar */}
      <div className="max-w-[1220px] mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 bg-[#F5F1E9] px-6 py-4 hairline-all no-print">
        <div className="flex items-center gap-4">
          <Link
            href="/issue/001"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#34483C] hover:text-[#292B28]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Дижитал уншигч руу буцах</span>
          </Link>
          <span className="text-[#292B28]/25">|</span>
          <span className="text-xs text-[#292B28]/70">
            Цаасан сэтгүүлийн хэвлэх эх · AURA Дугаар 001 (17 дэлгэмэл хуудас)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/api/issue/001/pdf"
            download="AURA-Issue-001-The-Inner-Universe.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#292B28]/25 text-[11px] tracking-[0.16em] uppercase text-[#292B28] hover:border-[#34483C]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF татах</span>
          </a>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.16em] uppercase hover:bg-[#292B28] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Цаасаар хэвлэх / PDF хадгалах</span>
          </button>
        </div>
      </div>

      {/* Physical Paper Magazine Spreads */}
      <div className="max-w-[1220px] mx-auto space-y-14 print:space-y-0 print:max-w-none">
        {/* SPREAD 01: COVER & COLOPHON */}
        <section className="paper-spread grid grid-cols-1 md:grid-cols-2 bg-[#F5F1E9] shadow-[0_28px_70px_-20px_rgba(41,43,40,0.32)] relative overflow-hidden">
          <div className="hidden md:block absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 pointer-events-none z-20 bg-gradient-to-r from-transparent via-[#292B28]/12 to-transparent" />

          {/* Left Inside Cover */}
          <div className="p-10 md:p-14 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#292B28]/10 min-h-[520px] md:min-h-[760px]">
            <div className="text-[10px] tracking-[0.26em] uppercase text-[#B69B68]">
              AURA · ОЛОН УЛСЫН ХЭВЛЭЛ
            </div>
            <div className="space-y-4 max-w-xs">
              <p className="font-editorial italic text-2xl text-[#34483C] leading-snug">
                “Нам гүм байдал гэдэг нь дуу чимээгүй хоосон орон зай биш; харин өөрийнхөө жинхэнэ дуу хоолойг сонсож чадах тунгалаг мандал юм.”
              </p>
              <p className="text-[11px] text-[#292B28]/60 leading-relaxed">
                Энэхүү цаасан хэвлэлийн эхийг байгалийн өнгө төрх, уншихад ээлтэй сонгодог хэвлэлийн зай талбайтайгаар бүтээв.
              </p>
            </div>
            <div className="text-[10px] tracking-[0.18em] uppercase text-[#292B28]/45">
              ISSN 2026-001 · УЛААНБААТАР
            </div>
          </div>

          {/* Right Front Cover */}
          <div className="relative min-h-[520px] md:min-h-[760px] bg-[#292B28] text-[#F5F1E9] flex flex-col justify-between p-10 md:p-14">
            <img
              src="/images/mountain-summit-meditation.jpg"
              alt="AURA Дугаар 001 Хавтас"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(41,43,40,0.45) 0%, rgba(41,43,40,0.15) 45%, rgba(41,43,40,0.82) 100%)",
              }}
            />
            <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-[#DCCFBC]">
              <span>ДУГААР 001</span>
              <span>ӨВӨЛ 2026</span>
            </div>

            <div className="relative z-10 text-center my-auto space-y-3">
              <h1 className="font-editorial text-7xl md:text-8xl tracking-[0.22em] font-light">
                AURA
              </h1>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#DCCFBC]">
                ДОТООД СЭРЭХҮЙН УРЛАГ
              </p>
            </div>

            <div className="relative z-10 space-y-2 border-t border-[#F5F1E9]/25 pt-5">
              <p className="font-editorial text-3xl font-light">Дотоод Ертөнц</p>
              <p className="text-xs text-[#F5F1E9]/80">
                Йог · Бясалгал · Далд Ухамсар · Энерги · Цогц Амьдрал
              </p>
            </div>
          </div>
        </section>

        {/* SPREAD 02: EDITOR'S LETTER & TABLE OF CONTENTS */}
        <section className="paper-spread grid grid-cols-1 md:grid-cols-2 bg-[#F5F1E9] shadow-[0_28px_70px_-20px_rgba(41,43,40,0.32)] relative overflow-hidden">
          <div className="hidden md:block absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 pointer-events-none z-20 bg-gradient-to-r from-transparent via-[#292B28]/12 to-transparent" />

          <div className="p-10 md:p-14 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#292B28]/10 min-h-[520px] md:min-h-[760px]">
            <div className="space-y-6">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#B69B68]">
                РЕДАКЦЫН ЗАХИДАЛ
              </p>
              <h2 className="font-editorial text-4xl font-light text-[#292B28] leading-tight">
                Яаралгүй унших орон зай
              </h2>
              <div className="columns-1 sm:columns-2 gap-6 text-[12.5px] leading-[1.85] text-[#292B28]/85 text-justify">
                <p className="editorial-dropcap mb-3">
                  Өнөөгийн мэдээллийн урсгал дунд бид ихэвчлэн гүйлгэж уншаад өнгөрдөг. Харин AURA сэтгүүл нь таныг аяга бүлээн цайгаа дэргэдээ тавиад, хуудас бүрийг тайван эргүүлэн унших цаасан сэтгүүлийн сонгодог хэмнэлд урьж байна.
                </p>
                <p>
                  Энэхүү анхны дугаарт бид йог, бясалгал, далд ухамсар, амьсгал ба Дорно дахины гүн ухааны 15 цогц эсээг шинжлэх ухааны бодит эх сурвалжаас ялган тэмдэглэж бэлтгэлээ.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#292B28]/50 pt-6 hairline-t">
              <span>02</span>
              <span>Д. Энхжин · Ерөнхий редактор</span>
            </div>
          </div>

          <div className="p-10 md:p-14 flex flex-col justify-between bg-[#FFFFFF]/70 min-h-[520px] md:min-h-[760px]">
            <div className="space-y-5">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#34483C] font-semibold">
                АГУУЛГА · ДУГААР 001
              </p>
              <div className="space-y-4">
                {ISSUE_001_SECTIONS.map((sec) => {
                  const secArticles = ALL_ARTICLES.filter(
                    (a) => a.issueSection === sec.slug
                  );
                  return (
                    <div key={sec.slug} className="space-y-1.5 pb-3 hairline-b last:border-b-0">
                      <p className="text-[9.5px] tracking-[0.2em] uppercase text-[#B69B68]">
                        {sec.number} — {sec.titleMn}
                      </p>
                      <ul className="space-y-1">
                        {secArticles.map((a) => (
                          <li key={a.slug} className="flex items-baseline justify-between text-xs text-[#292B28]/85">
                            <a href={`#spread-${a.orderInIssue}`} className="hover:text-[#34483C] hover:underline">
                              <span className="text-[#B69B68] mr-2">
                                {String(a.orderInIssue).padStart(2, "0")}
                              </span>
                              {a.title}
                            </a>
                            <span className="text-[10px] text-[#292B28]/45">
                              {String(a.orderInIssue * 2 + 2).padStart(2, "0")}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#292B28]/50 pt-4 hairline-t">
              <span>ДОТООД ЕРТӨНЦ</span>
              <span>03</span>
            </div>
          </div>
        </section>

        {/* SPREADS 03..17: ALL 15 ARTICLES IN PAPER SPREAD FORMAT */}
        {ALL_ARTICLES.map((article) => {
          const leftPageNum = String(article.orderInIssue * 2 + 2).padStart(2, "0");
          const rightPageNum = String(article.orderInIssue * 2 + 3).padStart(2, "0");
          const firstSection = article.sections[0];
          const secondSection = article.sections[1];

          return (
            <section
              key={article.slug}
              id={`spread-${article.orderInIssue}`}
              className="paper-spread grid grid-cols-1 md:grid-cols-2 bg-[#F5F1E9] shadow-[0_28px_70px_-20px_rgba(41,43,40,0.32)] relative overflow-hidden"
            >
              {/* Center Book Gutter Shadow */}
              <div className="hidden md:block absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 pointer-events-none z-20 bg-gradient-to-r from-transparent via-[#292B28]/12 to-transparent" />

              {/* LEFT PAGE: Full Editorial Photo + Metadata */}
              <div className="p-8 md:p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#292B28]/10 min-h-[520px] md:min-h-[760px] bg-[#F5F1E9]">
                <div className="flex items-center justify-between text-[9.5px] tracking-[0.22em] uppercase text-[#292B28]/50">
                  <span>{article.issueSectionLabel}</span>
                  <span>{article.epistemicLabel}</span>
                </div>

                <div className="my-6 flex-1 flex flex-col justify-center">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#DCCFBC]">
                    <img
                      src={article.heroImage}
                      alt={article.heroAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[10px] text-[#292B28]/55 leading-relaxed">
                    {leftPageNum}–{rightPageNum} · {article.heroAlt}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#292B28]/50 pt-3 hairline-t">
                  <span>{leftPageNum}</span>
                  <span>AURA · ДУГААР 001</span>
                </div>
              </div>

              {/* RIGHT PAGE: Pull Quote + Two-Column Editorial Text + Footnote */}
              <div className="p-8 md:p-12 flex flex-col justify-between min-h-[520px] md:min-h-[760px] bg-[#FFFFFF]/85">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-[9.5px] tracking-[0.22em] uppercase text-[#B69B68]">
                      {article.author.name} · {article.readingTimeMinutes} МИН УНШИХ
                    </p>
                    <h2 className="font-editorial text-3xl md:text-[34px] font-light text-[#292B28] leading-[1.1]">
                      {article.title}
                    </h2>
                  </div>

                  {/* Large Serif Pull Quote inspired by uploaded spread 1 */}
                  <blockquote className="py-3 hairline-t hairline-b">
                    <p className="font-editorial text-xl md:text-2xl font-light text-[#34483C] leading-snug">
                      “{article.pullQuote}”
                    </p>
                  </blockquote>

                  {/* Two-Column Magazine Body Text */}
                  <div className="columns-1 sm:columns-2 gap-6 text-[11.5px] leading-[1.78] text-[#292B28]/88 text-justify space-y-3">
                    <p>
                      <span className="uppercase tracking-[0.1em] font-semibold text-[#34483C] mr-1">
                        {article.titleEn}
                      </span>
                      {article.excerpt}
                    </p>
                    {firstSection && (
                      <p>
                        <strong className="font-medium text-[#292B28]">
                          {firstSection.heading}.{" "}
                        </strong>
                        {firstSection.paragraphs[0]}
                      </p>
                    )}
                    {secondSection && (
                      <p>
                        <strong className="font-medium text-[#292B28]">
                          {secondSection.heading}.{" "}
                        </strong>
                        {secondSection.paragraphs[0]}
                      </p>
                    )}
                  </div>

                  {/* Margin Footnote [1] */}
                  {article.references[0] && (
                    <div className="pt-2 text-[10px] leading-relaxed text-[#292B28]/60 italic">
                      [1] {article.references[0].title} — {article.references[0].source}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#292B28]/50 pt-4 hairline-t">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="text-[#34483C] hover:underline no-print"
                  >
                    Бүрэн эхээр унших →
                  </Link>
                  <span>{rightPageNum}</span>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Print-specific CSS */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 8mm;
          }
          .paper-spread {
            break-after: page;
            page-break-after: always;
            box-shadow: none !important;
            min-height: 185mm !important;
            max-height: 190mm !important;
          }
        }
      `}</style>
    </div>
  );
}
