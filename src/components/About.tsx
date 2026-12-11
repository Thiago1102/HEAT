import { Fragment } from "react";
import { clubData } from "../config/clubData";
import { useLanguage } from "../lib/useLanguage";
import Reveal from "./Reveal";

// Soporta **negrita** y [texto](url) dentro de los párrafos de clubData.about
const INLINE_TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\bHEAT\b)/;

function renderInline(text: string) {
  return text.split(INLINE_TOKEN).map((part, i) => {
    if (part === "HEAT") {
      return <strong key={i} className="font-bold text-red-600">HEAT</strong>;
    }
    if (part.startsWith("**")) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-red-600 underline underline-offset-4 hover:text-red-500">
          {link[1]}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function About() {
  const { pick } = useLanguage();
  const title = pick(clubData.about.title);
  const paragraphs = pick(clubData.about.paragraphs);

  return (
    <section id="quienes-somos" className="border-b border-white/10 py-20">
      <Reveal className="mx-auto max-w-5xl px-5 text-center">
        <h2 className="mb-8 text-4xl font-bold uppercase tracking-widest">{title}</h2>
        {paragraphs.map((p, i) => (
          <p key={p} className={`mb-4 leading-relaxed text-neutral-300 ${i === 0 ? "text-2xl sm:text-3xl lg:text-4xl" : ""}`}>
            {renderInline(p)}
          </p>
        ))}
      </Reveal>
    </section>
  );
}
