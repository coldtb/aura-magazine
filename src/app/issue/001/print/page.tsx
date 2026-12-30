import type { Metadata } from "next";
import { PrintMagazineClient } from "@/components/PrintMagazineClient";

export const metadata: Metadata = {
  title: "Цаасан сэтгүүл — Дугаар 001 (Хэвлэх эх)",
  description:
    "AURA Дугаар 001: Дотоод Ертөнц — хоёр хуудаст дэлгэмэл цаасан сэтгүүлийн хэвлэх болон PDF хадгалах хувилбар.",
};

export default function PrintIssue001Page() {
  return <PrintMagazineClient />;
}
