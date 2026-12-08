import type { Metadata } from "next";
import DeckFrame from "@/components/DeckFrame";
import { PageCta, PageHero, PageShell } from "@/components/PageShell";
import { indicatorsDeck } from "@/lib/content";

/* La presentación trae estados financieros y datos por cliente: no se indexa
   (ni esta página ni el HTML de la presentación) y no está en el sitemap. */
export const metadata: Metadata = {
  title: "Indicadores",
  description: "Gestión 2026, planificación y plan de negocios 2027 de 360°Connect.",
  alternates: { canonical: "/indicadores" },
  robots: { index: false, follow: false },
};

export default function IndicatorsPage() {
  return (
    <PageShell>
      <PageHero kicker="Indicadores" title={indicatorsDeck.title} text={indicatorsDeck.text} />
      <section className="page-sheet deck-section" aria-label="Presentación">
        <div className="container">
          <DeckFrame src={indicatorsDeck.src} title={indicatorsDeck.title} />
        </div>
      </section>
      <PageCta
        title="¿Quieres revisarlo con nuestro equipo?"
        text="Agenda una reunión y conversamos sobre los resultados que podemos lograr juntos."
      />
    </PageShell>
  );
}
