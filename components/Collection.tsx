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
          <p data-reveal>
            Cada etapa usa el canal y el tono que la mora necesita. Selecciona una etapa para ver cómo
            la gestionamos y qué buscamos con ella.
          </p>
        </div>

        <CollectionCycle />
        <SectionMore href="/cobranza">Más sobre el ciclo de cobranza</SectionMore>
      </div>
    </section>
  );
}
