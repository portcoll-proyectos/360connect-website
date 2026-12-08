import type { Metadata } from "next";
import VideoButton from "@/components/VideoButton";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageCta, PageHero, PageShell } from "@/components/PageShell";
import { serviceIcons } from "@/components/serviceIcons";
import Process from "@/components/Process";
import { services, serviceVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Ventas, back office, customer experience y cobranza 360°: el portafolio de servicios de 360°Connect.",
  alternates: { canonical: "/servicios" },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Servicios"
        title={
          <>
            Contact center y cobranza, <span className="hero-accent">en una sola operación.</span>
          </>
        }
        text="Cada servicio se contrata por separado o se integra con los demás en una solución de punta a punta."
      />

      <section className="page-sheet svc" aria-label="Portafolio de servicios">
        <div className="container">
          <nav className="svc-index" aria-label="Ir a un servicio">
            <ul>
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                return (
                  <li key={service.slug}>
                    <a href={`#${service.slug}`}>
                      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="svc-block"
                aria-labelledby={`${service.slug}-title`}
              >
                <header className="svc-head" data-reveal>
                  <div>
                    <p className="svc-line">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      {service.line}
                    </p>
                    <h2 id={`${service.slug}-title`}>{service.title}</h2>
                  </div>
                  <div className="svc-summary-wrap">
                    <p className="svc-summary">{service.summary}</p>
                    {serviceVideos[service.slug] ? (
                      <VideoButton video={serviceVideos[service.slug]} label={`Ver el video de ${service.title}`} />
                    ) : null}
                  </div>
                </header>

                <ol className="svc-offers" data-reveal-group>
                    {service.offers.map((offer, index) => {
                      const isProduct = service.offerKind === "producto";
                      return (
                      <li key={offer.title} className="vd-card svc-offer" data-reveal-item>
                        <div className="svc-offer-top">
                          <span className="svc-offer-step">
                            {isProduct ? "Producto" : `Fase ${index + 1}`}
                          </span>
                          {offer.tag ? <span className="svc-offer-tag">{offer.tag}</span> : null}
                        </div>
                        <h3>{offer.title}</h3>
                        <p>{offer.what}</p>
                        {isProduct ? <h4 className="svc-offer-sub">Qué incluye</h4> : null}
                        <ul
                          className="svc-deliverables"
                          aria-label={isProduct ? `Qué incluye ${offer.title}` : "Entregables"}
                        >
                          {offer.deliverables.map((item) => (
                            <li key={item}>
                              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        {offer.extras ? (
                          <>
                            <h4 className="svc-offer-sub">Valor agregado</h4>
                            <dl className="svc-extras">
                              {offer.extras.map((extra) => (
                                <div key={extra.title}>
                                  <dt>{extra.title}</dt>
                                  <dd>{extra.text}</dd>
                                </div>
                              ))}
                            </dl>
                          </>
                        ) : null}
                        <p className="svc-purpose">{offer.purpose}</p>
                        {offer.footnote ? <p className="svc-footnote">{offer.footnote}</p> : null}
                      </li>
                      );
                    })}
                  </ol>

                {service.note ? <p className="svc-note">{service.note}</p> : null}

                {service.icon === "collection" ? (
                  <Link href="/cobranza" className="section-more-link svc-more">
                    Ver el ciclo de cobranza completo
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <Process withIncluded />

      <PageCta
        title="¿Qué servicio necesitas primero?"
        text="Te ayudamos a priorizar y armamos una propuesta a la medida de tu operación."
      />
    </PageShell>
  );
}
