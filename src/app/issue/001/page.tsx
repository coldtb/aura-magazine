import type { Metadata } from "next";
import { IssueReaderClient } from "@/components/IssueReaderClient";

export const metadata: Metadata = {
  title: "Дугаар 001: Дотоод Ертөнц — Дижитал Сэтгүүл",
  description:
    "AURA сэтгүүлийн анхны бүрэн дугаар: Йог, Бясалгал, Далд Ухамсар, Энерги ба Цогц Амьдралын тухай 15 эсээ.",
};

export default function Issue001Page() {
  return <IssueReaderClient />;
}
