import { plans, contact } from "@/data/site";
import { Icon } from "./Brand";

export default function Services() {
  return (
    <section className="block" id="servicios">
      <span className="eyebrow">Planes BSG</span>
      <h2>Elige la vigencia de tu tarjeta</h2>
      <div className="grid">
        {plans.map(({ name, years, price }) => (
          <article className="panel" key={name}>
            <h3>{name}</h3>
            <p>Tarjeta virtual de {years} años</p>
            <div className="price">
              ${price} <small>USD · pago único</small>
            </div>
            <a
              className={name === "Recomendada" ? "btn primary" : "btn"}
              href={contact(
                `Quiero solicitar la tarjeta ${name} de ${years} años por $${price} USD.`,
              )}
            >
              Solicitar tarjeta <Icon name="arrow" />
            </a>
          </article>
        ))}
      </div>
      <p>
        La vigencia corresponde a la tarjeta. PayPal determina los requisitos de
        verificación de tu cuenta.
      </p>
    </section>
  );
}
