import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Direction from "@/components/Direction";
import Pillars from "@/components/Pillars";
import ServicesJourney from "@/components/ServicesJourney";
import Collection from "@/components/Collection";
import Assurance from "@/components/Assurance";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Direction />
        <Pillars />
        <ServicesJourney />
        <Collection />
        <Process />
        <Assurance />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
