"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand, Icon } from "./Brand";
import { contact } from "@/data/site";

const links = [
  ["/", "Inicio"],
  ["/#proceso", "Cómo funciona"],
  ["/#servicios", "Planes"],
  ["/calculadora", "Calculadora"],
  ["/#preguntas", "Preguntas frecuentes"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <nav id="nav" className={open ? "open" : ""}>
          {links.map(([url, label]) => (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a
          className="btn support"
          href={contact("Tengo una consulta sobre las tarjetas virtuales.")}
        >
          <Icon name="chat" />
          WhatsApp
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Menú"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
