import { CalendarDays, Clock, Music, Ticket } from "lucide-react";
import { clubData } from "../config/clubData";
import { formatDate, formatPrice } from "../lib/format";

export default function EventsSection() {
  const today = new Date().toISOString().slice(0, 10);
  const events = clubData.events
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section id="eventos" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-3xl font-bold uppercase tracking-widest">Próximas fiestas</h2>

        {events.length === 0 ? (
          <p className="text-neutral-400">Próximamente nuevas fechas.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {events.map((e) => (
              <article key={e.id} className="flex flex-col rounded-lg border border-white/10 bg-neutral-900 p-5">
                <span className="flex items-center gap-1 text-xs uppercase tracking-widest text-orange-500">
                  <CalendarDays className="h-4 w-4" /> {formatDate(e.date)}
                </span>
                <h3 className="mt-2 text-xl font-bold">{e.title}</h3>
                <p className="mt-2 flex items-center gap-1 text-sm text-neutral-400">
                  <Music className="h-4 w-4" /> {e.genre}
                </p>
                <p className="mt-1 text-sm text-neutral-400">{e.djs.join(" · ")}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-neutral-400">
                  <Clock className="h-4 w-4" /> {e.doors}
                </p>

                <div className="mt-auto pt-5">
                  {e.soldOut ? (
                    <span className="block rounded bg-neutral-800 py-2 text-center text-sm font-semibold uppercase text-neutral-500">
                      Agotado
                    </span>
                  ) : (
                    <a
                      href={e.ticketUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded border border-orange-500 py-2 text-sm font-semibold uppercase text-orange-500 hover:bg-orange-500 hover:text-black"
                    >
                      <Ticket className="h-4 w-4" /> {formatPrice(e.price)}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
