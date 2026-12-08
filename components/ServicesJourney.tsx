import SectionMore from "./SectionMore";
import ServicePanels from "./ServicePanels";

/*
 * Servicios del inicio: el encabezado y los cuatro servicios como paneles
 * horizontales que avanzan con el scroll (ServicePanels), cada uno con su video.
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
            Contratas el servicio que necesitas y sumas los demás cuando tu operación crece.
          </p>
        </div>
      </div>

      <ServicePanels />

      <div className="container">
        <SectionMore href="/servicios">Ver todos los servicios</SectionMore>
      </div>
    </section>
  );
}
