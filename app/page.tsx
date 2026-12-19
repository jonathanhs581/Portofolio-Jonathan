import Header from "../components/Header";
import Hero from "../components/Hero";
import Contact from "../components/Contact";
import { Work, Background } from "../components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Background />
      </main>
      <Contact />
    </>
  );
}
