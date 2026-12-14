import { seo } from "@/data/site";
export const metadata = seo(
  "/calculadora",
  "Calculadora de comisiones PayPal en Venezuela | BSG",
  "Estima cuánto enviar o recibir por PayPal en USD. Ajusta el porcentaje y la comisión fija según tu transacción.",
);
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
