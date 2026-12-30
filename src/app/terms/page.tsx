import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Үйлчилгээний нөхцөл",
  description: "AURA дижитал сэтгүүлийг ашиглах нөхцөл ба эрүүл мэндийн хариуцлагын мэдэгдэл.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-16 md:py-24 space-y-8">
      <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69B68]">
        Хууль эрх зүй · Legal
      </p>
      <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#292B28]">
        Үйлчилгээний нөхцөл ба Анхааруулга
      </h1>
      <div className="space-y-5 text-sm md:text-base leading-[1.85] text-[#292B28]/80">
        <p>
          AURA сэтгүүлд нийтлэгдсэн бүх эх бичвэр, орчуулга, дизайн болон гэрэл зургийн зохиомж нь зохиогчийн эрхээр хамгаалагдсан болно.
        </p>
        <p>
          <strong>Эрүүл мэндийн хариуцлагын мэдэгдэл:</strong> Энэхүү сэтгүүлд орсон йог, бясалгал, амьсгалын дасгал болон амьдралын хэв маягийн мэдээлэл нь зөвхөн танин мэдэхүй, боловсролын зорилготой. Эдгээр нь эмнэлгийн оношилгоо, эмчилгээ болон мэргэжлийн сэтгэл заслыг орлохгүй.
        </p>
      </div>
    </div>
  );
}
