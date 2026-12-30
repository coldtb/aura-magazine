import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Нууцлалын бодлого",
  description: "AURA дижитал сэтгүүлийн уншигчийн мэдээллийн нууцлалын бодлого.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-16 md:py-24 space-y-8">
      <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
        Хууль эрх зүй · Legal
      </p>
      <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28]">
        Нууцлалын бодлого
      </h1>
      <div className="space-y-5 text-sm md:text-base leading-[1.85] text-[#292B28]/80">
        <p>
          AURA сэтгүүл нь уншигчдынхаа хувийн мэдээллийн нууцлалыг хүндэтгэн хамгаалдаг. Та манай мэдээллийн товхимолд бүртгүүлэх үед зөвхөн таны оруулсан имэйл хаягийг сэтгүүлийн шинэ дугаар болон эсээнүүдийг илгээх зорилгоор хадгална.
        </p>
        <p>
          Нийтлэл хадгалах (Bookmark) болон хэл сонгох тохиргоо нь зөвхөн таны хөтөч дээр (`localStorage`) хадгалагддаг бөгөөд гуравдагч этгээдэд дамжуулагддаггүй.
        </p>
        <p>
          Хэрэв та товхимолоос хасагдах эсвэл мэдээллээ устгуулахыг хүсвэл `editorial@aura-magazine.mn` хаягаар хандана уу.
        </p>
      </div>
    </div>
  );
}
