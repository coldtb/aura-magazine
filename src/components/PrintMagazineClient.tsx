"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer, Download } from "lucide-react";
import { MagazineBooklet } from "./MagazineBooklet";
import { pdfDownloadUrl } from "@/lib/paths";

export function PrintMagazineClient() {
  return (
    <div className="min-h-screen bg-[#D8CBB8] py-8 md:py-12 px-3 md:px-8 print:bg-white print:p-0">
      {/* Sticky Print Control Bar */}
      <div className="max-w-[1100px] mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 bg-[#F5F1E9] px-6 py-4 hairline-all no-print">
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
            AURA Дугаар 001 · 46 хуудастай бүрэн цаасан сэтгүүл (A4)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={pdfDownloadUrl("digital")}
            download="AURA-Issue-001-Digital.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#292B28]/25 text-[11px] tracking-[0.15em] uppercase text-[#292B28] hover:border-[#34483C]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Digital PDF</span>
          </a>
          <a
            href={pdfDownloadUrl("print")}
            download="AURA-Issue-001-Print.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#34483C] text-[11px] tracking-[0.15em] uppercase text-[#34483C] hover:bg-[#34483C] hover:text-[#F5F1E9] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Print-Ready PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.15em] uppercase hover:bg-[#292B28] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Хэвлэх</span>
          </button>
        </div>
      </div>

      {/* 46-Page Art-Directed Magazine Preview */}
      <div className="flex flex-col items-center gap-10 print:gap-0 print:block">
        <MagazineBooklet profile="digital" />
      </div>
    </div>
  );
}
