import { Clock, Facebook, Instagram, Mail, MapPin, Music2, Phone, Youtube, type LucideIcon } from "lucide-react";
import { clubData, type SocialLink } from "../config/clubData";

const socialIcons: Record<SocialLink["name"], LucideIcon> = {
  instagram: Instagram,
  tiktok: Music2,
  facebook: Facebook,
  youtube: Youtube,
};

export default function Footer() {
  const { location, schedule, social, legal, legalText } = clubData;

  return (
    <footer id="contacto" className="py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3">
        <div className="space-y-3 text-sm text-neutral-400">
          <h3 className="text-lg font-bold uppercase tracking-widest text-white">Ubicación</h3>
          <a href={location.mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-2 hover:text-white">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {location.address}
          </a>
          <a href={`tel:${location.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
            <Phone className="h-4 w-4" /> {location.phone}
          </a>
          <a href={`mailto:${location.email}`} className="flex items-center gap-2 hover:text-white">
            <Mail className="h-4 w-4" /> {location.email}
          </a>
        </div>

        <div className="space-y-3 text-sm text-neutral-400">
          <h3 className="text-lg font-bold uppercase tracking-widest text-white">Horarios</h3>
          {schedule.map((s) => (
            <p key={s.days} className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                <strong className="text-neutral-200">{s.days}:</strong> {s.hours}
              </span>
            </p>
          ))}
        </div>

        <div className="space-y-3 text-sm text-neutral-400">
          <h3 className="text-lg font-bold uppercase tracking-widest text-white">Síguenos</h3>
          <div className="flex gap-3">
            {social.map((s) => {
              const Icon = socialIcons[s.name];
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="rounded border border-white/10 p-2 hover:border-orange-500 hover:text-orange-500"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl space-y-3 border-t border-white/10 px-4 pt-6 text-xs text-neutral-500">
        <p>{legalText.ageNotice}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {legal.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p>
          © {new Date().getFullYear()} {clubData.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
