"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NewsletterFormProps {
  compact?: boolean;
}

export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    if (process.env.NEXT_PUBLIC_BASE_PATH) {
      setStatus("error");
      setMessage(
        t(
          "GitHub Pages статик орчинд серверийн бүртгэл идэвхгүй байна. Та editorial@aura-magazine.mn хаягаар холбогдоно уу.",
          "Newsletter backend is not active on static GitHub Pages hosting. Please contact editorial@aura-magazine.mn."
        )
      );
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(
          data.error ||
            t("Бүртгэх явцад алдаа гарлаа.", "Unable to subscribe at this time.")
        );
        return;
      }

      setStatus("success");
      setMessage(
        data.message ||
          t(
            "Та AURA сэтгүүлийн мэдээллийн товхимолд амжилттай бүртгэгдлээ.",
            "You are subscribed to the AURA editorial dispatch."
          )
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(
        t(
          "Сервертэй холбогдож чадсангүй. Дахин оролдоно уу.",
          "Could not reach the subscription server. Please try again."
        )
      );
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${
          compact ? "" : "max-w-xl mx-auto"
        }`}
      >
        <label htmlFor={compact ? "footer-newsletter-email" : "main-newsletter-email"} className="sr-only">
          {t("Имэйл хаяг", "Email address")}
        </label>
        <input
          id={compact ? "footer-newsletter-email" : "main-newsletter-email"}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("Таны имэйл хаяг...", "Your email address...")}
          disabled={status === "loading"}
          className={`flex-1 px-4 py-3 bg-transparent border border-[#292B28]/25 text-[#292B28] placeholder-[#292B28]/45 text-sm focus:outline-none focus:border-[#34483C] transition-colors ${
            compact ? "bg-[#FFFFFF]/60" : "bg-[#FFFFFF]"
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#34483C] text-[#F5F1E9] text-[11px] tracking-[0.18em] uppercase hover:bg-[#292B28] disabled:opacity-60 transition-colors cursor-pointer shrink-0"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{t("Илгээж байна", "Sending")}</span>
            </>
          ) : (
            <>
              <span>{t("Бүртгүүлэх", "Subscribe")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>

      {status === "success" && (
        <p className="mt-3 flex items-center gap-2 text-xs text-[#34483C]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 flex items-center gap-2 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </p>
      )}
    </div>
  );
}
