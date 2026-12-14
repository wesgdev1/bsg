import { contact, plans } from "@/data/site";
import { Icon } from "./Brand";

function CardArt() {
  return (
    <div className="art" aria-hidden="true">
      <svg className="waves" viewBox="0 0 1000 620" fill="none">
        <defs>
          <linearGradient id="light">
            <stop stopColor="#005aff" stopOpacity="0" />
            <stop offset=".49" stopColor="#338eff" />
            <stop offset=".8" stopColor="#146bff" />
            <stop offset="1" stopColor="#063594" />
          </linearGradient>
          <path
            id="wave"
            d="M0 475 C280 260 410 710 735 286 S1100 100 1230 130"
          />
        </defs>
        {Array.from({ length: 50 }, (_, i) => (
          <use
            key={i}
            href="#wave"
            transform={`translate(565 415) rotate(${i * 0.54 - 12}) translate(-565 -415)`}
            stroke="url(#light)"
            opacity={0.72 - i * 0.012}
            strokeWidth=".9"
          />
        ))}
      </svg>
      <div className="plastic">
        <svg viewBox="0 0 500 310" fill="white">
          <defs>
            <linearGradient id="metal" x2=".9" y2="1">
              <stop stopColor="#b0bdcc" />
              <stop offset=".35" stopColor="#fff" />
              <stop offset=".7" stopColor="#a8b6cb" />
              <stop offset="1" stopColor="#f2faff" />
            </linearGradient>
            <linearGradient id="line" x2=".8" y2="1">
              <stop stopColor="#fff" stopOpacity=".08" />
              <stop offset=".55" stopColor="#97e6ff" stopOpacity=".76" />
              <stop offset="1" stopColor="#91caff" stopOpacity=".15" />
            </linearGradient>
            <path
              id="arc"
              d="M-70 382C210 258 284 365 355 130S585 -16 645 58"
            />
          </defs>
          <g fill="none" stroke="url(#line)" strokeWidth=".9">
            {Array.from({ length: 66 }, (_, i) => (
              <use
                href="#arc"
                key={i}
                transform={`translate(${i * 1.1} ${i * 2.1}) rotate(${i * 0.44} 320 170)`}
              />
            ))}
          </g>
          <g transform="translate(32 29) scale(.94)">
            <path d="M0 33 15 3h10L10 33ZM14 33 29 3h10L24 33Zm14 0 7-14 7 14Z" />
            <text
              x="47"
              y="33"
              fontSize="39"
              fontWeight="820"
              letterSpacing="-2"
            >
              BSG
            </text>
          </g>
          <text
            x="465"
            y="51"
            textAnchor="end"
            fontSize="14"
            letterSpacing="2.6"
            fontWeight="550"
          >
            VIRTUAL
          </text>
          <g transform="translate(36 106)" stroke="#677da0" strokeWidth="1.2">
            <rect width="62" height="47" rx="9" fill="url(#metal)" />
            <path
              d="M22 0v9l-6 6v17l6 6v9M40 0v9l6 6v17l-6 6v9M0 15h16m30 0h16M0 31h16m30 0h16M22 9h18M22 38h18"
              fill="none"
            />
            <path
              d="M78 17q4 6 0 13m6-17q7 10 0 21m6-25q9 14 0 29m6-33q12 18 0 37"
              stroke="white"
              strokeWidth="3.1"
              strokeLinecap="round"
              fill="none"
            />
          </g>
          {Array.from({ length: 12 }, (_, i) => (
            <circle
              key={i}
              cx={42 + Math.floor(i / 4) * 98 + (i % 4) * 17}
              cy="201"
              r="5"
            />
          ))}
          <text
            x="330"
            y="212"
            fontSize="32"
            letterSpacing="4"
            fontWeight="500"
          >
            4829
          </text>
          <text
            x="35"
            y="272"
            fontSize="17"
            fontWeight="500"
            letterSpacing="2.5"
          >
            BSG PAY
          </text>
          <circle cx="408" cy="256" r="29" fill="#ff1834" />
          <circle cx="443" cy="256" r="29" fill="#ffae0c" />
          <path
            d="M425.5 233a29 29 0 0 1 0 46 29 29 0 0 1 0-46"
            fill="#ff6200"
          />
        </svg>
      </div>
      <div className="paypal">
        <svg viewBox="0 0 48 54">
          <path fill="#003087" d="M11 2h20q17 0 13 16-3 15-21 15h-4l-2 12H4z" />
          <path
            fill="#009cde"
            d="M19 14h17q14 0 10 15-3 12-16 12h-4l-2 11H13z"
          />
          <path fill="#012169" d="M16 33l3-19h17q5 0 8 2-2 17-21 17z" />
        </svg>
      </div>
      <div className="verified">
        <svg viewBox="0 0 82 90">
          <defs>
            <linearGradient id="glass" x2=".6" y2="1">
              <stop stopColor="#9defff" />
              <stop offset=".48" stopColor="#228aff" />
              <stop offset="1" stopColor="#003cd9" />
            </linearGradient>
          </defs>
          <path
            d="M41 3Q59 14 78 16V40Q77 69 41 87 5 69 4 40V16Q23 14 41 3Z"
            fill="url(#glass)"
            stroke="#a9deff"
            strokeWidth="2"
          />
          <path
            d="M41 10Q58 20 72 21V40Q71 65 41 80 11 65 10 40V21Q24 20 41 10Z"
            fill="#0362ec"
            fillOpacity=".35"
            stroke="#a5daff"
            strokeOpacity=".6"
          />
          <path
            d="m25 44 11 11 21-23"
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="pitch">
          <span className="location">
            <svg width="21" viewBox="0 0 24 16" aria-hidden="true">
              <path fill="#ffcd00" d="M0 0h24v6H0z" />
              <path fill="#124acb" d="M0 5.33h24V11H0z" />
              <path fill="#ef3340" d="M0 10.67h24V16H0z" />
              <path
                d="M6.5 10Q12 3.7 17.5 10"
                stroke="white"
                strokeDasharray=".8 1"
                fill="none"
              />
            </svg>
            Disponible en Venezuela
          </span>
          <h1>
            Tarjeta virtual
            <br />
            para verificar
            <br />
            tu <span>PayPal</span>
          </h1>
          <p>
            Obtén tu Mastercard virtual desde{" "}
            <strong>${plans[0].price} USD</strong>. Paga en bolívares por Pago
            Móvil y recibe asistencia paso a paso.
          </p>
          <div className="actions">
            <a className="btn primary" href={contact()}>
              Solicitar tarjeta <Icon name="arrow" />
            </a>
            <a className="btn" href="#servicios">
              Ver planes <Icon name="down" />
            </a>
          </div>
        </div>
        <CardArt />
      </div>
    </section>
  );
}
