import type { Metadata } from "next";

export const origin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://bsg-pay.vercel.app",
).origin;
export const phone = "573104430801";
export const contact = (
  message = "Quiero solicitar una tarjeta virtual para PayPal.",
) =>
  "https://wa.me/" +
  phone +
  "?text=" +
  encodeURIComponent("¡Hola, BSG! " + message);

export const plans = [
  { name: "Básica", years: 3, price: 7 },
  { name: "Recomendada", years: 5, price: 10 },
  { name: "Premium", years: 8, price: 12 },
];

export function seo(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "es_VE",
      siteName: "BSG",
      type: path.startsWith("/blog/") ? "article" : "website",
      images: [
        {
          url: "/bsg.png",
          width: 1200,
          height: 630,
          alt: "BSG · Tarjetas virtuales para PayPal",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/bsg.png"],
    },
  };
}
