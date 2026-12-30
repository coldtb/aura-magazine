import React from "react";
import { ALL_ARTICLES } from "@/data/articles";
import { ISSUE_001_SECTIONS } from "@/data/categories";
import { Article } from "@/types/magazine";
import { assetUrl } from "@/lib/paths";

interface MagazineBookletProps {
  profile?: "digital" | "print";
}

const SECTION_OPENERS: Record<
  string,
  {
    number: string;
    titleMn: string;
    titleEn: string;
    subtitle: string;
    image: string;
    bg: string;
    text: string;
  }
> = {
  "section-01-yoga": {
    number: "БҮЛЭГ 01",
    titleMn: "ЙОГ",
    titleEn: "YOGA & EMBODIED PRESENCE",
    subtitle:
      "Хөдөлгөөн бол эцсийн зорилго биш; харин амьсгал болон ухамсрыг нэг цэгт уулзуулах чимээгүй хаалга юм.",
    image: "/images/alpine-yoga-deck.jpg",
    bg: "#34483C",
    text: "#F5F1E9",
  },
  "section-02-meditation": {
    number: "БҮЛЭГ 02",
    titleMn: "БЯСАЛГАЛ",
    titleEn: "MEDITATION & NEUROSCIENCE",
    subtitle:
      "Нам гүм байдал, анхаарлын сүлжээ ба бие оюуныг холбогч амьсгалын шинжлэх ухаан.",
    image: "/images/meditation-sanctuary.jpg",
    bg: "#292B28",
    text: "#F5F1E9",
  },
  "section-03-subconscious": {
    number: "БҮЛЭГ 03",
    titleMn: "ДАЛД УХАМСАР",
    titleEn: "THE SUBCONSCIOUS MIND",
    subtitle:
      "Автомат дадал, сэтгэл хөдлөлийн санамж ба өөрийгөө танин мэдэхүйн сэтгэл зүйн архитектур.",
    image: "/images/misty-pine-morning.jpg",
    bg: "#DCCFBC",
    text: "#292B28",
  },
  "section-04-energy-consciousness": {
    number: "БҮЛЭГ 04",
    titleMn: "ЭНЕРГИ БА УХАМСАР",
    titleEn: "ENERGY & CONSCIOUSNESS",
    subtitle:
      "Эртний Дорно дахины бэлгэдэл ба орчин үеийн ухамсрын шинжлэх ухааны хүндэтгэлт уулзвар.",
    image: "/images/lotus-botanical.jpg",
    bg: "#34483C",
    text: "#F5F1E9",
  },
  "section-05-holistic-living": {
    number: "БҮЛЭГ 05",
    titleMn: "ЦОГЦ АМЬДРАЛ",
    titleEn: "HOLISTIC LIVING",
    subtitle:
      "Өглөөний нам гүм, байгалийн хэмнэл, нойр ба зорилготой оршихуйн энгийн гоо зүй.",
    image: "/images/singing-bowl-resonance.jpg",
    bg: "#292B28",
    text: "#F5F1E9",
  },
};

