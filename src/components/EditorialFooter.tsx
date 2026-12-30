"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { NewsletterForm } from "./NewsletterForm";

export function EditorialFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#DCCFBC]/45 hairline-t text-[#292B28] mt-24">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 hairline-b">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <span className="font-editorial text-3xl tracking-[0.22em] text-[#292B28]">
                AURA
              </span>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#B69B68] mt-1">
                {t("Дотоод сэрэхүйн урлаг", "The Art of Inner Awakening")}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#292B28]/75 max-w-sm">
              {t(
                "Йог, бясалгал, далд ухамсар, мэдрэлийн шинжлэх ухаан болон Дорно дахины гүн ухааны огтлолцлыг судлагч олон улсын жишигт нийцсэн дижитал сэтгүүл.",
                "An international digital publication exploring yoga, meditation, neuroscience, consciousness, and holistic living with editorial clarity."
              )}
            </p>
          </div>

          {/* Editorial Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
              {t("Сэтгүүл", "Magazine")}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292B28]/80">
              <li>
                <Link href="/issue/001" className="hover:text-[#34483C] transition-colors">
                  {t("Дугаар 001: Дотоод Ертөнц", "Issue 001: Inner Universe")}
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-[#34483C] transition-colors">
                  {t("Бүх нийтлэл", "All Articles")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#34483C] transition-colors">
                  {t("AURA-гийн тухай", "About AURA")}
                </Link>
              </li>
              <li>
                <Link href="/about#editorial-team" className="hover:text-[#34483C] transition-colors">
                  {t("Редакцын баг", "Editorial Team")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Contact */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
              {t("Мэдээлэл", "Information")}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292B28]/80">
              <li>
                <Link href="/about#contact" className="hover:text-[#34483C] transition-colors">
                  {t("Холбоо барих", "Contact")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#34483C] transition-colors">
                  {t("Нууцлалын бодлого", "Privacy Policy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#34483C] transition-colors">
                  {t("Үйлчилгээний нөхцөл", "Terms of Use")}
                </Link>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#34483C] transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#34483C] font-semibold">
              {t("Долоо хоногийн товхимол", "Weekly Dispatch")}
            </h3>
            <p className="text-sm text-[#292B28]/75 leading-relaxed">
              {t(
                "Шинэ дугаар, гүнзгийрүүлсэн эсээ болон ухамсарт дадлын тэмдэглэлийг имэйлээр хүлээн аваарай.",
                "Receive new issues, long-form essays, and mindful practice notes directly in your inbox."
              )}
            </p>
            <NewsletterForm compact />
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#292B28]/60">
          <p>
            © 2026 AURA Magazine —{" "}
            {t("Дотоод Сэрэхүйн Урлаг. Бүх эрх хуулиар хамгаалагдсан.", "The Art of Inner Awakening. All rights reserved.")}
          </p>
          <p className="text-[11px] tracking-[0.12em] uppercase">
            {t("Улаанбаатар · Олон улсын дижитал хэвлэл", "Ulaanbaatar · International Digital Edition")}
          </p>
        </div>
      </div>
    </footer>
  );
}
