import Link from "next/link";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import { origin, plans, phone, seo, contact } from "@/data/site";

export const metadata = seo(
  "/",
  "Tarjeta virtual para verificar PayPal en Venezuela | BSG",
  "Solicita tu Mastercard virtual desde $7 USD para verificar PayPal en Venezuela. Paga en bolívares por Pago Móvil y recibe ayuda por WhatsApp.",
);

const questions = [
  [
    "¿Cómo puedo pagar desde Venezuela?",
    "Puedes pagar en bolívares por Pago Móvil. Antes de transferir, pide a BSG el monto actualizado en bolívares y los datos de pago por WhatsApp. También aceptamos transferencias en dólares, PayPal y, en Colombia, Nequi y Bancolombia.",
  ],
  [
    "¿Tengo que compartir mi contraseña de PayPal?",
    "No. Tú vinculas la tarjeta desde tu cuenta. Nunca compartas tu contraseña ni los códigos de inicio de sesión.",
  ],
  [
    "¿La tarjeta garantiza que PayPal verifique mi cuenta?",
    "No. Confirmar una tarjeta y verificar tu identidad son procesos distintos. PayPal decide si acepta la tarjeta y puede solicitar documentación adicional.",
  ],
  [
    "¿Qué hago si PayPal pide confirmar la tarjeta?",
    "Consulta la opción de confirmación en tu Cartera. Si PayPal hace un cargo con un código, necesitarás acceso al movimiento de la tarjeta. Pregunta a BSG cómo consultarlo antes de comprar.",
  ],
  [
    "¿Puedo usar la tarjeta para compras o retiros?",
    "Estos planes están pensados para la vinculación con PayPal. Si necesitas hacer compras, recargas o retiros, consulta primero la disponibilidad de esas funciones con BSG.",
  ],
];

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Tarjeta virtual para verificar PayPal en Venezuela",
  url: origin,
  areaServed: { "@type": "Country", name: "Venezuela" },
  provider: {
    "@type": "Organization",
    name: "BSG",
    url: origin,
    telephone: "+" + phone,
    sameAs: ["https://instagram.com/bsg_pay"],
  },
  offers: plans.map(({ name, price, years }) => ({
    "@type": "Offer",
    price,
    priceCurrency: "USD",
    url: origin + "/#servicios",
    name: name + " · " + years + " años",
  })),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <Hero />
      <Benefits />
      <div className="wrap">
        <section className="block" id="proceso">
          <span className="eyebrow">Cómo funciona</span>
          <h2>Tu tarjeta en tres pasos</h2>
          <div className="grid">
            <article>
              <b>01</b>
              <h3>Elige tu plan</h3>
              <p>
                Selecciona la vigencia y confirma con BSG el precio en bolívares
                y las condiciones de uso.
              </p>
            </article>
            <article>
              <b>02</b>
              <h3>Paga y recibe tu tarjeta</h3>
              <p>
                Realiza el pago por el método acordado. Recibirás por WhatsApp
                los datos de tu tarjeta virtual.
              </p>
            </article>
            <article>
              <b>03</b>
              <h3>Vincúlala en PayPal</h3>
              <p>
                Entra en tu Cartera, agrega tu tarjeta y sigue los pasos que
                indique PayPal.{" "}
                <Link href="/blog/beneficios-verificar-cuenta-paypal">
                  Leer la guía
                </Link>
              </p>
            </article>
          </div>
        </section>
        <Services />
        <section className="block narrow" id="preguntas">
          <span className="eyebrow">PayPal en Venezuela</span>
          <h2>Preguntas frecuentes</h2>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <a
            className="btn"
            href={contact("Tengo una pregunta sobre las tarjetas.")}
          >
            Consultar por WhatsApp
          </a>
        </section>
      </div>
    </main>
  );
}
