import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "AURA-гийн тухай",
  description:
    "AURA сэтгүүлийн эрхэм зорилго, редакцын ёс зүй, шинжлэх ухааны хариуцлага болон редакцын баг.",
};

const EDITORIAL_TEAM = [
  {
    name: "Д. Энхжин",
    role: "Ерөнхий редактор & Бясалгал судлал",
    bio: "Ухамсарт анхаарал, сэтгэл зүйн тэнцвэр болон орчин үеийн уншлагын соёлыг хослуулан нийтлэл бичдэг.",
  },
  {
    name: "Б. Тэмүүлэн",
    role: "Мэдрэлийн шинжлэх ухаан & Сэтгэл судлалын редактор",
    bio: "Нейропластик чанар, танин мэдэхүйн сэтгэл судлал болон стрессийн биологийн судалгааг энгийн хэлээр тайлбарладаг.",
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
    role: "Амьсгал & Амьдралын хэв маягийн нийтлэлч",
    bio: "Вегетатив мэдрэлийн системийн зохицуулалт, байгальтай ойр амьдрах хэв маяг ба нойрны чанарыг судалдаг.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-10 py-16 md:py-24 space-y-20">
      {/* Intro */}
      <section className="max-w-3xl space-y-6">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
          Брэндийн тунхаг · Editorial Manifesto
        </p>
        <h1 className="font-editorial text-4xl md:text-6xl font-light text-[#292B28] leading-[1.08]">
          AURA — Дотоод Сэрэхүйн Урлаг
        </h1>
        <p className="editorial-dropcap text-base md:text-lg leading-[1.85] text-[#292B28]/85">
          AURA нь хэт хурдтай, дуу чимээ ихтэй дижитал орчинд хүний дотоод ертөнц, сэтгэлийн тэнцвэр, ухамсарт хөдөлгөөн ба гүн ухааны сэдвүүдийг гоо зүй болон оюуны хариуцлагатайгаар хүргэх зорилготой олон улсын жишигт нийцсэн дижитал сэтгүүл юм.
        </p>
      </section>

      {/* Editorial Accuracy & Responsibility */}
      <section className="p-8 md:p-12 bg-[#FFFFFF] hairline-all space-y-6">
        <div className="flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-[#34483C] font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Редакцын баталгаа ба Хариуцлагын зарчим</span>
        </div>
        <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#292B28]">
          Шинжлэх ухаан ба Уламжлалыг ялган таних нь
        </h2>
        <p className="text-sm md:text-base text-[#292B28]/80 leading-relaxed">
          Бид эрүүл мэнд, оюун санааны сэдвээр бичихдээ уншигчдаа төөрөгдүүлэхгүй байх үүднээс бүх нийтлэлээ дараах дөрвөн ангилалд тодорхой ялгаж тэмдэглэдэг:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-5 bg-[#F5F1E9] space-y-2">
            <h3 className="text-xs tracking-[0.16em] uppercase text-[#34483C] font-semibold">
              А. Шинжлэх ухааны нотолгоо
            </h3>
            <p className="text-sm text-[#292B28]/75 leading-relaxed">
              Хянан магадлагдсан судалгаа (PubMed, NIH/NCCIH, Nature, APA)-аар батлагдсан мэдрэлийн шинжлэх ухаан, физиологийн баримтууд.
            </p>
          </div>
          <div className="p-5 bg-[#F5F1E9] space-y-2">
            <h3 className="text-xs tracking-[0.16em] uppercase text-[#34483C] font-semibold">
              Б. Уламжлалт гүн ухаан
            </h3>
            <p className="text-sm text-[#292B28]/75 leading-relaxed">
              Патанжали, Буддизм, Таоизм зэрэг Дорно ба Өрнийн сонгодог сэтгэлгээний түүхэн уламжлал.
            </p>
          </div>
          <div className="p-5 bg-[#F5F1E9] space-y-2">
            <h3 className="text-xs tracking-[0.16em] uppercase text-[#34483C] font-semibold">
              В. Оюун санааны тайлбар
            </h3>
            <p className="text-sm text-[#292B28]/75 leading-relaxed">
              Чакра, Прана, Ци зэрэг бэлгэдэл ба уламжлалт ойлголтуудыг анатомийн болон физикийн баталгаатай баримтаас ялгаж танилцуулна.
            </p>
          </div>
          <div className="p-5 bg-[#F5F1E9] space-y-2">
            <h3 className="text-xs tracking-[0.16em] uppercase text-[#34483C] font-semibold">
              Г. Хувийн дадал ба туршлага
            </h3>
            <p className="text-sm text-[#292B28]/75 leading-relaxed">
              Өдөр тутмын тайвшрал, анхаарал төвлөрлийн дасгалууд бөгөөд ямар ч тохиолдолд эмчийн оношилгоо, эмчилгээг орлохгүй.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Team */}
      <section id="editorial-team" className="scroll-mt-28 space-y-8">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68] mb-2">
            Бүтээгчид
          </p>
          <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#292B28]">
            Редакцын баг
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EDITORIAL_TEAM.map((member) => (
            <div key={member.name} className="p-6 hairline-all bg-[#F5F1E9] space-y-3">
              <h3 className="font-editorial text-2xl text-[#292B28]">{member.name}</h3>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#34483C]">
                {member.role}
              </p>
              <p className="text-sm text-[#292B28]/75 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-28 pt-10 hairline-t grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
            Холбоо барих
          </p>
          <h2 className="font-editorial text-3xl font-light text-[#292B28]">
            Санал, хамтын ажиллагаа
          </h2>
          <p className="text-sm text-[#292B28]/75 leading-relaxed">
            Нийтлэлийн санал, гэрэл зургийн хамтын ажиллагаа болон редакцын асуудлаар доорх сувгуудаар холбогдоно уу.
          </p>
        </div>
        <div className="space-y-4 text-sm text-[#292B28]/80">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#34483C]" />
            <span>editorial@aura-magazine.mn</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#34483C]" />
            <span>Улаанбаатар хот, Монгол Улс</span>
          </div>
          <div className="pt-4">
            <Link
              href="/issue/001"
              className="inline-block px-5 py-2.5 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.18em] uppercase hover:bg-[#292B28]"
            >
              Дугаар 001 унших
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
