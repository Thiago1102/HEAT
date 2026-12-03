import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Users } from "lucide-react";
import { clubData } from "../config/clubData";
import { formatDate, formatPrice, whatsappUrl } from "../lib/format";

interface FormState {
  name: string;
  phone: string;
  date: string;
  guests: number;
  accepted: boolean;
}

const initialForm: FormState = { name: "", phone: "", date: "", guests: 2, accepted: false };

const inputClass =
  "w-full rounded border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-white outline-none focus:border-orange-500";

export default function VipBooking() {
  const [tableId, setTableId] = useState(clubData.vipTables[0]?.id ?? "");
  const [form, setForm] = useState<FormState>(initialForm);
  const [sent, setSent] = useState(false);

  const table = clubData.vipTables.find((t) => t.id === tableId);
  const today = new Date().toISOString().slice(0, 10);
  const eventDates = clubData.events.filter((e) => e.date >= today).map((e) => e.date);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!table) return;

    const message = clubData.whatsapp.vipMessage
      .replace("{table}", `${table.name} (${formatPrice(table.price)})`)
      .replace("{date}", formatDate(form.date, { day: "2-digit", month: "long", year: "numeric" }))
      .replace("{guests}", String(form.guests))
      .replace("{name}", form.name)
      .replace("{phone}", form.phone);

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const reset = () => {
    setForm(initialForm);
    setSent(false);
  };

  return (
    <section id="vip" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-3xl font-bold uppercase tracking-widest">Reserva VIP</h2>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4" role="radiogroup" aria-label="Selecciona una mesa">
            {clubData.vipTables.map((t) => {
              const selected = t.id === tableId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setTableId(t.id);
                    update("guests", Math.min(form.guests, t.capacity));
                  }}
                  className={`flex w-full items-center justify-between rounded-lg border p-5 text-left ${
                    selected ? "border-orange-500 bg-orange-500/10" : "border-white/10 bg-neutral-900 hover:border-white/30"
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-bold">{t.name}</h3>
                    <p className="text-sm text-neutral-400">{t.includes}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-neutral-500">
                      <Users className="h-4 w-4" /> Hasta {t.capacity} personas
                    </p>
                  </div>
                  <span className="text-xl font-bold text-orange-500">{formatPrice(t.price)}</span>
                </button>
              );
            })}
          </div>

          {sent ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-white/10 bg-neutral-900 p-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-orange-500" />
              <h3 className="text-xl font-bold">¡Solicitud enviada!</h3>
              <p className="text-sm text-neutral-400">
                Continúa la conversación en WhatsApp para confirmar tu mesa.
              </p>
              <button onClick={reset} className="mt-2 text-sm text-orange-500 underline">
                Nueva reserva
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-white/10 bg-neutral-900 p-6">
              <p className="text-sm text-neutral-400">
                Mesa seleccionada: <strong className="text-white">{table?.name}</strong>
              </p>

              <input
                required
                className={inputClass}
                placeholder="Nombre"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
              <input
                required
                type="tel"
                className={inputClass}
                placeholder="Teléfono"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="date"
                  min={today}
                  list="event-dates"
                  className={inputClass}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
                <datalist id="event-dates">
                  {eventDates.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
                <input
                  required
                  type="number"
                  min={1}
                  max={table?.capacity}
                  className={inputClass}
                  value={form.guests}
                  onChange={(e) => update("guests", Number(e.target.value))}
                />
              </div>

              <label className="flex items-start gap-2 text-xs text-neutral-400">
                <input
                  required
                  type="checkbox"
                  className="mt-0.5"
                  checked={form.accepted}
                  onChange={(e) => update("accepted", e.target.checked)}
                />
                <span>
                  {clubData.legalText.gdprCheckbox} {clubData.legalText.gdprNotice}
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded bg-orange-500 py-3 font-semibold uppercase text-black hover:bg-orange-400"
              >
                <MessageCircle className="h-4 w-4" /> Reservar por WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
