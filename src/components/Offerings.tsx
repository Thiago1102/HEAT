import { clubData } from "../config/clubData";
import { useLanguage } from "../lib/useLanguage";
import Reveal from "./Reveal";

export default function Offerings() {
  const { pick } = useLanguage();
  const title = pick(clubData.offerings.title);
  const { items } = clubData.offerings;

  return (
    <section id="ofrecemos" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-center text-3xl font-bold uppercase tracking-widest">{title}</h2>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item, i) => {
            const itemTitle = pick(item.title);
            return (
              <Reveal key={item.image} delay={i * 150}>
                <article className="relative mx-auto aspect-[3/4] w-4/5 overflow-hidden rounded-lg border border-red-600/50 shadow-[0_0_25px_rgba(220,38,38,0.4)] md:w-auto">
                  <img src={item.image} alt={itemTitle} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-6 pb-6 pt-24 text-center">
                    <h3 className="mb-2 text-lg font-semibold text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">{itemTitle}</h3>
                    <p className="text-sm leading-relaxed text-neutral-200 [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">{pick(item.description)}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
