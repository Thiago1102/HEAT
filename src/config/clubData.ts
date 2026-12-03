export interface ClubEvent {
  id: string;
  title: string;
  date: string; // ISO: YYYY-MM-DD
  doors: string;
  djs: string[];
  genre: string;
  price: number;
  ticketUrl: string;
  featured?: boolean;
  soldOut?: boolean;
}

export interface VipTable {
  id: string;
  name: string;
  capacity: number;
  price: number;
  includes: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  type?: "image" | "video";
}

export interface ScheduleItem {
  days: string;
  hours: string;
}

export interface SocialLink {
  name: "instagram" | "tiktok" | "facebook" | "youtube";
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const clubData = {
  name: "HEAT",
  tagline: "Noche. Música. Sin límites.",
  description: "La discoteca de referencia de la ciudad. Los mejores DJs, cada fin de semana.",
  currency: "€",
  locale: "es-ES",
  minAge: 18,

  navLinks: [
    { label: "Eventos", href: "#eventos" },
    { label: "VIP", href: "#vip" },
    { label: "Galería", href: "#galeria" },
    { label: "Contacto", href: "#contacto" },
  ] as NavLink[],

  events: [
    {
      id: "ev-1",
      title: "HEAT Opening Night",
      date: "2026-12-12",
      doors: "23:30",
      djs: ["DJ Alpha", "DJ Bravo"],
      genre: "House / Techno",
      price: 15,
      ticketUrl: "https://example.com/tickets/ev-1",
      featured: true,
    },
    {
      id: "ev-2",
      title: "Latin Fever",
      date: "2026-12-19",
      doors: "23:30",
      djs: ["DJ Charlie"],
      genre: "Reggaeton / Latin",
      price: 12,
      ticketUrl: "https://example.com/tickets/ev-2",
    },
    {
      id: "ev-3",
      title: "Nochevieja HEAT",
      date: "2026-12-31",
      doors: "00:30",
      djs: ["DJ Delta", "DJ Echo", "DJ Foxtrot"],
      genre: "Open Format",
      price: 40,
      ticketUrl: "https://example.com/tickets/ev-3",
      soldOut: false,
    },
    {
      id: "ev-4",
      title: "Retro 90s",
      date: "2027-01-09",
      doors: "23:00",
      djs: ["DJ Golf"],
      genre: "90s / 2000s",
      price: 10,
      ticketUrl: "https://example.com/tickets/ev-4",
    },
  ] as ClubEvent[],

  vipTables: [
    { id: "vip-1", name: "Mesa Silver", capacity: 6, price: 250, includes: "1 botella + mixers" },
    { id: "vip-2", name: "Mesa Gold", capacity: 8, price: 450, includes: "2 botellas + mixers" },
    { id: "vip-3", name: "Mesa Platinum", capacity: 12, price: 800, includes: "3 botellas + mixers + servicio" },
  ] as VipTable[],

  // Archivos en public/media/. Ejemplo: { src: "/media/gallery-01.jpg", type: "image" }
  // o { src: "/media/clip-01.mp4", type: "video" }
  gallery: Array.from({ length: 8 }, (_, i) => ({
    id: `img-${i + 1}`,
    src: "",
    alt: `Foto ${i + 1}`,
    type: "image" as const,
  })) as GalleryImage[],

  // Vídeo de fondo del Hero, por ejemplo "/media/hero.mp4". Vacío = sin vídeo.
  heroVideo: "",

  schedule: [
    { days: "Jueves", hours: "23:00 – 05:00" },
    { days: "Viernes – Sábado", hours: "23:30 – 06:30" },
    { days: "Domingo – Miércoles", hours: "Cerrado" },
  ] as ScheduleItem[],

  location: {
    address: "Calle Ejemplo 123, 28001 Madrid",
    mapsUrl: "https://maps.google.com/?q=Calle+Ejemplo+123+Madrid",
    phone: "+34 600 000 000",
    email: "info@heatclub.com",
  },

  whatsapp: {
    // Formato internacional sin "+" ni espacios
    number: "34600000000",
    vipMessage:
      "Hola, quiero reservar mesa VIP.\nMesa: {table}\nFecha: {date}\nPersonas: {guests}\nNombre: {name}\nTeléfono: {phone}",
  },

  social: [
    { name: "instagram", url: "https://instagram.com/heatclub" },
    { name: "tiktok", url: "https://tiktok.com/@heatclub" },
    { name: "facebook", url: "https://facebook.com/heatclub" },
    { name: "youtube", url: "https://youtube.com/@heatclub" },
  ] as SocialLink[],

  legal: [
    { label: "Aviso legal", href: "/legal/aviso-legal" },
    { label: "Política de privacidad", href: "/legal/privacidad" },
    { label: "Política de cookies", href: "/legal/cookies" },
  ] as NavLink[],

  legalText: {
    ageNotice: "Prohibida la entrada a menores de edad. Se solicitará DNI/documento acreditativo.",
    gdprNotice:
      "Tus datos se usan únicamente para gestionar tu reserva. Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a nuestro email.",
    gdprCheckbox: "He leído y acepto la política de privacidad.",
  },
};

export type ClubData = typeof clubData;
