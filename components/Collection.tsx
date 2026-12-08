import CollectionCycle from "./CollectionCycle";
import SectionMore from "./SectionMore";

export default function Collection() {
  return (
    <section className="collection" id="cobranza" aria-labelledby="cobranza-title">
      <div className="container">
        <div className="services-heading">
          <h2 id="cobranza-title" data-reveal>
            Cobranza 360°: de la prevención al juicio, <span>con un solo equipo.</span>
          </h2>
        </div>

        <CollectionCycle />
        <SectionMore href="/cobranza">Más sobre el ciclo de cobranza</SectionMore>
      </div>
    </section>
  );
}
