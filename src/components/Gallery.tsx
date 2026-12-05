import type { CSSProperties } from "react";
import { clubData } from "../config/clubData";

export default function Gallery() {
  const photos = clubData.gallery;

  return (
    <section id="galeria" className="overflow-hidden border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-3xl font-bold uppercase tracking-widest">Galería</h2>
      </div>

      <div className="gallery-scene">
        <div className="gallery-ring" style={{ "--n": photos.length } as CSSProperties}>
          {photos.map((img, i) => (
            <img
              key={img.id}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="gallery-card"
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
