import { clubData } from "../config/clubData";

export const formatDate = (iso: string, locale: string, opts?: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(
    locale,
    opts ?? { weekday: "short", day: "2-digit", month: "short" }
  );

export const formatPrice = (value: number) => `${value}${clubData.currency}`;

export const whatsappUrl = (message: string) =>
  `https://wa.me/${clubData.whatsapp.number}?text=${encodeURIComponent(message)}`;
