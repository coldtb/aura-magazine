import type { Metadata } from "next";
import { Noto_Serif, Noto_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { BookmarkProvider } from "@/context/BookmarkContext";
import { EditorialHeader } from "@/components/EditorialHeader";
import { EditorialFooter } from "@/components/EditorialFooter";

const notoSerif = Noto_Serif({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const notoSans = Noto_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "AURA — Дотоод Сэрэхүйн Урлаг | Олон Улсын Дижитал Сэтгүүл",
    template: "%s | AURA Сэтгүүл",
  },
  description:
    "Йог, бясалгал, далд ухамсар, амьсгал, Дорно дахины гүн ухаан болон мэдрэлийн шинжлэх ухааныг нэгтгэсэн олон улсын дижитал болон хэвлэлийн сэтгүүл.",
  keywords: [
    "AURA сэтгүүл",
    "йог",
    "бясалгал",
    "далд ухамсар",
    "амьсгалын дасгал",
    "мэдрэлийн шинжлэх ухаан",
    "дотоод тэнцвэр",
  ],
  openGraph: {
    title: "AURA — Дотоод Сэрэхүйн Урлаг",
    description:
      "Дугаар 001: Дотоод Ертөнц — Ухамсар, эрч хүч, хөдөлгөөн ба дотоод сэрэхүйн уялдаа.",
    type: "website",
    locale: "mn_MN",
    siteName: "AURA Magazine",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${notoSerif.variable} ${notoSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292B28]">
        <LanguageProvider>
          <BookmarkProvider>
            <EditorialHeader />
            <main className="flex-1">{children}</main>
            <EditorialFooter />
          </BookmarkProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
