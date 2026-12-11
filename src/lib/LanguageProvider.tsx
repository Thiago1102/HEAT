import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LANGUAGES, ui, type Lang } from "../config/i18n";
import { LanguageContext, type LanguageContextValue } from "./useLanguage";

const STORAGE_KEY = "heat-lang";

const isLang = (value: string | null): value is Lang => LANGUAGES.some((l) => l.code === value);

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLang(saved) ? saved : "es";
  });

  const locale = LANGUAGES.find((l) => l.code === lang)?.locale ?? "es-ES";

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = locale;
  }, [lang, locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      locale,
      t: ui[lang],
      pick: (v) => v[lang],
    }),
    [lang, locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
