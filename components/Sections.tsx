import Link from "next/link";
import { ArrowRight, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/ssr";
import Inbox from "./Inbox";
import { contact } from "./details";

export function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-heading">
      <div className="wrap">
        <h2 id="work-heading">Selected work</h2>
        <article className="feature">
          <Link href="/work/cs-hub" className="preview" aria-label="Read the CS-HUB case study">
            <Inbox />
          </Link>
          <div className="project-copy">
            <h3>CS-HUB</h3>
            <p>When several agents share a WhatsApp number, it’s easy to lose track of who’s replying. I built a queue where agents can take a chat, leave a private note and hand it over to a teammate.</p>
            <p className="stack">React, TypeScript, Express, Socket.IO and PostgreSQL</p>
            <div className="case-actions">
              <Link href="/work/cs-hub" className="text-link study-link">Read case study <ArrowRight size={18} /></Link>
              <a href={contact.repo} target="_blank" rel="noreferrer" className="text-link"><GithubLogo size={20}/> Source code <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </article>
        <section className="in-progress" aria-labelledby="private-heading">
          <h3 id="private-heading">Private projects in progress</h3>
          <div className="private-work">
            <article><h4>Eventix</h4><p>An event management platform for booking tickets to concerts and other events.</p></article>
            <article><h4>Quick Role</h4><p>A job board for browsing open positions.</p></article>
          </div>
        </section>
      </div>
    </section>
  );
}

export function Background() {
  return (
    <div className="wrap background">
      <section id="about" className="about">
        <h2>About me</h2>
        <div>
          <p className="personal">I came to web development through customer support and QA.</p>
          <p>I’m Jonathan Haposan Simanjuntak, based in South Tangerang, Indonesia. Before I wrote code, I worked at a hotel front desk and a fitness studio. At Triple One Global, I started testing web apps and reporting bugs alongside my support shifts.</p>
          <p>These days I work with React and TypeScript on the front end, and Node.js and PostgreSQL on the back end.</p>
        </div>
      </section>
      <section id="experience" className="experience">
        <h2>Experience</h2>
        <div>
          <article>
            <div className="job"><h3>Triple One Global</h3><span>Aug 2024 to present</span></div>
            <h4>Customer Service &amp; Operations Specialist</h4>
            <p>I handle support tickets for ZYM Mobile Singapore, monitor AWS alerts and test web features before release.</p>
          </article>
          <section className="education">
            <h3>Education &amp; training</h3>
            <p>I’m studying Information Systems at Universitas Terbuka and full-stack web development at Purwadhika. I previously studied meteorology at Institut Teknologi Bandung.</p>
            <p className="qualification">AWS Certified Cloud Practitioner</p>
          </section>
        </div>
      </section>
    </div>
  );
}
