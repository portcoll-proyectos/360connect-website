import { channels, pillars } from "@/lib/content";
import { channelIcons, pillarIcons } from "./icons";
import Included from "./Included";

/* Banda corporativa: los tres pilares del manual de marca, lo que incluye cada
   campaña y los canales. */
export default function Pillars() {
  return (
    <section className="band" id="pilares" aria-labelledby="pilares-title">
      <div className="container">
        <div className="band-row">
          <h2 id="pilares-title" className="band-title" data-reveal>
            Una experiencia 360° se sostiene en tres pilares
          </h2>
          <ul className="band-pillars" data-reveal-group>
            {pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.key];
              return (
                <li key={pillar.key} id={`pilar-${pillar.key}`} data-reveal-item>
                  <Icon size={44} strokeWidth={1.1} aria-hidden="true" />
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="band-row band-row-included">
          <h2 className="band-title band-title-sm" data-reveal>
            Incluido en todas las campañas
          </h2>
          <Included tone="dark" />
        </div>

        <div className="band-row band-row-channels">
          <h2 className="band-title band-title-sm" data-reveal>
            Canales que operamos
          </h2>
          <ul className="band-channels" data-reveal-group>
            {channels.map((channel) => {
              const Icon = channelIcons[channel.key];
              return (
                <li key={channel.key} data-reveal-item>
                  <Icon size={34} strokeWidth={1.2} aria-hidden="true" />
                  <span>{channel.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
