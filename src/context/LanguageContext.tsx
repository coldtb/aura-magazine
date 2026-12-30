"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language } from "@/types/magazine";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (mn: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "mn",
  setLang: () => {},
  t: (mn) => mn,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("mn");

  useEffect(() => {
    const saved = window.localStorage.getItem("aura_lang");
    if (saved === "mn" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    window.localStorage.setItem("aura_lang", next);
  };

  const t = (mn: string, en: string) => (lang === "mn" ? mn : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
