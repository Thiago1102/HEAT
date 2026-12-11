export type Lang = "es" | "pt" | "en";

export type L10n<T = string> = Record<Lang, T>;

export const LANGUAGES: { code: Lang; label: string; short: string; flag: string; locale: string }[] = [
  { code: "es", label: "Español", short: "ES", flag: "es", locale: "es-ES" },
  { code: "pt", label: "Português (BR)", short: "PT-BR", flag: "br", locale: "pt-BR" },
  { code: "en", label: "English", short: "EN", flag: "gb", locale: "en-GB" },
];

const es = {
  reserve: "Reservar",
  about: "Quiénes somos",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  language: "Idioma",
  gallery: "Galería",
  contact: "Contacto",
  contactTagline: "En el corazón de Madrid.",
  mapOf: "Mapa de",
  location: "Ubicación",
  hours: "Horarios",
  followUs: "Síguenos",
  rights: "Todos los derechos reservados.",
};

export type UiKey = keyof typeof es;

export const ui: L10n<Record<UiKey, string>> = {
  es,
  pt: {
    reserve: "Reservar",
    about: "Quem somos",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
    gallery: "Galeria",
    contact: "Contato",
    contactTagline: "No coração de Madrid.",
    mapOf: "Mapa de",
    location: "Localização",
    hours: "Horários",
    followUs: "Siga-nos",
    rights: "Todos os direitos reservados.",
  },
  en: {
    reserve: "Book now",
    about: "About us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    gallery: "Gallery",
    contact: "Contact",
    contactTagline: "In the heart of Madrid.",
    mapOf: "Map of",
    location: "Location",
    hours: "Opening hours",
    followUs: "Follow us",
    rights: "All rights reserved.",
  },
};
