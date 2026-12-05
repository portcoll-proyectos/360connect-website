import type { Metadata } from "next";
import { Check } from "lucide-react";
import CollectionCycle from "@/components/CollectionCycle";
import Sectors from "@/components/Sectors";
import { PageCta, PageHero, PageShell } from "@/components/PageShell";
import { relationship, valueProposition } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cobranza 360°",
  description:
    "El ciclo completo de la gestión de cobranza: preventiva, temprana, dura, de terreno, prejudicial y judicial, con un solo equipo y todos los canales.",
  alternates: { canonical: "/cobranza" },
};

export default function CollectionPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Cobranza 360°"
        title={
          <>
            De la prevención al juicio, <span className="hero-accent">con un solo equipo.</span>
          </>
        }
        text="Seis etapas que giran alrededor de tu cartera. Selecciona una para ver cómo la gestionamos y qué buscamos con ella."
      />

      <section className="page-sheet collection-page" aria-label="Ciclo de cobranza">
        <div className="container">
          <CollectionCycle />
        </div>
      </section>

      <Sectors />

      <section className="collection-promise" aria-labelledby="promesa-title">
        <div className="container collection-promise-grid">
          <div>
            <h2 id="promesa-title" className="vd-title" data-reveal>
              {valueProposition.headline}
            </h2>
            <ul className="collection-points" data-reveal-group>
              {valueProposition.points.map((point) => (
                <li key={point} data-reveal-item>
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="vd-card vd-card-dark collection-relationship" data-reveal>
            <h3>Cómo seguimos la operación contigo</h3>
            <dl>
              {relationship.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <PageCta
        title="¿En qué etapa está tu cartera?"
        text="Revisamos contigo la mora, los canales y las metas, y te proponemos cómo empezar."
        action="Hablemos de tu cartera"
      />
    </PageShell>
  );
}
