import { Icon } from "./Brand";

const features = [
  ["bolt", "Entrega digital", "Directo a tu WhatsApp"],
  ["shield", "Privacidad", "Sin compartir tu contraseña"],
  ["card", "Pago único", "Sin cuotas mensuales"],
  ["headset", "Soporte personalizado", "Te guiamos en español"],
] as const;

export default function Benefits() {
  return (
    <ul className="wrap benefits">
      {features.map(([icon, title, text]) => (
        <li key={title}>
          <i>
            <Icon name={icon} />
          </i>
          <div>
            <strong>{title}</strong>
            {text}
          </div>
        </li>
      ))}
    </ul>
  );
}
