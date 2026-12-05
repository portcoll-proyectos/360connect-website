import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Users } from "lucide-react";
import { direction, site } from "@/lib/content";
import { directionIcons } from "./icons";

const HEADLINE = "Somos el enlace entre tu empresa y tus clientes.";

/* Quiénes somos en una frase, a qué grupo pertenecemos y el direccionamiento.
   El enlace se dibuja: tu empresa, 360°Connect en medio y tus clientes, con
   señales que van y vienen entre los tres. */
export default function Direction() {
  return (
    <section className="intro" id="nosotros" aria-labelledby="nosotros-title">
      <div className="container">
        <div className="intro-head">
          <h2 id="nosotros-title" data-reveal-words>
            {HEADLINE.split(" ").map((word, i) => (
              <Fragment key={i}>
                <span className="rw">
                  <span>{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h2>
          <p data-reveal>
            Una empresa del {site.group}: compartimos metas con cada cliente y cuidamos a los suyos
            como propios.
          </p>
        </div>

        <div className="intro-link" aria-hidden="true" data-reveal>
          <span className="intro-link-end">
            <Building2 size={18} strokeWidth={1.8} />
            Tu empresa
          </span>
          <span className="intro-link-line" data-reveal-line>
            <span className="intro-link-dot" />
          </span>
          <span className="intro-link-hub">360°</span>
          <span className="intro-link-line" data-reveal-line>
            <span className="intro-link-dot is-back" />
          </span>
          <span className="intro-link-end">
            <Users size={18} strokeWidth={1.8} />
            Tus clientes
          </span>
        </div>

        <dl className="intro-grid" data-reveal-group data-reveal-pop>
          {direction.map((item) => {
            const Icon = directionIcons[item.key];
            return (
              <div className="intro-item" key={item.key} data-reveal-item>
                <span className="ring-icon" aria-hidden="true">
                  <Icon size={28} strokeWidth={1.4} />
                </span>
                <div>
                  <dt>{item.label}</dt>
                  <dd>{item.text}</dd>
                </div>
              </div>
            );
          })}
        </dl>

        <div className="intro-more" data-reveal>
          <Link href="/nosotros" className="section-more-link">
            Conoce 360°Connect
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
