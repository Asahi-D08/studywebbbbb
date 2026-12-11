"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_LANG, LANG_COOKIE, PHYS_LANG_KEY, parseLang, type Lang } from "@/lib/i18n";

type LangContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
};

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
});

function readSavedLang(): Lang {
  try {
    const stored = localStorage.getItem(PHYS_LANG_KEY);
    if (stored === "zh" || stored === "en") return stored;
  } catch {
    // Ignore storage access errors (e.g. private browsing).
  }
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=([^;]+)`));
  return parseLang(match?.[1]);
}

function persistLang(lang: Lang) {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem(PHYS_LANG_KEY, lang);
  } catch {
    // Storage can be unavailable (e.g. private mode); the cookie still applies.
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const saved = readSavedLang();
    if (saved !== DEFAULT_LANG) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(saved);
      document.documentElement.lang = saved === "zh" ? "zh-CN" : "en";
    }
  }, []);

  function setLang(next: Lang) {
    setLangState(next);
    persistLang(next);
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
