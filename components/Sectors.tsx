import { sectors } from "@/lib/content";

/* Sectores que atendemos, en la franja continua que usa Evoluth para sus marcos. */
export default function Sectors() {
  return (
    <section className="frameworks" id="sectores" aria-labelledby="sectores-title">
      <div className="container frameworks-head">
        <h2 className="frameworks-title" id="sectores-title">
          Sectores en los que gestionamos contactos y cartera
        </h2>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          <ul className="marquee-group" aria-label="Sectores">
            {sectors.map((sector) => (
              <li key={sector} className="marquee-item">
                <span className="marquee-node" aria-hidden="true" />
                {sector}
              </li>
            ))}
          </ul>
          <ul className="marquee-group" aria-hidden="true">
            {sectors.map((sector) => (
              <li key={`duplicate-${sector}`} className="marquee-item">
                <span className="marquee-node" aria-hidden="true" />
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
