import type { CSSProperties } from "react";
import { clubData } from "../config/clubData";
import { useLanguage } from "../lib/useLanguage";
import Reveal from "./Reveal";

export default function Gallery() {
  const { t, pick } = useLanguage();
  const photos = clubData.gallery;

  return (
    <section id="galeria" className="overflow-hidden border-b border-white/10 py-20">
      <h2 className="mx-auto mb-10 max-w-6xl px-4 text-3xl font-bold uppercase tracking-widest">{t.gallery}</h2>

      <Reveal>
        <div className="gallery-scene">
          <div className="gallery-ring" style={{ "--n": photos.length } as CSSProperties}>
            {photos.map((img, i) => (
              <img
                key={img.id}
                src={img.src}
                alt={pick(img.alt)}
                loading="lazy"
                className="gallery-card"
                style={{ "--i": i } as CSSProperties}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