function RunningHeader({
  left,
  right,
  dark = false,
}: {
  left: string;
  right: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between text-[7.5pt] tracking-[0.22em] uppercase pb-2.5 border-b ${
        dark
          ? "text-[#F5F1E9]/65 border-[#F5F1E9]/20"
          : "text-[#292B28]/55 border-[#292B28]/15"
      }`}
    >
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

function RunningFooter({
  pageNumber,
  label = "AURA · ДУГААР 001",
  dark = false,
}: {
  pageNumber: number;
  label?: string;
  dark?: boolean;
}) {
  const num = String(pageNumber).padStart(2, "0");
  const isEven = pageNumber % 2 === 0;
  return (
    <div
      className={`flex items-center justify-between text-[7.5pt] tracking-[0.2em] uppercase pt-2.5 border-t ${
        dark
          ? "text-[#F5F1E9]/60 border-[#F5F1E9]/20"
          : "text-[#292B28]/50 border-[#292B28]/15"
      }`}
    >
      <span>{isEven ? num : label}</span>
      <span>{isEven ? label : num}</span>
    </div>
  );
}

export function MagazineBooklet({ profile = "digital" }: MagazineBookletProps) {
  // Build deterministic page map for TOC
  // 1: Cover, 2: Inside Cover, 3: Editor's Letter, 4: TOC, 5: Epistemic Guide
  let currentPage = 6;
  const sectionStartPages: Record<string, number> = {};
  const articleStartPages: Record<string, number> = {};

  for (const sec of ISSUE_001_SECTIONS) {
    sectionStartPages[sec.slug] = currentPage;
    currentPage += 1; // Section opener page
    const secArticles = ALL_ARTICLES.filter((a) => a.issueSection === sec.slug);
    for (const art of secArticles) {
      articleStartPages[art.slug] = currentPage;
      currentPage += 2; // 2 pages per article
    }
    if (
      sec.slug === "section-01-yoga" ||
      sec.slug === "section-03-subconscious" ||
      sec.slug === "section-05-holistic-living"
    ) {
      currentPage += 1; // Visual pause page
    }
  }
  const bibPage = currentPage;
  const contributorsPage = currentPage + 1;
  const backCoverPage = currentPage + 2;

  return (
    <div
      className={`magazine-root ${
        profile === "print" ? "profile-print" : "profile-digital"
      }`}
    >
      {/* PAGE 01: PREMIUM COVER */}
      <section className="mag-page relative bg-[#292B28] text-[#F5F1E9] overflow-hidden flex flex-col justify-between p-[18mm]">
        <img
          src={assetUrl("/images/mountain-dawn-hero.jpg")}
          alt="AURA Дугаар 001 Хавтас"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(25,28,26,0.52) 0%, rgba(25,28,26,0.12) 45%, rgba(25,28,26,0.84) 100%)",
          }}
        />

        {/* Masthead */}
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between text-[8.5pt] tracking-[0.28em] uppercase text-[#DCCFBC]">
            <span>ISSUE 001 · ДУГААР 001</span>
            <span>WINTER 2026 · ӨВӨЛ</span>
          </div>
          <h1 className="font-editorial text-[68pt] leading-none tracking-[0.22em] font-light text-center pt-4">
            AURA
          </h1>
          <p className="text-center text-[9pt] tracking-[0.34em] uppercase text-[#DCCFBC]">
            THE ART OF INNER AWAKENING · ДОТООД СЭРЭХҮЙН УРЛАГ
          </p>
        </div>

        {/* Cover Lines & Main Title */}
        <div className="relative z-10 grid grid-cols-12 gap-6 items-end pb-2">
          <div className="col-span-7 space-y-3">
            <p className="text-[8.5pt] tracking-[0.24em] uppercase text-[#B69B68]">
              АНХНЫ БҮРЭН ХЭВЛЭЛ
            </p>
            <h2 className="font-editorial text-[38pt] leading-[1.02] font-light">
              Дотоод Ертөнц
            </h2>
            <p className="text-[10pt] leading-[1.6] text-[#F5F1E9]/85 max-w-[90mm]">
              Хүний ухамсар, амин эрчим, ухамсарт хөдөлгөөн ба нам гүм байдлын уялдааг нээн судлах 15 эсээ.
            </p>
          </div>
          <div className="col-span-5 text-right space-y-2.5 border-l border-[#F5F1E9]/25 pl-4 text-[8.5pt] leading-[1.5] text-[#F5F1E9]/90">
            <p className="font-editorial italic text-[11pt] text-[#DCCFBC]">
              Йог бол зүгээр нэг хөдөлгөөн биш
            </p>
            <p className="font-editorial italic text-[11pt] text-[#DCCFBC]">
              Бясалгал ба хувьсан өөрчлөгдөх тархи
            </p>
            <p className="font-editorial italic text-[11pt] text-[#DCCFBC]">
              Далд ухамсрын архитектур
            </p>
            <p className="font-editorial italic text-[11pt] text-[#DCCFBC]">
              Энерги, Чакра ба Орчин үеийн шинжлэх ухаан
            </p>
          </div>
        </div>
      </section>

      {/* PAGE 02: INSIDE COVER & COLOPHON */}
      <section className="mag-page bg-[#F5F1E9] text-[#292B28] p-[20mm] flex flex-col justify-between">
        <RunningHeader left="AURA" right="ДОТООД СЭРЭХҮЙН УРЛАГ" />
        <div className="my-auto max-w-[115mm] mx-auto text-center space-y-8">
          <p className="text-[8pt] tracking-[0.26em] uppercase text-[#B69B68]">
            ХЭВЛЭЛИЙН ТОДОРХОЙЛОЛТ · COLOPHON
          </p>
          <blockquote className="font-editorial italic text-[22pt] leading-[1.35] text-[#34483C]">
            “Нам гүм байдал гэдэг нь дуу чимээгүй хоосон орон зай биш; харин өөрийнхөө жинхэнэ дуу хоолойг сонсож чадах тунгалаг мандал юм.”
          </blockquote>
          <div className="w-12 h-[1px] bg-[#B69B68] mx-auto" />
          <div className="text-[8.5pt] leading-[1.8] text-[#292B28]/70 space-y-2">
            <p>
              <strong>AURA Сэтгүүл</strong> — Дугаар 001: Дотоод Ертөнц (Өвөл 2026)
            </p>
            <p>
              Ерөнхий редактор: Д. Энхжин · Мэдрэлийн шинжлэх ухаан: Б. Тэмүүлэн ·
              Йог ба хөдөлгөөн: Ц. Номин · Дорно дахины гүн ухаан: О. Мөнх-Оргил ·
              Амьсгал ба амьдралын хэв маяг: Г. Саруул
            </p>
            <p>
              Үсгийн фонт: Noto Serif & Noto Sans (Монгол кирилл бүрэн дэмжлэгтэй)
            </p>
            <p>Улаанбаатар хот · Олон улсын дижитал болон хэвлэлийн хувилбар</p>
          </div>
        </div>
        <RunningFooter pageNumber={2} />
      </section>

      {/* PAGE 03: EDITOR'S LETTER */}
      <section className="mag-page bg-[#F5F1E9] text-[#292B28] p-[20mm] flex flex-col justify-between">
        <RunningHeader left="РЕДАКЦЫН ЗАХИДАЛ" right="ДУГААР 001" />
        <div className="my-auto space-y-6">
          <div className="space-y-2">
            <p className="text-[8pt] tracking-[0.24em] uppercase text-[#B69B68]">
              ӨМНӨХ ҮГ · EDITOR’S LETTER
            </p>
            <h2 className="font-editorial text-[28pt] font-light leading-[1.12] text-[#292B28]">
              Яаралгүй унших орон зай
            </h2>
          </div>

          <div className="columns-2 gap-[9mm] text-[9.5pt] leading-[1.78] text-[#292B28]/88 text-justify space-y-3">
            <p className="editorial-dropcap">
              Орчин үеийн дижитал орчин бидний анхаарлыг хэдхэн секундийн жижиг хэсгүүдэд хувааж, бодох, эргэцүүлэх гүн гүнзгий орон зайг улам хумьж байна. Бид өдөр бүр мянга мянган мэдээлэл гүйлгэж хардаг ч түүний хэд нь бидний дотоод ертөнцөд жинхэнэ утга учир үлдээдэг билээ?
            </p>
            <p>
              AURA сэтгүүлийн анхны дугаар болох “Дотоод Ертөнц” нь яг энэ хэрэгцээнээс төрсөн юм. Бид хурдан зөвлөгөө, хоосон уриа эсвэл баталгаагүй эрүүл мэндийн амлалт өгөхийг хүссэнгүй. Харин таныг аяга бүлээн цайгаа дэргэдээ тавиад, хүний оюун ухаан, бие махбод, амьсгал болон эртний гүн ухааны уялдааг тайван эргэцүүлэн унших сонгодог сэтгүүлийн хэмнэлд урьж байна.
            </p>
            <p>
              Энэхүү дугаарын хуудас бүрд бид шинжлэх ухааны бодит нотолгоог (нейропластик чанар, вегетатив мэдрэлийн систем, когнитив сэтгэл судлал) олон мянган жилийн түүхтэй Дорно дахины гүн ухаан, уламжлалт бэлгэдэлтэй хольж хутгалгүйгээр, тус бүрийнх нь үнэ цэнийг хүндэтгэн ялгаж бичлээ.
            </p>
            <p>
              Уншигч танд энэ 15 эсээ нь өөрийгөө илүү зөөлнөөр ажиглах, өдөр тутмын амьдралдаа жижиг боловч утга төгөлдөр зогсолт бий болгох чимээгүй хамтрагч болно гэж найдаж байна.
            </p>
          </div>

          <div className="pt-4 border-t border-[#292B28]/15 flex items-center justify-between text-[9pt]">
            <div>
              <p className="font-editorial italic text-[14pt] text-[#34483C]">Д. Энхжин</p>
              <p className="text-[7.5pt] tracking-[0.16em] uppercase text-[#292B28]/60">
                AURA Сэтгүүлийн Ерөнхий Редактор
              </p>
            </div>
            <span className="text-[8pt] text-[#292B28]/50">Улаанбаатар, 2026 оны өвөл</span>
          </div>
        </div>
        <RunningFooter pageNumber={3} />
      </section>

      {/* PAGE 04: TABLE OF CONTENTS */}
      <section className="mag-page bg-[#FFFFFF] text-[#292B28] p-[20mm] flex flex-col justify-between">
        <RunningHeader left="АГУУЛГА · CONTENTS" right="ДУГААР 001" />
        <div className="my-auto space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#292B28]/20 pb-3">
            <h2 className="font-editorial text-[26pt] font-light">Дотоод Ертөнц</h2>
            <span className="text-[8pt] tracking-[0.2em] uppercase text-[#B69B68]">
              15 ЭСЭЭ · 46 ХУУДАС
            </span>
          </div>

          <div className="space-y-4">
            {ISSUE_001_SECTIONS.map((sec) => {
              const secArticles = ALL_ARTICLES.filter(
                (a) => a.issueSection === sec.slug
              );
              return (
                <div key={sec.slug} className="space-y-1.5 pb-2.5 border-b border-[#292B28]/10">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[8pt] tracking-[0.2em] uppercase text-[#34483C] font-semibold">
                      {sec.number} — {sec.titleMn}
                    </p>
                    <span className="text-[8pt] text-[#B69B68]">
                      Х. {String(sectionStartPages[sec.slug]).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {secArticles.map((art) => (
                      <div
                        key={art.slug}
                        className="flex items-baseline justify-between gap-4 text-[9pt]"
                      >
                        <span className="text-[#292B28]/90">
                          <span className="text-[#B69B68] text-[8pt] mr-2">
                            {String(art.orderInIssue).padStart(2, "0")}
                          </span>
                          {art.title}
                        </span>
                        <span className="text-[8pt] text-[#292B28]/50 shrink-0">
                          {String(articleStartPages[art.slug]).padStart(2, "0")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="grid grid-cols-2 gap-4 pt-1 text-[8.5pt] text-[#292B28]/75">
              <div className="flex justify-between">
                <span>Шинжлэх ухаан ба Уламжлалын зааг</span>
                <span>05</span>
              </div>
              <div className="flex justify-between">
                <span>Ном зүй ба Эх сурвалж</span>
                <span>{bibPage}</span>
              </div>
              <div className="flex justify-between">
                <span>Редакцын баг ба Зохиогчид</span>
                <span>{contributorsPage}</span>
              </div>
              <div className="flex justify-between">
                <span>Төгсгөлийн хуудас</span>
                <span>{backCoverPage}</span>
              </div>
            </div>
          </div>
        </div>
        <RunningFooter pageNumber={4} />
      </section>

      {/* PAGE 05: EPISTEMIC INTEGRITY & EDITORIAL STANDARD */}
      <section className="mag-page bg-[#F5F1E9] text-[#292B28] p-[20mm] flex flex-col justify-between">
        <RunningHeader left="РЕДАКЦЫН ЗАРЧИМ" right="CREDIBILITY" />
        <div className="my-auto space-y-6">
          <div className="space-y-2">
            <p className="text-[8pt] tracking-[0.22em] uppercase text-[#B69B68]">
              МЭДЛЭГИЙН ХАРИУЦЛАГА · EDITORIAL STANDARD
            </p>
            <h2 className="font-editorial text-[24pt] font-light leading-tight">
              Шинжлэх ухаан ба Уламжлалыг ялган таних нь
            </h2>
            <p className="text-[9.5pt] leading-[1.7] text-[#292B28]/75">
              AURA сэтгүүл нь эрүүл мэнд, сэтгэл судлал, гүн ухааны сэдвээр бичихдээ уншигчийг төөрөгдүүлэхгүйн тулд эх сурвалжийн төрлийг дараах дөрвөн ангиллаар тодорхой тэмдэглэдэг.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="p-5 bg-[#FFFFFF] border border-[#292B28]/12 space-y-2">
              <p className="text-[8pt] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
                01 · Шинжлэх ухааны нотолгоо
              </p>
              <p className="text-[8.8pt] leading-[1.68] text-[#292B28]/80">
                Хянан магадлагдсан судалгаа (NIH, Nature, APA, Stanford Medicine)-аар батлагдсан нейробиологи, физиологийн баримтууд.
              </p>
            </div>
            <div className="p-5 bg-[#FFFFFF] border border-[#292B28]/12 space-y-2">
              <p className="text-[8pt] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
                02 · Уламжлалт гүн ухаан
              </p>
              <p className="text-[8.8pt] leading-[1.68] text-[#292B28]/80">
                Патанжали, Тантра, Буддизм болон Өрнийн сонгодог сэтгэлгээний түүхэн уламжлал.
              </p>
            </div>
            <div className="p-5 bg-[#FFFFFF] border border-[#292B28]/12 space-y-2">
              <p className="text-[8pt] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
                03 · Оюун санааны тайлбар
              </p>
              <p className="text-[8.8pt] leading-[1.68] text-[#292B28]/80">
                Прана, Ци, Чакра зэрэг соёл, бэлгэдлийн ойлголтуудыг физик хэмжилт мэтээр бус уламжлалт утгаар нь танилцуулна.
              </p>
            </div>
            <div className="p-5 bg-[#FFFFFF] border border-[#292B28]/12 space-y-2">
              <p className="text-[8pt] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
                04 · Хувийн дадал ба туршлага
              </p>
              <p className="text-[8.8pt] leading-[1.68] text-[#292B28]/80">
                Өдөр тутмын анхаарал, тайвшралын дасгалууд нь боловсролын зорилготой бөгөөд эмчийн эмчилгээг орлохгүй.
              </p>
            </div>
          </div>
        </div>
        <RunningFooter pageNumber={5} />
      </section>

      {/* SECTIONS & ARTICLES */}
      {ISSUE_001_SECTIONS.map((sec) => {
        const opener = SECTION_OPENERS[sec.slug];
        const secArticles = ALL_ARTICLES.filter((a) => a.issueSection === sec.slug);
        const secPage = sectionStartPages[sec.slug];

        return (
          <React.Fragment key={sec.slug}>
            {/* SECTION OPENER PAGE */}
            <section
              className="mag-page p-[20mm] flex flex-col justify-between relative overflow-hidden"
              style={{ backgroundColor: opener.bg, color: opener.text }}
            >
              <RunningHeader
                left={opener.number}
                right={opener.titleEn}
                dark={opener.text === "#F5F1E9"}
              />

              <div className="grid grid-cols-12 gap-8 items-center my-auto">
                <div className="col-span-6 space-y-5">
                  <p className="text-[8.5pt] tracking-[0.26em] uppercase text-[#B69B68]">
                    {opener.number}
                  </p>
                  <h2 className="font-editorial text-[40pt] font-light leading-[1.05]">
                    {opener.titleMn}
                  </h2>
                  <div className="w-12 h-[1px] bg-[#B69B68]" />
                  <p className="text-[10pt] leading-[1.7] opacity-85">
                    {opener.subtitle}
                  </p>
                  <div className="pt-4 space-y-1.5 text-[8.5pt] opacity-75">
                    {secArticles.map((a) => (
                      <p key={a.slug}>
                        {String(a.orderInIssue).padStart(2, "0")} · {a.title}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="col-span-6">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={assetUrl(opener.image)}
                      alt={opener.titleMn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <RunningFooter
                pageNumber={secPage}
                dark={opener.text === "#F5F1E9"}
              />
            </section>

            {/* 2 PAGES PER ARTICLE WITH VARIED COMPOSITIONS */}
            {secArticles.map((article) => {
              const p1 = articleStartPages[article.slug];
              const p2 = p1 + 1;
              return (
                <ArticlePages
                  key={article.slug}
                  article={article}
                  page1={p1}
                  page2={p2}
                />
              );
            })}

            {/* VISUAL PAUSE PAGES */}
            {sec.slug === "section-01-yoga" && (
              <VisualPausePage
                pageNumber={secPage + 1 + secArticles.length * 2}
                image={assetUrl("/images/terrace-morning-light.jpg")}
                quote="Хөдөлгөөн бүр амьсгалтай ууссан тэр мөчид бие махбод ч бас чимээгүй бодол болж хувирдаг."
                caption="Өглөөний гэрэл ба тайван орон зай · Бүлэг 01"
              />
            )}
            {sec.slug === "section-03-subconscious" && (
              <VisualPausePage
                pageNumber={secPage + 1 + secArticles.length * 2}
                image={assetUrl("/images/zen-garden-stones.jpg")}
                quote="Өдөөгч болон хариу үйлдлийн хооронд орон зай бий. Чухам тэр орон зайд л бидний сонгох эрх чөлөө оршдог."
                caption="Элс болон чулуун тэгш хэм · Бүлэг 03"
              />
            )}
            {sec.slug === "section-05-holistic-living" && (
              <VisualPausePage
                pageNumber={secPage + 1 + secArticles.length * 2}
                image={assetUrl("/images/tea-ceremony-stillness.jpg")}
                quote="Бид өдрүүдээ хэрхэн өнгөрөөж байна, яг тийм л амьдралыг бүтээж байдаг."
                caption="Энгийн зан үйлийн гоо зүй · Бүлэг 05"
              />
            )}
          </React.Fragment>
        );
      })}

      {/* CLOSING: BIBLIOGRAPHY */}
      <section className="mag-page bg-[#F5F1E9] text-[#292B28] p-[20mm] flex flex-col justify-between">
        <RunningHeader left="НОМ ЗҮЙ БА ЭХ СУРВАЛЖ" right="BIBLIOGRAPHY" />
        <div className="my-auto space-y-5">
          <div className="space-y-1.5">
            <p className="text-[8pt] tracking-[0.22em] uppercase text-[#B69B68]">
              ШИНЖЛЭХ УХААН БА ГҮН УХААНЫ ЭХ СУРВАЛЖ
            </p>
            <h2 className="font-editorial text-[24pt] font-light">
              Лавлагаа ба Ном зүй
            </h2>
          </div>

          <div className="columns-2 gap-[8mm] space-y-2.5 text-[7.8pt] leading-[1.55] text-[#292B28]/80">
            {ALL_ARTICLES.map((art) =>
              art.references.map((ref, idx) => (
                <div key={`${art.slug}-${idx}`} className="break-inside-avoid pb-1.5">
                  <p className="font-medium text-[#292B28]">
                    [{String(art.orderInIssue).padStart(2, "0")}.{idx + 1}] {ref.title}
                  </p>
                  <p className="text-[#34483C]">{ref.source}</p>
                  <p className="text-[7pt] text-[#292B28]/55 break-all">{ref.url}</p>
                </div>
              ))
            )}
          </div>
        </div>
        <RunningFooter pageNumber={bibPage} />
      </section>

      {/* CLOSING: CONTRIBUTORS */}
      <section className="mag-page bg-[#FFFFFF] text-[#292B28] p-[20mm] flex flex-col justify-between">
        <RunningHeader left="РЕДАКЦЫН БАГ" right="CONTRIBUTORS" />
        <div className="my-auto space-y-6">
          <div className="space-y-1.5">
            <p className="text-[8pt] tracking-[0.22em] uppercase text-[#B69B68]">
              ДУГААР 001 БҮТЭЭГЧИД
            </p>
            <h2 className="font-editorial text-[26pt] font-light">
              Зохиогчид ба Редакц
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              {
                name: "Д. Энхжин",
                role: "Ерөнхий редактор & Бясалгал судлал",
                bio: "Ухамсарт анхаарал, сэтгэл зүйн тэнцвэр болон орчин үеийн уншлагын соёлыг хослуулан бичдэг.",
              },
              {
                name: "Б. Тэмүүлэн",
                role: "Мэдрэлийн шинжлэх ухаан & Сэтгэл судлал",
                bio: "Нейропластик чанар, танин мэдэхүйн сэтгэл судлал болон стрессийн биологийн судалгааг тайлбарладаг.",
              },
              {
                name: "Ц. Номин",
                role: "Йог & Хөдөлгөөний судлаач",
                bio: "Асана дадлын анатоми, ухамсарт хөдөлгөөн болон тогтвортой дадал төлөвшүүлэх чиглэлээр мэргэшсэн.",
              },
              {
                name: "О. Мөнх-Оргил",
                role: "Дорно дахины гүн ухаан судлаач",
                bio: "Санскрит болон Дорно дахины сонгодог эх сурвалжуудын түүхэн утгыг орчин үеийн уншигчдад хүргэдэг.",
              },
              {
                name: "Г. Саруул",
                role: "Амьсгал & Амьдралын хэв маяг",
                bio: "Вегетатив мэдрэлийн системийн зохицуулалт, байгальтай ойр амьдрах хэв маяг ба нойрны чанарыг судалдаг.",
              },
            ].map((m) => (
              <div key={m.name} className="p-4 bg-[#F5F1E9] border border-[#292B28]/12 space-y-1.5">
                <h3 className="font-editorial text-[16pt] text-[#292B28]">{m.name}</h3>
                <p className="text-[7.5pt] tracking-[0.14em] uppercase text-[#34483C]">
                  {m.role}
                </p>
                <p className="text-[8.5pt] leading-[1.6] text-[#292B28]/75">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
        <RunningFooter pageNumber={contributorsPage} />
      </section>

      {/* CLOSING: BACK COVER */}
      <section className="mag-page bg-[#34483C] text-[#F5F1E9] p-[22mm] flex flex-col justify-between text-center">
        <div className="text-[8pt] tracking-[0.26em] uppercase text-[#DCCFBC]/75">
          AURA · ISSUE 001 · THE INNER UNIVERSE
        </div>
        <div className="my-auto space-y-5">
          <p className="font-editorial text-[42pt] tracking-[0.22em] font-light">
            AURA
          </p>
          <p className="text-[8.5pt] tracking-[0.28em] uppercase text-[#B69B68]">
            THE ART OF INNER AWAKENING
          </p>
          <div className="w-10 h-[1px] bg-[#DCCFBC]/40 mx-auto" />
          <p className="font-editorial italic text-[14pt] text-[#DCCFBC]/90 max-w-[95mm] mx-auto">
            “Өөрийгөө танин мэдэх аялал гаднаас бус, яг одоогийн амьсгалаас эхэлдэг.”
          </p>
        </div>
        <div className="text-[7.5pt] tracking-[0.2em] uppercase text-[#DCCFBC]/60">
          © 2026 AURA MAGAZINE · УЛААНБААТАР · EDITORIAL@AURA-MAGAZINE.MN
        </div>
      </section>
    </div>
  );
}

function VisualPausePage({
  pageNumber,
  image,
  quote,
  caption,
}: {
  pageNumber: number;
  image: string;
  quote: string;
  caption: string;
}) {
  return (
    <section className="mag-page bg-[#F5F1E9] text-[#292B28] p-[20mm] flex flex-col justify-between">
      <RunningHeader left="ХЭВЛЭЛИЙН ЗАВСАР" right="VISUAL PAUSE" />
      <div className="my-auto space-y-7">
        <div className="aspect-[16/11] w-full overflow-hidden bg-[#DCCFBC]">
          <img src={image} alt={caption} className="w-full h-full object-cover" />
        </div>
        <blockquote className="font-editorial italic text-[20pt] leading-[1.32] text-[#34483C] max-w-[140mm]">
          “{quote}”
        </blockquote>
        <p className="text-[7.5pt] tracking-[0.18em] uppercase text-[#292B28]/50">
          {caption}
        </p>
      </div>
      <RunningFooter pageNumber={pageNumber} />
    </section>
  );
}

function ArticlePages({
  article,
  page1,
  page2,
}: {
  article: Article;
  page1: number;
  page2: number;
}) {
  const variant = article.orderInIssue % 3;
  const sec0 = article.sections[0];
  const restSections = article.sections.slice(1);

  return (
    <>
      {/* ARTICLE PAGE 1: VARIED OPENER COMPOSITION */}
      <section className="mag-page bg-[#F5F1E9] text-[#292B28] p-[19mm] flex flex-col justify-between">
        <RunningHeader
          left={article.issueSectionLabel}
          right={`${String(article.orderInIssue).padStart(2, "0")} · ${article.epistemicLabel}`}
        />

        {variant === 0 && (
          <div className="my-auto space-y-5">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#DCCFBC]">
              <img
                src={assetUrl(article.heroImage)}
                alt={article.heroAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <p className="text-[7.5pt] tracking-[0.2em] uppercase text-[#B69B68]">
                {article.author.name} · {article.readingTimeMinutes} МИН УНШИХ
              </p>
              <h2 className="font-editorial text-[26pt] font-light leading-[1.1] text-[#292B28]">
                {article.title}
              </h2>
              <p className="text-[9.5pt] leading-[1.6] text-[#292B28]/75">
                {article.subtitle}
              </p>
            </div>
            <div className="columns-2 gap-[8mm] text-[8.8pt] leading-[1.68] text-[#292B28]/88 text-justify">
              <p className="editorial-dropcap mb-2">{article.excerpt}</p>
              {sec0 && (
                <p>
                  <strong className="font-semibold text-[#34483C]">
                    {sec0.heading}.{" "}
                  </strong>
                  {sec0.paragraphs[0]}
                </p>
              )}
            </div>
          </div>
        )}

        {variant === 1 && (
          <div className="my-auto grid grid-cols-12 gap-7 items-stretch">
            <div className="col-span-5 flex flex-col justify-between space-y-3">
              <div className="flex-1 overflow-hidden bg-[#DCCFBC]">
                <img
                  src={assetUrl(article.heroImage)}
                  alt={article.heroAlt}
                  className="w-full h-full object-cover min-h-[155mm]"
                />
              </div>
              <p className="text-[7.5pt] text-[#292B28]/55 leading-snug">
                {article.heroAlt}
              </p>
            </div>
            <div className="col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <p className="text-[7.5pt] tracking-[0.2em] uppercase text-[#B69B68]">
                  {article.author.name} · {article.readingTimeMinutes} МИН УНШИХ
                </p>
                <h2 className="font-editorial text-[25pt] font-light leading-[1.1]">
                  {article.title}
                </h2>
                <p className="text-[9pt] leading-[1.58] text-[#292B28]/75">
                  {article.subtitle}
                </p>
              </div>
              <blockquote className="py-3 border-y border-[#292B28]/15">
                <p className="font-editorial italic text-[14pt] leading-[1.35] text-[#34483C]">
                  “{article.pullQuote}”
                </p>
              </blockquote>
              <div className="text-[8.8pt] leading-[1.7] text-[#292B28]/88 text-justify space-y-2.5">
                <p className="editorial-dropcap">{article.excerpt}</p>
                {sec0 && (
                  <p>
                    <strong className="font-semibold text-[#34483C]">
                      {sec0.heading}.{" "}
                    </strong>
                    {sec0.paragraphs[0]}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {variant === 2 && (
          <div className="my-auto space-y-5">
            <div className="space-y-2.5 border-b border-[#292B28]/15 pb-4">
              <p className="text-[7.5pt] tracking-[0.2em] uppercase text-[#B69B68]">
                {article.author.name} · {article.author.role} ·{" "}
                {article.readingTimeMinutes} МИН УНШИХ
              </p>
              <h2 className="font-editorial text-[28pt] font-light leading-[1.08]">
                {article.title}
              </h2>
              <p className="font-editorial italic text-[13pt] text-[#34483C] leading-snug">
                {article.subtitle}
              </p>
            </div>
            <div className="columns-2 gap-[8mm] text-[8.8pt] leading-[1.68] text-[#292B28]/88 text-justify">
              <p className="editorial-dropcap mb-2">{article.excerpt}</p>
              {sec0 && (
                <p>
                  <strong className="font-semibold text-[#34483C]">
                    {sec0.heading}.{" "}
                  </strong>
                  {sec0.paragraphs[0]}
                </p>
              )}
            </div>
            <div className="aspect-[16/8.5] w-full overflow-hidden bg-[#DCCFBC]">
              <img
                src={assetUrl(article.heroImage)}
                alt={article.heroAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        <RunningFooter pageNumber={page1} />
      </section>

      {/* ARTICLE PAGE 2: READING SPREAD + REFLECTION + REFERENCES */}
      <section className="mag-page bg-[#FFFFFF] text-[#292B28] p-[19mm] flex flex-col justify-between">
        <RunningHeader left={article.title} right={article.issueSectionLabel} />

        <div className="my-auto space-y-5">
          {variant !== 1 && (
            <blockquote className="py-3 px-4 bg-[#F5F1E9] border-l-2 border-[#34483C]">
              <p className="font-editorial italic text-[14.5pt] leading-[1.35] text-[#34483C]">
                “{article.pullQuote}”
              </p>
            </blockquote>
          )}

          <div className="columns-2 gap-[8mm] text-[8.7pt] leading-[1.68] text-[#292B28]/88 text-justify space-y-3">
            {sec0 && sec0.paragraphs[1] && <p>{sec0.paragraphs[1]}</p>}
            {restSections.map((sec) => (
              <div key={sec.id} className="space-y-1.5 break-inside-avoid-column">
                <h3 className="font-editorial text-[13pt] text-[#34483C] leading-snug pt-1">
                  {sec.heading}
                </h3>
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ))}
          </div>

          {article.reflection && (
            <div className="p-4 bg-[#34483C] text-[#F5F1E9] space-y-1.5">
              <div className="flex items-center justify-between text-[7pt] tracking-[0.2em] uppercase text-[#DCCFBC]">
                <span>ЭРГЭЦҮҮЛЭХ ДАСГАЛ</span>
                <span>{article.reflection.duration}</span>
              </div>
              <p className="font-editorial text-[13pt] font-light">
                {article.reflection.title}
              </p>
              <ol className="text-[8pt] leading-[1.55] text-[#F5F1E9]/90 list-decimal list-inside space-y-0.5">
                {article.reflection.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            </div>
          )}

          {article.references.length > 0 && (
            <div className="pt-2 border-t border-[#292B28]/12 text-[7.5pt] text-[#292B28]/65 space-y-0.5">
              {article.references.map((ref, i) => (
                <p key={i}>
                  [{i + 1}] {ref.title} — {ref.source}
                </p>
              ))}
            </div>
          )}
        </div>

        <RunningFooter pageNumber={page2} />
      </section>
    </>
  );
}
