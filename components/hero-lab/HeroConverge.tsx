"use client";

import { useRef, useState } from "react";
import { channels } from "@/lib/content";
import LabActions from "./LabActions";
import { useCanvasLoop } from "../useCanvasLoop";

/* Opción B: miles de contactos (llamadas, mensajes, correos…) llegan desde
   todas partes y convergen en la chispa del isotipo. El cursor los desvía,
   un clic crea una ráfaga y la leyenda aísla un canal. */

const CHANNEL_COLORS = ["#FFAE00", "#2EE0C1", "#8DB4F0", "#FFFFFF", "#FFD27A"];
const MAX_PARTICLES = 700;

type Particle = { x: number; y: number; vx: number; vy: number; c: number; age: number };
type Pulse = { r: number; a: number };

export default function HeroConverge() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const pulses = useRef<Pulse[]>([]);
  const glow = useRef(0);
  const focus = useRef<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);

  const sparkAt = (width: number, height: number) =>
    width > 900 ? { x: width * 0.7, y: height * 0.47 } : { x: width * 0.5, y: height - Math.min(height * 0.22, 190) };

  const spawn = (x: number, y: number, c: number, vx = 0, vy = 0) => {
    if (particles.current.length >= MAX_PARTICLES) particles.current.shift();
    particles.current.push({ x, y, vx, vy, c, age: 0 });
  };

  const burst = (x: number, y: number, c?: number) => {
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 1.5 + Math.random() * 4;
      spawn(x, y, c ?? Math.floor(Math.random() * CHANNEL_COLORS.length), Math.cos(a) * s, Math.sin(a) * s);
    }
  };

  useCanvasLoop(
    sectionRef,
    canvasRef,
    ({ ctx, width, height, pointer }) => {
      const spark = sparkAt(width, height);
      const reach = Math.hypot(width, height) * 0.62;
      const list = particles.current;

      // Llegan contactos nuevos desde un círculo amplio alrededor de la chispa.
      for (let i = 0; i < 3 && list.length < MAX_PARTICLES; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = reach * (0.75 + Math.random() * 0.3);
        spawn(spark.x + Math.cos(a) * r, spark.y + Math.sin(a) * r, Math.floor(Math.random() * CHANNEL_COLORS.length));
      }

      // Estela: borrar un poco el cuadro anterior en vez de limpiarlo.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, width, height);

      // Órbitas tenues alrededor de la chispa.
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = 1;
      for (const r of [44, 96, 164]) {
        ctx.strokeStyle = "rgba(255,255,255,0.05)";
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = "lighter";
      const highlight = focus.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        const dx = spark.x - p.x;
        const dy = spark.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        const swirl = 0.05 * Math.min(1, d / 140);
        let ax = (dx / d) * 0.07 + (-dy / d) * swirl;
        let ay = (dy / d) * 0.07 + (dx / d) * swirl;

        if (pointer.inside) {
          const mx = pointer.x - p.x;
          const my = pointer.y - p.y;
          const md = Math.hypot(mx, my);
          if (md < 170 && md > 1) {
            // El cursor los atrae y los hace girar a su alrededor.
            const f = (1 - md / 170) * 0.5;
            ax += (mx / md) * f * 0.6 + (-my / md) * f;
            ay += (my / md) * f * 0.6 + (mx / md) * f;
          }
        }

        p.vx = (p.vx + ax) * 0.982;
        p.vy = (p.vy + ay) * 0.982;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 7) {
          p.vx *= 7 / speed;
          p.vy *= 7 / speed;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.age++;

        if (d < 9) {
          list.splice(i, 1);
          glow.current = Math.min(glow.current + 0.05, 1);
          if (pulses.current.length < 6 && Math.random() < 0.06) pulses.current.push({ r: 10, a: 0.5 });
          continue;
        }

        const dim = highlight !== null && highlight !== p.c;
        const alpha = Math.min(1, p.age / 30) * (dim ? 0.1 : 0.85);
        ctx.fillStyle = CHANNEL_COLORS[p.c];
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dim ? 1 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Ondas que salen de la chispa cuando llega un contacto.
      ctx.globalCompositeOperation = "source-over";
      pulses.current = pulses.current.filter((pulse) => {
        pulse.r += 2.2;
        pulse.a *= 0.965;
        ctx.strokeStyle = `rgba(46,224,193,${pulse.a})`;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, pulse.r, 0, Math.PI * 2);
        ctx.stroke();
        return pulse.a > 0.02;
      });

      // La chispa: brilla más cuanto más contactos recibe.
      glow.current *= 0.97;
      const g = 26 + glow.current * 36;
      const halo = ctx.createRadialGradient(spark.x, spark.y, 0, spark.x, spark.y, g);
      halo.addColorStop(0, "rgba(255,174,0,0.95)");
      halo.addColorStop(0.25, "rgba(255,174,0,0.35)");
      halo.addColorStop(1, "rgba(255,174,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(spark.x, spark.y, g, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFF6DE";
      ctx.beginPath();
      ctx.arc(spark.x, spark.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    },
    { settleFrames: 260 },
  );

  const setFocus = (index: number | null) => {
    focus.current = index;
    setFocused(index);
  };

  const onSectionClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    const box = event.currentTarget.getBoundingClientRect();
    burst(event.clientX - box.left, event.clientY - box.top, focus.current ?? undefined);
  };

  return (
    <section
      ref={sectionRef}
      className="hero lab-hero lab-converge"
      aria-labelledby="lab-b-title"
      onClick={onSectionClick}
    >
      <canvas ref={canvasRef} className="lab-canvas" aria-hidden="true" />
      <span className="lab-tag">Opción B: todo converge</span>
      <div className="container lab-grid lab-grid-single">
        <div className="lab-copy">
          <h2 id="lab-b-title" className="hero-title">
            <span className="hero-line">
              <span>Cada contacto</span>
            </span>
            <span className="hero-line">
              <span>llega al</span>
            </span>
            <span className="hero-line">
              <span className="hero-accent">mismo lugar.</span>
            </span>
          </h2>
          <p className="hero-lead">
            Llamadas, mensajes, correos y pagos de tus clientes convergen en un solo equipo que los conoce,
            los atiende y los convierte en oportunidades.
          </p>
          <ul className="converge-legend" aria-label="Canales">
            {channels.map((channel, i) => (
              <li key={channel.key}>
                <button
                  type="button"
                  className={focused === i ? "is-active" : undefined}
                  style={{ "--dot": CHANNEL_COLORS[i] } as React.CSSProperties}
                  onMouseEnter={() => setFocus(i)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(i)}
                  onBlur={() => setFocus(null)}
                  onClick={() => {
                    const box = sectionRef.current!.getBoundingClientRect();
                    const a = Math.random() * Math.PI * 2;
                    const spark = sparkAt(box.width, box.height);
                    burst(spark.x + Math.cos(a) * 260, spark.y + Math.sin(a) * 260, i);
                  }}
                >
                  {channel.title}
                </button>
              </li>
            ))}
          </ul>
          <LabActions />
        </div>
      </div>
      <p className="lab-hint">Mueve el cursor entre los contactos o haz clic para sumar una ráfaga.</p>
    </section>
  );
}
