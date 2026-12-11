import { createContext, useContext } from "react";
import type { L10n, Lang, UiKey } from "../config/i18n";

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  locale: string;
  t: Record<UiKey, string>;
  pick: <T>(value: L10n<T>) => T;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage debe usarse dentro de LanguageProvider");
  return ctx;
}
