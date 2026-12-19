import { ArrowUp, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/ssr";
import { contact, name } from "./details";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <section aria-labelledby="get-in-touch" className="contact-inner">
          <h2 id="get-in-touch">Get in touch</h2>
          <p>I’m looking for a junior full-stack role. If your team is hiring, I’d love to hear what you’re working on.</p>
          <div className="address">
            <a id="email-link" href={"mailto:" + contact.email}>{contact.email}</a>
            <CopyEmail />
          </div>
        </section>
        <div className="closing">
          <span>© {new Date().getFullYear()} {name}</span>
          <a href={contact.github} target="_blank" rel="noreferrer" className="text-link"><GithubLogo size={20} />GitHub <ArrowUpRight size={16}/></a>
          <a className="text-link" href="#top">Back to top <ArrowUp size={17}/></a>
        </div>
      </div>
    </footer>
  );
}
