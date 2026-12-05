import { clubData } from "../config/clubData";
import { formatDate } from "../lib/format";
import BrandName from "./BrandName";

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
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = [...clubData.events]
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const next = upcoming.find((e) => e.featured) ?? upcoming[0];

  const subtitle = next ? `${formatDate(next.date)} · ${next.title}` : clubData.tagline;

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
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-[#D4AF37] sm:text-sm">{subtitle}</p>
        <h1 className="text-red-600">
          <BrandName className="text-7xl sm:text-9xl" />
        </h1>
        <div className="mt-10 flex w-full max-w-sm flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#eventos"
            className="bg-[#D4AF37] px-10 py-4 text-sm font-bold uppercase tracking-[0.25em] text-black transition hover:bg-[#e6c24f]"
          >
            Entradas
          </a>
          <a
            href="#vip"
            className="border border-white/30 px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            Mesas VIP
          </a>
        </div>
      </div>
    </section>
  );
}
