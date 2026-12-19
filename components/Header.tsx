"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { name, nav } from "./details";
import { Signature } from "./Signature";

export default function Header({ inner = false }: { inner?: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const root = inner ? "/" : "";
  return (
    <header id="top" className="header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap navwrap">
        <a href={root || "#top"} className="brand" aria-label={name + " home"} onClick={() => setOpen(false)}>
          <Signature />
        </a>
        <button ref={toggle} className="nav-toggle" aria-controls="navigation"
          aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <List size={28} />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "links shown" : "links"}>
          {nav.map(({ label, id }) => (
            <a key={id} className="nav-link" href={root + "#" + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={17} weight="bold" />
        </a>
      </div>
    </header>
  );
}
