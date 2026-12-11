import type { L10n } from "./i18n";

export interface ClubEvent {
  id: string;
  title: L10n;
  date: string; // ISO: YYYY-MM-DD
  doors: string;
  djs: string[];
  genre: L10n;
  price: number;
  ticketUrl: string;
  featured?: boolean;
  soldOut?: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: L10n;
}

export interface ScheduleItem {
  days: L10n;
  hours: string;
}

export interface SocialLink {
  name: "instagram" | "tiktok" | "facebook" | "youtube";
  url: string;
}

export interface NavLink {
  label: L10n;
  href: string;
}

export interface Offering {
  image: string;
  title: L10n;
  description: L10n;
}

export interface AboutSection {
  title: L10n;
  paragraphs: L10n<string[]>;
}

export interface OfferingsSection {
  title: L10n;
  items: Offering[];
}

export const clubData = {
  name: "HEAT",
  tagline: {
    es: "Noche. Música. Sin límites.",
    pt: "Noite. Música. Sem limites.",
    en: "Night. Music. No limits.",
  } as L10n,
  description: {
    es: "La discoteca de referencia de la ciudad. Los mejores DJs, cada fin de semana.",
    pt: "A casa noturna de referência da cidade. Os melhores DJs, todo fim de semana.",
    en: "The city's reference nightclub. The best DJs, every weekend.",
  } as L10n,
  currency: "€",
  minAge: 18,

  navLinks: [
    { label: { es: "Quiénes somos", pt: "Quem somos", en: "About us" }, href: "#quienes-somos" },
    { label: { es: "Qué ofrecemos", pt: "O que oferecemos", en: "What we offer" }, href: "#ofrecemos" },
    { label: { es: "Galería", pt: "Galeria", en: "Gallery" }, href: "#galeria" },
    { label: { es: "Contacto", pt: "Contato", en: "Contact" }, href: "#contacto" },
  ] as NavLink[],

  events: [
    {
      id: "ev-1",
      title: { es: "HEAT Opening Night", pt: "HEAT Opening Night", en: "HEAT Opening Night" },
      date: "2026-12-12",
      doors: "23:30",
      djs: ["DJ Alpha", "DJ Bravo"],
      genre: { es: "House / Techno", pt: "House / Techno", en: "House / Techno" },
      price: 15,
      ticketUrl: "https://example.com/tickets/ev-1",
      featured: true,
    },
    {
      id: "ev-2",
      title: { es: "Latin Fever", pt: "Latin Fever", en: "Latin Fever" },
      date: "2026-12-19",
      doors: "23:30",
      djs: ["DJ Charlie"],
      genre: { es: "Reggaeton / Latin", pt: "Reggaeton / Latin", en: "Reggaeton / Latin" },
      price: 12,
      ticketUrl: "https://example.com/tickets/ev-2",
    },
    {
      id: "ev-3",
      title: { es: "Nochevieja HEAT", pt: "Réveillon HEAT", en: "New Year's Eve HEAT" },
      date: "2026-12-31",
      doors: "00:30",
      djs: ["DJ Delta", "DJ Echo", "DJ Foxtrot"],
      genre: { es: "Open Format", pt: "Formato aberto", en: "Open format" },
      price: 40,
      ticketUrl: "https://example.com/tickets/ev-3",
      soldOut: false,
    },
    {
      id: "ev-4",
      title: { es: "Retro 90s", pt: "Retro 90s", en: "Retro 90s" },
      date: "2027-01-09",
      doors: "23:00",
      djs: ["DJ Golf"],
      genre: { es: "90s / 2000s", pt: "90s / 2000s", en: "90s / 2000s" },
      price: 10,
      ticketUrl: "https://example.com/tickets/ev-4",
    },
  ] as ClubEvent[],

  about: {
    title: { es: "Quiénes somos", pt: "Quem somos", en: "About us" },
    paragraphs: {
      es: [
        "HEAT nace con una idea simple: una noche intensa de principio a fin",
        "Situada en una ubicación privilegiada en el corazón de Madrid, [HEAT Madrid](https://www.instagram.com/heat_madrid/) redefine el concepto de club nocturno. Nuestro espacio de **dos plantas** combina una pista principal vibrante con exclusivos reservados VIP, ofreciendo el equilibrio perfecto entre elegancia, diversión y cercanía.",
      ],
      pt: [
        "HEAT nasce com uma ideia simples: uma noite intensa do início ao fim",
        "Localizada em uma posição privilegiada no coração de Madrid, [HEAT Madrid](https://www.instagram.com/heat_madrid/) redefine o conceito de clube noturno. Nosso espaço de **dois andares** combina uma pista principal vibrante com reservados VIP exclusivos, oferecendo o equilíbrio perfeito entre elegância, diversão e proximidade.",
      ],
      en: [
        "HEAT was born from a simple idea: an intense night from start to finish",
        "Located in a privileged spot in the heart of Madrid, [HEAT Madrid](https://www.instagram.com/heat_madrid/) redefines the nightclub concept. Our **two-floor** space combines a vibrant main dance floor with exclusive VIP areas, offering the perfect balance of elegance, fun and closeness.",
      ],
    },
  } as AboutSection,

  offerings: {
    title: { es: "Qué ofrecemos", pt: "O que oferecemos", en: "What we offer" },
    items: [
      {
        image: "/media/brindis-detalle.jpeg",
        title: { es: "Noches temáticas", pt: "Noites temáticas", en: "Themed nights" },
        description: {
          es: "Producciones especiales, lanzamientos y fiestas de temporada.",
          pt: "Produções especiais, lançamentos e festas de temporada.",
          en: "Special productions, launches and seasonal parties.",
        },
      },
      {
        image: "/media/mesa-royal-bliss.jpeg",
        title: { es: "Barra premium", pt: "Balcão premium", en: "Premium bar" },
        description: {
          es: "Cócteles de autor y botellas selectas para compartir.",
          pt: "Coquetéis autorais e garrafas selecionadas para compartilhar.",
          en: "Signature cocktails and select bottles to share.",
        },
      },
      {
        image: "/media/sala-privada.jpeg",
        title: { es: "Zonas privadas", pt: "Áreas privadas", en: "Private areas" },
        description: {
          es: "Espacios exclusivos para grupos y celebraciones.",
          pt: "Espaços exclusivos para grupos e celebrações.",
          en: "Exclusive spaces for groups and celebrations.",
        },
      },
    ],
  } as OfferingsSection,

  // Archivos en public/media/. Ejemplo: { id: "barra", src: "/media/barra.jpeg", alt: "Barra" }
  gallery: [
    { id: "champagne-vertido", src: "/media/champagne-vertido.jpeg", alt: { es: "Copa de champagne siendo servida", pt: "Taça de champanhe sendo servida", en: "Champagne glass being poured" } },
    { id: "neon-fachada", src: "/media/neon-fachada.jpeg", alt: { es: "Neón HEAT en la fachada", pt: "Neon HEAT na fachada", en: "HEAT neon sign on the facade" } },
    { id: "barra-copas", src: "/media/barra-copas.jpeg", alt: { es: "Barra con copas boca abajo", pt: "Balcão com taças viradas para baixo", en: "Bar with glasses turned upside down" } },
    { id: "botella-ruinart-blanc", src: "/media/botella-ruinart-blanc.jpeg", alt: { es: "Botella Ruinart Blanc de Blancs", pt: "Garrafa Ruinart Blanc de Blancs", en: "Ruinart Blanc de Blancs bottle" } },
    { id: "botella-ruinart-rose", src: "/media/botella-ruinart-rose.jpeg", alt: { es: "Botella Ruinart Rosé", pt: "Garrafa Ruinart Rosé", en: "Ruinart Rosé bottle" } },
    { id: "cubo-moet-azul", src: "/media/cubo-moet-azul.jpeg", alt: { es: "Cubo de hielo con Moët & Chandon", pt: "Balde de gelo com Moët & Chandon", en: "Ice bucket with Moët & Chandon" } },
    { id: "neon-jack-daniels", src: "/media/neon-jack-daniels.jpeg", alt: { es: "Neón Jack Daniel's", pt: "Neon Jack Daniel's", en: "Jack Daniel's neon sign" } },
    { id: "mesa-royal-bliss", src: "/media/mesa-royal-bliss.jpeg", alt: { es: "Mesa con cubo de champagne", pt: "Mesa com balde de champanhe", en: "Table with champagne bucket" } },
    { id: "neon-azul", src: "/media/neon-azul.jpeg", alt: { es: "Neón azul HEAT", pt: "Neon azul HEAT", en: "Blue HEAT neon sign" } },
    { id: "cubo-moet-rosa", src: "/media/cubo-moet-rosa.jpeg", alt: { es: "Cubo de hielo con Moët y Ruinart", pt: "Balde de gelo com Moët e Ruinart", en: "Ice bucket with Moët and Ruinart" } },
    { id: "sala-privada", src: "/media/sala-privada.jpeg", alt: { es: "Sala privada", pt: "Sala privativa", en: "Private room" } },
    { id: "botella-moet-imperial", src: "/media/botella-moet-imperial.jpeg", alt: { es: "Botella Moët Imperial en hielo", pt: "Garrafa Moët Imperial no gelo", en: "Moët Imperial bottle on ice" } },
    { id: "mesa-reservado", src: "/media/mesa-reservado.jpeg", alt: { es: "Mesa reservada con botellas", pt: "Mesa reservada com garrafas", en: "Reserved table with bottles" } },
    { id: "brindis-copas", src: "/media/brindis-copas.jpeg", alt: { es: "Brindis con copas", pt: "Brinde com taças", en: "Toast with glasses" } },
    { id: "brindis-detalle", src: "/media/brindis-detalle.jpeg", alt: { es: "Detalle de brindis", pt: "Detalhe do brinde", en: "Toast detail" } },
    { id: "cajas-red-bull", src: "/media/cajas-red-bull.jpeg", alt: { es: "Cajas de Red Bull", pt: "Caixas de Red Bull", en: "Red Bull crates" } },
  ] as GalleryImage[],

  // Vídeo de fondo del Hero, por ejemplo "/media/hero.mp4". Vacío = sin vídeo.
  heroVideo: "",

  schedule: [
    { days: { es: "Domingo – Jueves", pt: "Domingo – Quinta", en: "Sunday – Thursday" }, hours: "18:00 – 05:30" },
    { days: { es: "Viernes – Sábado", pt: "Sexta – Sábado", en: "Friday – Saturday" }, hours: "18:00 – 06:00" },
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
    { label: { es: "Aviso legal", pt: "Aviso legal", en: "Legal notice" }, href: "/legal/aviso-legal" },
    { label: { es: "Política de privacidad", pt: "Política de privacidade", en: "Privacy policy" }, href: "/legal/privacidad" },
    { label: { es: "Política de cookies", pt: "Política de cookies", en: "Cookie policy" }, href: "/legal/cookies" },
  ] as NavLink[],

  legalText: {
    ageNotice: {
      es: "Prohibida la entrada a menores de edad. Se solicitará DNI/documento acreditativo.",
      pt: "Entrada proibida para menores de idade. Será solicitado documento de identidade comprovativo.",
      en: "No entry for minors. An ID document will be requested.",
    },
    gdprNotice: {
      es: "Tus datos se usan únicamente para gestionar tu reserva. Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a nuestro email.",
      pt: "Seus dados são usados apenas para gerenciar sua reserva. Você pode exercer seus direitos de acesso, retificação e exclusão escrevendo para nosso e-mail.",
      en: "Your data is used only to manage your booking. You can exercise your rights of access, rectification and erasure by writing to our email.",
    },
    gdprCheckbox: {
      es: "He leído y acepto la política de privacidad.",
      pt: "Li e aceito a política de privacidade.",
      en: "I have read and accept the privacy policy.",
    },
  },
};

export type ClubData = typeof clubData;

export const whatsappUrl = `https://wa.me/${clubData.whatsapp.number}`;
