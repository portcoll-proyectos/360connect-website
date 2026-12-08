import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { serviceVideos, services } from "@/lib/content";
import { serviceIcons } from "./serviceIcons";
import SectionMore from "./SectionMore";
import JourneyHighlight from "./JourneyHighlight";
import VideoButton from "./VideoButton";

/* Del índigo al aguamarina: cada escalón sube un tono. */
const tones = ["#0F2C59", "#124A82", "#0A7C8C", "#00A88F"];

/*
 * Los servicios como escalones del ciclo de vida del cliente. La numeración
 * es real: es el orden en que un cliente los recorre. Todo el escalón es
 * clicable y reacciona al hover en conjunto; al hacer scroll se resalta un
 * escalón a la vez (JourneyHighlight). Cada servicio tiene su video.
 */
export default function ServicesJourney() {
  return (
    <section className="journey" id="servicios" aria-labelledby="servicios-title">
      <div className="container">
        <div className="journey-heading">
          <h2 id="servicios-title" data-reveal>
            Cuatro servicios, una sola operación
          </h2>
          <p data-reveal>
            Acompañamos a tu cliente en todo su ciclo de vida, desde que te conoce hasta que paga.
            Contratas el escalón que necesitas y sumas los demás cuando tu operación crece.
          </p>
        </div>

        <ol className="journey-steps" id="journey-steps" data-reveal-group>
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li
                key={service.slug}
                className="journey-step"
                style={{ "--i": index, "--tone": tones[index] } as CSSProperties}
                data-reveal-item
              >
                <div className="journey-copy">
                  <span className="journey-icon" aria-hidden="true">
                    <Icon size={30} strokeWidth={1.4} />
                  </span>
                  <h3>{service.title}</h3>
                  <p className="journey-summary">{service.summary}</p>
                  <ul className="journey-offers" aria-label={`Qué incluye ${service.title}`}>
                    {service.offers.map((offer, n) => (
                      <li key={offer.title} style={{ "--n": n } as CSSProperties}>
                        {offer.title}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/servicios#${service.slug}`}
                    className="journey-link"
                    aria-label={`Ver el servicio ${service.title}`}
                  >
                    Ver el servicio
                    <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                  </Link>
                  {serviceVideos[service.slug] ? (
                    <VideoButton video={serviceVideos[service.slug]} label="Ver el video" />
                  ) : null}
                </div>

                <div className="journey-slab" aria-hidden="true">
                  <span>{index + 1}</span>
                </div>
              </li>
            );
          })}
        </ol>
        <JourneyHighlight listId="journey-steps" />

        <SectionMore href="/servicios">Ver todos los servicios</SectionMore>
      </div>
    </section>
  );
}
