import Image from "next/image";
import { ArrowDown, GithubLogo, MapPin } from "@phosphor-icons/react/ssr";
import { contact, name } from "./details";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="scenery" aria-hidden="true" />
      <div className="wrap intro">
        <div className="bio">
          <h1 id="name">Jonathan<br/>Haposan<span className="visually-hidden"> Simanjuntak</span></h1>
          <p className="role">Junior Full-Stack Developer</p>
          <p className="lead">
            I handle hundreds of support tickets a day. That’s what led me to build CS‑HUB, a shared WhatsApp inbox for small teams.
          </p>
          <div className="hero-actions">
            <a href="#work" className="ts-button">View my work <ArrowDown weight="bold" size={18} /></a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="text-link">
              <GithubLogo size={23} weight="fill"/> GitHub
            </a>
          </div>
          <p className="location"><MapPin size={18} weight="regular" aria-hidden="true"/> {contact.location}</p>
        </div>
        <div className="portrait">
          <Image src="/jonathan.webp" alt={name} width={760}
            height={1024} unoptimized preload />
        </div>
      </div>
    </section>
  );
}
