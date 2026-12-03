import { CalendarDays, Clock, Ticket } from "lucide-react";
import { clubData } from "../config/clubData";
import { formatDate, formatPrice } from "../lib/format";

export default function Hero() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = [...clubData.events]
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const next = upcoming.find((e) => e.featured) ?? upcoming[0];

  return (
    <section id="top" className="flex min-h-screen items-center border-b border-white/10 pt-16">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">{clubData.tagline}</p>
        <h1 className="text-6xl font-black tracking-widest sm:text-8xl">{clubData.name}</h1>
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">{clubData.description}</p>

        {next && (
          <div className="mx-auto mt-12 max-w-md rounded-lg border border-white/10 bg-neutral-900 p-6 text-left">
            <span className="text-xs uppercase tracking-widest text-orange-500">Próximo evento</span>
            <h2 className="mt-2 text-2xl font-bold">{next.title}</h2>
            <p className="text-sm text-neutral-400">{next.djs.join(" · ")}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-neutral-300">
              <span className="flex items-center gap-1">
                <CalendarDays className="h-4 w-4" /> {formatDate(next.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {next.doors}
              </span>
            </div>
            {next.soldOut ? (
              <span className="mt-6 block rounded bg-neutral-800 py-3 text-center font-semibold uppercase text-neutral-500">
                Agotado
              </span>
            ) : (
              <a
                href={next.ticketUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded bg-orange-500 py-3 font-semibold uppercase text-black hover:bg-orange-400"
              >
                <Ticket className="h-4 w-4" /> Entradas desde {formatPrice(next.price)}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
