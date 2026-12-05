import { Crown, Music, Sparkles, Wine, type LucideIcon } from "lucide-react";
import { clubData, type Offering } from "../config/clubData";

const ICONS: Record<Offering["icon"], LucideIcon> = {
  music: Music,
  sparkles: Sparkles,
  wine: Wine,
  crown: Crown,
};

export default function Offerings() {
  const { title, items } = clubData.offerings;

  return (
    <section id="ofrecemos" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-3xl font-bold uppercase tracking-widest">{title}</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <article key={item.title} className="rounded-lg border border-white/10 bg-neutral-900 p-6">
                <Icon className="mb-4 h-8 w-8 text-[#D4AF37]" aria-hidden="true" />
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
