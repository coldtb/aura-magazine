import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreClient } from "@/components/ExploreClient";

export const metadata: Metadata = {
  title: "Судлах ба Хайх",
  description:
    "AURA сэтгүүлийн йог, бясалгал, далд ухамсар, амьсгал болон мэдрэлийн шинжлэх ухааны нийтлэлүүдийг хайж шүүх.",
};

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-20 text-sm text-[#292B28]/60">
          Ачаалж байна...
        </div>
      }
    >
      <ExploreClient />
    </Suspense>
  );
}
