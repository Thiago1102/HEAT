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

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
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

export interface Offering {
  image: string;
  title: string;
  description: string;
}

export interface AboutSection {
  title: string;
  paragraphs: string[];
}

export interface OfferingsSection {
  title: string;
  items: Offering[];
}

export const clubData = {
  name: "HEAT",
  tagline: "Noche. Música. Sin límites.",
  description: "La discoteca de referencia de la ciudad. Los mejores DJs, cada fin de semana.",
  currency: "€",
  locale: "es-ES",
  minAge: 18,

  navLinks: [
    { label: "Quiénes somos", href: "#quienes-somos" },
    { label: "Qué ofrecemos", href: "#ofrecemos" },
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

  about: {
    paragraphs: [
      "HEAT nace con una idea simple: una noche intensa de principio a fin",
      "Situada en una ubicación privilegiada en el corazón de Madrid, [HEAT Madrid](https://www.instagram.com/heat_madrid/) redefine el concepto de club nocturno. Nuestro espacio de **dos plantas** combina una pista principal vibrante con exclusivos reservados VIP, ofreciendo el equilibrio perfecto entre elegancia, diversión y cercanía.",
    ],
  } as AboutSection,

  offerings: {
    title: "Qué ofrecemos",
    items: [
      { image: "/media/brindis-detalle.jpeg", title: "Noches temáticas", description: "Producciones especiales, lanzamientos y fiestas de temporada." },
      { image: "/media/mesa-royal-bliss.jpeg", title: "Barra premium", description: "Cócteles de autor y botellas selectas para compartir." },
      { image: "/media/sala-privada.jpeg", title: "Zonas privadas", description: "Espacios exclusivos para grupos y celebraciones." },
    ],
  } as OfferingsSection,

  // Archivos en public/media/. Ejemplo: { id: "barra", src: "/media/barra.jpeg", alt: "Barra" }
  gallery: [
    { id: "champagne-vertido", src: "/media/champagne-vertido.jpeg", alt: "Copa de champagne siendo servida" },
    { id: "neon-fachada", src: "/media/neon-fachada.jpeg", alt: "Neón HEAT en la fachada" },
    { id: "barra-copas", src: "/media/barra-copas.jpeg", alt: "Barra con copas boca abajo" },
    { id: "botella-ruinart-blanc", src: "/media/botella-ruinart-blanc.jpeg", alt: "Botella Ruinart Blanc de Blancs" },
    { id: "botella-ruinart-rose", src: "/media/botella-ruinart-rose.jpeg", alt: "Botella Ruinart Rosé" },
    { id: "cubo-moet-azul", src: "/media/cubo-moet-azul.jpeg", alt: "Cubo de hielo con Moët & Chandon" },
    { id: "neon-jack-daniels", src: "/media/neon-jack-daniels.jpeg", alt: "Neón Jack Daniel's" },
    { id: "mesa-royal-bliss", src: "/media/mesa-royal-bliss.jpeg", alt: "Mesa con cubo de champagne" },
    { id: "neon-azul", src: "/media/neon-azul.jpeg", alt: "Neón azul HEAT" },
    { id: "cubo-moet-rosa", src: "/media/cubo-moet-rosa.jpeg", alt: "Cubo de hielo con Moët y Ruinart" },
    { id: "sala-privada", src: "/media/sala-privada.jpeg", alt: "Sala privada" },
    { id: "botella-moet-imperial", src: "/media/botella-moet-imperial.jpeg", alt: "Botella Moët Imperial en hielo" },
    { id: "mesa-reservado", src: "/media/mesa-reservado.jpeg", alt: "Mesa reservada con botellas" },
    { id: "brindis-copas", src: "/media/brindis-copas.jpeg", alt: "Brindis con copas" },
    { id: "brindis-detalle", src: "/media/brindis-detalle.jpeg", alt: "Detalle de brindis" },
    { id: "cajas-red-bull", src: "/media/cajas-red-bull.jpeg", alt: "Cajas de Red Bull" },
  ] as GalleryImage[],

  // Vídeo de fondo del Hero, por ejemplo "/media/hero.mp4". Vacío = sin vídeo.
  heroVideo: "",

  schedule: [
    { days: "Jueves", hours: "23:00 – 05:00" },
    { days: "Viernes – Sábado", hours: "23:30 – 06:30" },
    { days: "Domingo – Miércoles", hours: "Cerrado" },
  ] as ScheduleItem[],

  location: {
    address: "C. del Poeta Joan Maragall, 38, Tetuán, 28020 Madrid",
    mapsUrl:
      "https://www.google.com/maps/place//data=!4m2!3m1!1s0xd4229d67bc7590b:0xa5a38b41140504ed?sa=X&ved=1t:8290&ictx=111",
    embedUrl:
      "https://www.google.com/maps?q=C.+del+Poeta+Joan+Maragall,+38,+28020+Madrid&z=15&output=embed",
    phone: "+34 600 000 000",
    email: "info@heatclub.com",
  },

  contact: {
    nearby: "Santiago Bernabéu",
    instagramUrl: "https://www.instagram.com/heat_madrid/",
  },

  whatsapp: {
    // Formato internacional sin "+" ni espacios
    number: "34600000000",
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

export const whatsappUrl = `https://wa.me/${clubData.whatsapp.number}`;
