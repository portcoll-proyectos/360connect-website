import { compliance, site } from "@/lib/content";
import { complianceIcons } from "./icons";
import { Logo } from "./Brand";

/* Respaldo del grupo a un lado y, al otro, el marco que cumplimos. */
export default function Assurance() {
  return (
    <section className="assurance" aria-labelledby="respaldo-title">
      <div className="container assurance-grid">
        <div className="assurance-group" data-reveal>
          <h2 id="respaldo-title">Respaldo</h2>
          <Logo tone="light" className="assurance-logo" />
          <p>
            Somos parte del {site.group}. Tu operación se apoya en la solidez del grupo y en un equipo
            dedicado a la cartera y al contacto con tus clientes.
          </p>
        </div>

        <div className="assurance-rules">
          <h2 data-reveal>Cumplimiento</h2>
          <ul data-reveal-group>
            {compliance.map((item) => {
              const Icon = complianceIcons[item.key];
              return (
                <li key={item.key} data-reveal-item>
                  <span className="ring-icon ring-icon-sm" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
