import { workflow } from "@/lib/content";
import Included from "./Included";

/* Cómo arranca una campaña: seis pasos en orden (la numeración es real).
   La línea se dibuja al entrar y el paso de las 72 horas lleva su marca. */
export default function Process({ withIncluded = false }: { withIncluded?: boolean }) {
  return (
    <section className="process" id="como-trabajamos" aria-labelledby="proceso-title">
      <div className="container">
        <div className="process-head">
          <h2 id="proceso-title" data-reveal>
            Cómo trabajamos contigo
          </h2>
          <p data-reveal>{workflow.lead}</p>
        </div>

        <div className="process-flow">
          <span className="process-track" aria-hidden="true" data-reveal-line />
          <ol className="process-steps" data-reveal-group>
            {workflow.steps.map((step, index) => (
              <li
                key={step.title}
                className={"badge" in step ? "process-step is-key" : "process-step"}
                data-reveal-item
              >
                <span className="process-num" aria-hidden="true">
                  {index + 1}
                </span>
                {"badge" in step ? <span className="process-badge">{step.badge}</span> : null}
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="process-agreement" data-reveal>
          <strong>Nuestro acuerdo:</strong> {workflow.agreement}
        </p>

        {withIncluded ? (
          <div className="process-included">
            <h3 className="process-included-title" data-reveal>
              Incluido en todas las campañas
            </h3>
            <Included tone="light" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
