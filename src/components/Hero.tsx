import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { clubData, whatsappUrl } from "../config/clubData";
import { formatDate } from "../lib/format";
import { useLanguage } from "../lib/useLanguage";
import BrandName from "./BrandName";

gsap.registerPlugin(SplitText, useGSAP);

const POSTER = "/media/poster-club.jpg";

function ClubVideo({ className }: { className: string }) {
  return (
    <video
      className={className}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster={POSTER}
      aria-hidden="true"
    >
      <source src="/media/video-club.webm" type="video/webm" />
      <source src="/media/video-club.mp4" type="video/mp4" />
    </video>
  );
}

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const split = SplitText.create(titleRef.current, { type: "chars" });
      gsap.from(split.chars, { autoAlpha: 0, stagger: 0.50 });
    },
    { scope: titleRef },
  );

  const { t, locale, pick } = useLanguage();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = [...clubData.events]
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const next = upcoming.find((e) => e.featured) ?? upcoming[0];

  const subtitle = next ? `${formatDate(next.date, locale)} · ${pick(next.title)}` : pick(clubData.tagline);

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden bg-[#050505] text-white">
      {/* Móvil: vídeo vertical a pantalla completa */}
      <ClubVideo className="absolute inset-0 h-screen w-full object-cover md:hidden" />

      {/* Escritorio: capa 1 (ambiente desenfocado) + capa 2 (vídeo nítido con bordes fundidos) */}
      <div className="absolute inset-0 hidden md:block">
        <ClubVideo className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-50 will-change-transform" />
        <div className="absolute inset-0 flex justify-center">
          <ClubVideo className="h-full w-auto max-w-full object-cover [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]" />
        </div>
      </div>

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-red-500 sm:text-sm">{subtitle}</p>
        <h1 ref={titleRef} className="text-red-600">
          <BrandName className="text-5xl sm:text-7xl md:text-9xl" />
        </h1>
        <div className="mt-10 flex w-full max-w-sm flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-700 px-10 py-4 text-sm font-bold uppercase tracking-[0.25em] text-white transition hover:bg-red-600"
          >
            {t.reserve}
          </a>
          <a
            href="#quienes-somos"
            className="border border-white/30 px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-red-600 hover:text-red-500"
          >
            {t.about}
          </a>
        </div>
      </div>
    </section>
  );
}
