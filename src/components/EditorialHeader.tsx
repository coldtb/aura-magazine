"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Menu, X, Bookmark, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useBookmarks } from "@/context/BookmarkContext";

export function EditorialHeader() {
  const { lang, setLang, t } = useLanguage();
  const { bookmarks } = useBookmarks();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { href: "/issue/001", labelMn: "Шинэ дугаар", labelEn: "Latest Issue" },
    { href: "/issue/001/print", labelMn: "Цаасан сэтгүүл", labelEn: "Print Edition" },
    { href: "/explore", labelMn: "Судлах", labelEn: "Explore" },
    { href: "/explore?category=yoga", labelMn: "Йог", labelEn: "Yoga" },
    { href: "/explore?category=meditation", labelMn: "Бясалгал", labelEn: "Meditation" },
    { href: "/explore?category=subconscious-mind", labelMn: "Ухамсар", labelEn: "Consciousness" },
    { href: "/explore?category=energy-consciousness", labelMn: "Энерги", labelEn: "Energy" },
    { href: "/about", labelMn: "Тухай", labelEn: "About" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/explore?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/explore");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F5F1E9]/95 backdrop-blur-sm hairline-b">
      {/* Top micro-bar */}
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 h-9 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#292B28]/70 hairline-b">
        <span>
          {t("ДУГААР 001 — ДОТООД ЕРТӨНЦ", "ISSUE 001 — THE INNER UNIVERSE")}
        </span>
        <div className="flex items-center gap-4">
          <Link
            href="/explore?saved=true"
            className="flex items-center gap-1.5 hover:text-[#34483C] transition-colors"
            aria-label={t("Хадгалсан нийтлэлүүд", "Saved articles")}
          >
            <Bookmark className="w-3 h-3" />
            <span>
              {t("Хадгалсан", "Saved")} ({bookmarks.length})
            </span>
          </Link>
          <span className="text-[#292B28]/25">|</span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Language selection">
            <button
              type="button"
              onClick={() => setLang("mn")}
              className={`cursor-pointer transition-colors ${
                lang === "mn" ? "text-[#34483C] font-semibold underline underline-offset-4" : "hover:text-[#292B28]"
              }`}
            >
              MN
            </button>
            <span className="text-[#292B28]/30">/</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer transition-colors ${
                lang === "en" ? "text-[#34483C] font-semibold underline underline-offset-4" : "hover:text-[#292B28]"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation */}
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 h-18 flex items-center justify-between">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label="AURA — Дотоод Сэрэхүйн Урлаг"
        >
          <span className="font-editorial text-3xl md:text-[34px] tracking-[0.22em] text-[#292B28] font-light">
            AURA
          </span>
          <span className="text-[9px] tracking-[0.26em] uppercase text-[#B69B68] mt-1">
            {t("Дотоод сэрэхүйн урлаг", "The Art of Inner Awakening")}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[12px] tracking-[0.14em] uppercase text-[#292B28]/85 hover:text-[#34483C] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#34483C] hover:after:w-full after:transition-all after:duration-300"
            >
              {t(item.labelMn, item.labelEn)}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 text-[#292B28] hover:text-[#34483C] transition-colors cursor-pointer"
            aria-label={t("Хайлт нээх", "Open search")}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <Link
            href="/issue/001"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.16em] uppercase hover:bg-[#292B28] transition-colors"
          >
            <span>{t("Дугаар 001", "Issue 001")}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 text-[#292B28] hover:text-[#34483C] cursor-pointer"
            aria-label={t("Цэс нээх", "Toggle navigation menu")}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Editorial Search Bar */}
      {searchOpen && (
        <div className="bg-[#F5F1E9] hairline-t py-6 px-5 md:px-10">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto flex items-center gap-4 hairline-b pb-3"
          >
            <Search className="w-4 h-4 text-[#34483C] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                "Нийтлэл, сэдэв, зохиогч эсвэл түлхүүр үгээр хайх...",
                "Search articles, topics, authors, or keywords..."
              )}
              autoFocus
              className="w-full bg-transparent text-[#292B28] placeholder-[#292B28]/45 font-editorial text-xl md:text-2xl focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#34483C] hover:text-[#292B28] shrink-0 cursor-pointer"
            >
              <span>{t("Хайх", "Search")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F5F1E9] hairline-t px-6 py-8 space-y-6">
          <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-2xl text-[#292B28] hover:text-[#34483C] transition-colors hairline-b pb-2 flex items-center justify-between"
              >
                <span>{t(item.labelMn, item.labelEn)}</span>
                <ArrowRight className="w-4 h-4 text-[#B69B68]" />
              </Link>
            ))}
          </nav>
          <div className="pt-2">
            <Link
              href="/issue/001"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#34483C] text-[#F5F1E9] text-[12px] tracking-[0.18em] uppercase"
            >
              {t("Дугаар 001 унших", "Read Issue 001")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
