import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { clubData, whatsappUrl } from "../config/clubData";
import { useLanguage } from "../lib/useLanguage";
import Reveal from "./Reveal";

export default function Contact() {
  const { location, contact } = clubData;
  const { t } = useLanguage();

  return (
    <section id="contacto" className="border-b border-white/10 py-20">
      <Reveal className="mx-auto mb-12 grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
        <div className="space-y-4 text-neutral-300">
          <h2 className="text-lg font-bold uppercase tracking-widest text-white">{t.contact}</h2>
          <p>{t.contactTagline}</p>
          <a href={location.mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-2 hover:text-white">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {location.address}
          </a>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-red-700 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-red-600"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white hover:border-red-600 hover:text-red-500"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          </div>
        </div>
        <iframe
          title={`${t.mapOf} ${location.address}`}
          src={location.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border border-red-600/60 shadow-[0_0_30px_rgba(220,38,38,0.45)] md:h-[32rem]"
        />
      </Reveal>
    </section>
  );
}
