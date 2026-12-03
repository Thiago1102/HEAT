import { Image as ImageIcon } from "lucide-react";
import { clubData } from "../config/clubData";

export default function Gallery() {
  return (
    <section id="galeria" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-3xl font-bold uppercase tracking-widest">Galería</h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {clubData.gallery.map((img) => (
            <figure key={img.id} className="aspect-square overflow-hidden rounded-lg border border-white/10 bg-neutral-900">
              {img.src ? (
                img.type === "video" ? (
                  <video src={img.src} muted loop playsInline controls className="h-full w-full object-cover" aria-label={img.alt} />
                ) : (
                  <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
                )
              ) : (
                <div className="flex h-full w-full items-center justify-center text-neutral-700">
                  <ImageIcon className="h-8 w-8" aria-label={img.alt} />
                </div>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
