"use client";
import { useState } from "react";
import Link from "next/link";

export default function Calculator() {
  const [rate, setRate] = useState("5.4");
  const [fee, setFee] = useState("0.30");
  const [send, setSend] = useState("");
  const [receive, setReceive] = useState("");
  const valid =
    rate !== "" && fee !== "" && +rate >= 0 && +rate < 100 && +fee >= 0;
  const factor = 1 - Number(rate) / 100;
  function result(value: string, inverse: boolean) {
    if (!valid || !value) return null;
    const amount = Number(value);
    const total = inverse
      ? (amount + Number(fee)) / factor
      : amount * factor - Number(fee);
    if (amount <= 0 || total < 0 || !Number.isFinite(total))
      return <strong>Revisa el monto y las comisiones.</strong>;
    return (
      <>
        <strong>
          {inverse ? "Debes enviar" : "Recibirás"} ${total.toFixed(2)}
        </strong>
        Comisión estimada ${Math.abs(total - amount).toFixed(2)}
      </>
    );
  }
  return (
    <main className="wrap narrow block">
      <span className="eyebrow">Herramientas BSG</span>
      <h1>Calculadora de comisiones PayPal</h1>
      <p>
        Usa las tarifas que correspondan a tu cuenta y tipo de operación. Los
        valores iniciales son un ejemplo.
      </p>
      <div className="panel">
        <div className="fields">
          <label>
            Comisión (%)
            <input
              type="number"
              min="0"
              max="99.99"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </label>
          <label>
            Tarifa fija (USD)
            <input
              type="number"
              min="0"
              step="0.01"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
            />
          </label>
          <label>
            Quiero enviar (USD)
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={send}
              onChange={(e) => setSend(e.target.value)}
            />
            <output>{result(send, false)}</output>
          </label>
          <label>
            Quiero recibir (USD)
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={receive}
              onChange={(e) => setReceive(e.target.value)}
            />
            <output>{result(receive, true)}</output>
          </label>
        </div>
        {!valid && (
          <p>
            Ingresa una comisión entre 0 y menos de 100 % y una tarifa fija de
            cero o más.
          </p>
        )}
      </div>
      <p>
        ¿Necesitas una tarjeta virtual?{" "}
        <Link href="/#servicios">Ver planes de BSG</Link>
      </p>
    </main>
  );
}
