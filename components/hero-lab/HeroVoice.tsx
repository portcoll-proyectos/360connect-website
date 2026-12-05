"use client";

import { useRef } from "react";
import LabActions from "./LabActions";
import { useCanvasLoop } from "../useCanvasLoop";

/* Opción C: una cinta de ondas de voz cruza el hero. Sola "habla" en ráfagas,
   como una conversación; el cursor la toma y la hace vibrar donde pasa. */

const LINES = 26;

export default function HeroVoice() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ focusX: 0.65, energy: 0.4, kick: 0 });

  useCanvasLoop(sectionRef, canvasRef, ({ ctx, width, height, time, pointer }) => {
    const s = state.current;
    const wide = width > 900;
    const y0 = wide ? height * 0.5 : height - Math.min(height * 0.2, 170);

    // Sin cursor, la onda "conversa": ráfagas que suben y bajan.
    const talk = 0.38 + 0.6 * Math.max(0, Math.sin(time * 2.3) * Math.sin(time * 0.61 + 1));
    const targetX = pointer.inside ? pointer.x / width : 0.72 + Math.sin(time * 0.35) * 0.16;
    const targetEnergy = pointer.inside ? 0.3 + Math.min(pointer.speed / 160, 1.3) : talk;
    s.focusX += (targetX - s.focusX) * 0.08;
    s.energy += (targetEnergy - s.energy) * 0.07;
    s.kick *= 0.94;

    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1.2;
    ctx.globalCompositeOperation = "lighter";

    const fx = s.focusX * width;
    const spread = width * (wide ? 0.2 : 0.32);
    const amp = (wide ? 95 : 50) * (s.energy + s.kick);

    for (let i = 0; i < LINES; i++) {
      const t = i / (LINES - 1);
      const offset = (t - 0.5) * (wide ? 120 : 64);
      const freq = 0.006 + t * 0.006;
      const phase = i * 0.42;
      const speed = 1.2 + t * 1.6;
      const center = i === Math.floor(LINES / 2);

      // Se desvanece a la izquierda para no competir con el texto.
      const fade = ctx.createLinearGradient(wide ? width * 0.46 : 0, 0, width, 0);
      const color = center ? "255,174,0" : t < 0.5 ? "127,170,235" : "46,214,186";
      fade.addColorStop(0, `rgba(${color},0)`);
      fade.addColorStop(wide ? 0.28 : 0.15, `rgba(${color},${center ? 0.95 : 0.55})`);
      fade.addColorStop(1, `rgba(${color},${center ? 0.7 : 0.35})`);
      ctx.strokeStyle = fade;
      ctx.lineWidth = center ? 2 : 1.1;

      ctx.beginPath();
      for (let x = 0; x <= width + 8; x += 6) {
        const env = Math.exp(-((x - fx) ** 2) / (2 * spread * spread));
        const wave =
          Math.sin(x * freq + time * speed + phase) * 0.65 +
          Math.sin(x * freq * 2.7 - time * speed * 1.3 + phase * 1.7) * 0.35;
        const y = y0 + offset * (0.35 + env * 0.9) + wave * amp * (0.12 + env);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
  }, { settleFrames: 1 });

  const onClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    state.current.kick = 1.4;
  };

  return (
    <section ref={sectionRef} className="hero lab-hero lab-voice" aria-labelledby="lab-c-title" onClick={onClick}>
      <canvas ref={canvasRef} className="lab-canvas" aria-hidden="true" />
      <span className="lab-tag">Opción C: la voz del cliente</span>
      <div className="container lab-grid lab-grid-single">
        <div className="lab-copy lab-copy-top">
          <h2 id="lab-c-title" className="hero-title">
            <span className="hero-line">
              <span>Inteligencia y</span>
            </span>
            <span className="hero-line">
              <span>oportunidades en</span>
            </span>
            <span className="hero-line">
              <span className="hero-accent">cada conversación.</span>
            </span>
          </h2>
          <p className="hero-lead">
            Escuchamos a tu cliente en cada canal y convertimos cada contacto en atención, ventas, back
            office o cobranza.
          </p>
          <LabActions />
        </div>
      </div>
      <p className="lab-hint">Pasa el cursor sobre la onda; haz clic para que suba la voz.</p>
    </section>
  );
}
