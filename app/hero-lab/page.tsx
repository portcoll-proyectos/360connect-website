import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import HeroDial from "@/components/hero-lab/HeroDial";
import HeroConverge from "@/components/hero-lab/HeroConverge";
import HeroVoice from "@/components/hero-lab/HeroVoice";
import "./lab.css";

/* Página interna para comparar propuestas de hero. No se indexa. */
export const metadata: Metadata = {
  title: "Propuestas de hero",
  robots: { index: false, follow: false },
};

export default function HeroLab() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="lab">
        <HeroDial />
        <HeroConverge />
        <HeroVoice />
      </main>
    </>
  );
}
