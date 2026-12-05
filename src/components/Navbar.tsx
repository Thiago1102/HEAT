import { useState } from "react";
import { Menu, X, Flame } from "lucide-react";
import { clubData, whatsappUrl } from "../config/clubData";
import BrandName from "./BrandName";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 animate-header-fade border-b border-white/10 bg-neutral-950/90 backdrop-blur motion-reduce:animate-none">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-2 text-red-600">
          <Flame className="h-5 w-5 text-orange-500" />
          <BrandName className="text-2xl" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {clubData.navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm uppercase tracking-wide text-neutral-300 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-orange-500 px-4 py-2 text-sm font-semibold uppercase text-orange-500 hover:bg-orange-500 hover:text-black"
            >
              Reservar
            </a>
          </li>
        </ul>

        <button
          className="md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-white/10 bg-neutral-950 px-4 py-4 md:hidden">
          {clubData.navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm uppercase tracking-wide text-neutral-300"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded bg-orange-500 py-2 text-center text-sm font-semibold uppercase text-black"
            >
              Reservar
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
