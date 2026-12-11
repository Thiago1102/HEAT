import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { LANGUAGES } from "../config/i18n";
import { useLanguage } from "../lib/useLanguage";

const flagUrl = (code: string) => `https://flagcdn.com/w40/${code}.png`;

export default function LanguageSelector() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={t.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 border border-white/20 px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-200 hover:border-red-600"
      >
        <img src={flagUrl(current.flag)} alt="" className="h-3.5 w-5 object-cover" />
        {current.short}
        <ChevronDown className="h-3 w-3" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 min-w-44 border border-red-600/50 bg-neutral-950 py-1 shadow-[0_0_20px_rgba(220,38,38,0.35)]"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-red-600/20 ${
                  l.code === lang ? "text-red-500" : "text-neutral-300"
                }`}
              >
                <img src={flagUrl(l.flag)} alt="" className="h-3.5 w-5 object-cover" />
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
