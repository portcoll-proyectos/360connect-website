import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageCta, PageHero, PageShell } from "@/components/PageShell";
import { directionIcons, pillarIcons } from "@/components/icons";
import { capabilities, direction, pillars, relationship, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Propósito, misión, visión 2030 y enfoque de 360°Connect, la empresa de contact center y cobranza del Clúster Generación de Cartera de la Corporación Empresarial Eljuri.",
  alternates: { canonical: "/nosotros" },
};

const explore = [
  { href: "/servicios", title: "Servicios", text: "Contact center, back office y cobranza." },
  { href: "/cobranza", title: "Cobranza 360°", text: "Las seis etapas del ciclo, paso a paso." },
  { href: "/indicadores", title: "Indicadores", text: "La presentación con nuestros resultados." },
  { href: "/#contacto", title: "Contacto", text: "Cuéntanos sobre tu operación." },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Nosotros"
        title={
          <>
            Somos el enlace que transforma{" "}
            <span className="hero-accent">cada contacto en una oportunidad.</span>
          </>
        }
        text={`360°Connect es la empresa de contact center y gestión de cobranza del ${site.group}.`}
      />

      <section className="page-sheet about" aria-labelledby="direccion-title">
        <div className="container">
          <div className="vd-group">
            <h2 id="direccion-title" className="vd-title" data-reveal>
              Direccionamiento estratégico
            </h2>
            <ul className="vd-grid" data-reveal-group>
              {direction.map((item, index) => {
                const Icon = directionIcons[item.key];
                return (
                  <li
                    key={item.key}
                    id={item.key}
                    className={`vd-card${index === 0 ? " vd-card-dark" : ""}`}
                    data-reveal-item
                  >
                    <Icon className="vd-icon" size={28} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{item.label}</h3>
                    <p className="vd-lead">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="vd-group">
            <h2 className="vd-title" data-reveal>
              Nuestros pilares
            </h2>
            <ul className="vd-grid vd-grid-3" data-reveal-group>
              {pillars.map((pillar) => {
                const Icon = pillarIcons[pillar.key];
                return (
                  <li key={pillar.key} id={`pilar-${pillar.key}`} className="vd-card" data-reveal-item>
                    <Icon className="vd-icon" size={28} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="vd-group about-split">
            <div>
              <h2 className="vd-title" data-reveal>
                Cómo trabajamos contigo
              </h2>
              <dl className="about-relationship" data-reveal-group>
                {relationship.map((item) => (
                  <div key={item.title} data-reveal-item>
                    <dt>{item.title}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="vd-title" data-reveal>
                Lo que ponemos a tu servicio
              </h2>
              <ul className="about-capabilities" data-reveal-group>
                {capabilities.map((item) => (
                  <li key={item} data-reveal-item>
                    <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="vd-title about-explore-title" data-reveal>
            Sigue explorando
          </h2>
          <ul className="about-explore" data-reveal-group>
            {explore.map((item) => (
              <li key={item.href} data-reveal-item>
                <Link href={item.href} className="about-link">
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                  <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta
        title="Conversemos"
        text="Cuéntanos cómo es tu operación hoy y acordamos el siguiente paso."
      />
    </PageShell>
  );
}
