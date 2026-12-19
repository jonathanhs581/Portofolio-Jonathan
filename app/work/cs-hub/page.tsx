import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/ssr";
import { contact } from "../../../components/details";
import AssignmentDemo from "../../../components/AssignmentDemo";
import Inbox from "../../../components/Inbox";
import Contact from "../../../components/Contact";
import Header from "../../../components/Header";

export const metadata = {
  title: "CS-HUB | Jonathan Haposan Simanjuntak",
  description: "A shared WhatsApp inbox for support teams. Try a sample ticket queue and see how CS-HUB assigns conversations.",
};

export default function CaseStudy() {
  return (
    <>
      <Header inner />
      <main className="case wrap" id="main">
        <div className="case-title">
          <Link href="/#work" className="text-link"><ArrowLeft size={17} />Back to work</Link>
          <h1>CS-HUB</h1>
          <p>A shared WhatsApp inbox for small support teams.</p>
          <a href={contact.repo} target="_blank" rel="noreferrer" className="text-link">
            <GithubLogo size={21} /> View repository <ArrowUpRight size={17} />
          </a>
        </div>
        <figure className="case-figure">
          <a href="/work/inbox.webp" target="_blank" rel="noreferrer" className="preview" aria-label="Open the full-size inbox preview in a new tab"><Inbox /></a>
          <figcaption>CS-HUB inbox with sample conversations. <a href="/work/inbox.webp" target="_blank" rel="noreferrer">View full size</a></figcaption>
        </figure>
        <section className="reading">
          <h2>Who’s handling this chat?</h2>
          <p>I work in customer support. When a conversation changes hands, I need to know who replied last and what they promised the customer.</p>
          <p>I’m building CS-HUB so agents can see who owns each ticket, leave a note for a teammate and transfer the conversation with its history intact.</p>
        </section>
        <section className="reading">
          <h2>Assigning the next ticket</h2>
          <p>When automatic assignment is on, CS-HUB chooses the online agent with the fewest open tickets. Each team sets a limit per agent. If everyone is offline or at capacity, the ticket stays unassigned.</p>
          <p>This interactive example uses a limit of five tickets per person and simulated data.</p>
          <AssignmentDemo />
          <a href={contact.repo + "/blob/main/server/utils/autoAssign.ts"} className="text-link" target="_blank" rel="noreferrer">
            Read the assignment code <ArrowUpRight size={17}/>
          </a>
        </section>
        <section className="reading">
          <h2>How the inbox stays in sync</h2>
          <p>The React client shows each agent’s queue. On the server, Express handles requests and Prisma stores assignments in PostgreSQL. Socket.IO sends updates to connected teammates when a ticket changes hands.</p>
          <p>CS-HUB is still in development. The public repository includes the client, API and setup instructions.</p>
          <a href={contact.repo} className="ts-button" target="_blank" rel="noreferrer">Explore the code <ArrowUpRight size={18}/></a>
        </section>
      </main>
      <Contact />
    </>
  );
}
