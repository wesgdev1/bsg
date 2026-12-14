import { seo } from "@/data/site";
export const metadata = seo(
  "/blog",
  "Guías sobre PayPal en Venezuela | BSG",
  "Aprende a vincular una tarjeta virtual y consulta los pasos de confirmación de PayPal en Venezuela.",
);
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
