import Link from "next/link";
import { Brand } from "./Brand";
import { contact } from "@/data/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="bar">
          <Brand />
          <Link href="/#servicios">Planes</Link>
          <Link href="/calculadora">Calculadora</Link>
          <Link href="/blog">Blog</Link>
          <a href="https://instagram.com/bsg_pay">Instagram</a>
          <a href={contact()}>WhatsApp</a>
        </div>
        <small>
          © {new Date().getFullYear()} BSG. Servicio independiente sin
          afiliación con PayPal. La aprobación de tu cuenta depende de PayPal.
        </small>
      </div>
    </footer>
  );
}
