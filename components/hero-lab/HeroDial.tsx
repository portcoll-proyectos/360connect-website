"use client";

import { useEffect, useRef, useState } from "react";
import { channels } from "@/lib/content";
import { channelIcons } from "../icons";
import LabActions from "./LabActions";

/* Opción A: un dial de 360° que se gira con el dedo o el mouse.
   Cada canal es una muesca del anillo; el que queda arriba se explica al centro. */

const COUNT = channels.length;
const STEP = 360 / COUNT;
const NODE_R = 38.4; // radio de los canales, en % del dial
const ARC_R = 272;
const ARC_LEN = 2 * Math.PI * ARC_R;

const wrap180 = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
const indexFor = (rot: number) => ((Math.round(-rot / STEP) % COUNT) + COUNT) % COUNT;

export default function HeroDial() {
  const dialRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const degRef = useRef<HTMLSpanElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const motion = useRef({ rot: 0, target: 0, dragging: false, lastAngle: 0, velocity: 0, lastInput: 0 });
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = motion.current;
    let frame = 0;
    let shown = -1;

    const render = () => {
      if (!m.dragging) m.rot += (m.target - m.rot) * (reduce ? 1 : 0.09);
      rotorRef.current?.style.setProperty("--rot", `${m.rot}deg`);
      const deg = Math.round(((-m.rot % 360) + 360) % 360) % 360;
      if (degRef.current) degRef.current.textContent = String(deg).padStart(3, "0");
      arcRef.current?.setAttribute("stroke-dashoffset", String(ARC_LEN * (1 - deg / 360)));
      const index = indexFor(m.rot);
      if (index !== shown) {
        shown = index;
        setActive(index);
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    // Si nadie lo toca, el dial avanza solo de canal en canal.
    const auto = reduce
      ? 0
      : window.setInterval(() => {
          if (!m.dragging && performance.now() - m.lastInput > 3500) m.target -= STEP;
        }, 1800);

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(auto);
    };
  }, []);

  const angleAt = (event: React.PointerEvent) => {
    const box = dialRef.current!.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    return (Math.atan2(y, x) * 180) / Math.PI;
  };

  const goTo = (index: number) => {
    const m = motion.current;
    m.lastInput = performance.now();
    m.target += wrap180(-index * STEP - m.target);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const m = motion.current;
    m.dragging = true;
    m.lastAngle = angleAt(event);
    m.velocity = 0;
    m.lastInput = performance.now();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging) return;
    const angle = angleAt(event);
    const delta = wrap180(angle - m.lastAngle);
    m.rot += delta;
    m.velocity = delta;
    m.lastAngle = angle;
  };

  const onPointerUp = () => {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    m.lastInput = performance.now();
    // Inercia: el impulso del gesto decide en qué muesca se detiene.
    m.target = Math.round((m.rot + m.velocity * 7) / STEP) * STEP;
    setDragging(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goTo((active + 1) % COUNT);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goTo((active - 1 + COUNT) % COUNT);
    }
  };

  const current = channels[active];

  return (
    <section className="hero lab-hero lab-dial" aria-labelledby="lab-a-title">
      <span className="lab-tag">Opción A: dial de canales</span>
      <div className="container lab-grid">
        <div className="lab-copy">
          <h1 id="lab-a-title" className="hero-title">
            <span className="hero-line">
              <span>Todos tus canales,</span>
            </span>
            <span className="hero-line">
              <span>a un giro</span>
            </span>
            <span className="hero-line">
              <span className="hero-accent">de distancia.</span>
            </span>
          </h1>
          <p className="hero-lead">
            Voz, WhatsApp, correo, agentes virtuales y links de pago trabajan como una sola operación de
            360°: atención, ventas, back office y cobranza.
          </p>
          <LabActions />
        </div>

        <div
          ref={dialRef}
          className={`dial${dragging ? " is-dragging" : ""}`}
          role="group"
          aria-label="Canales que operamos. Usa las flechas para girar."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <svg viewBox="-300 -300 600 600" aria-hidden="true">
            <circle className="dial-track" r={ARC_R} />
            <circle
              ref={arcRef}
              className="dial-arc"
              r={ARC_R}
              strokeDasharray={ARC_LEN}
              strokeDashoffset={ARC_LEN}
              transform="rotate(-90)"
            />
            <path className="dial-pointer" d="M-10 -299 L10 -299 L0 -283 Z" />
          </svg>

          <div className="dial-rotor" ref={rotorRef}>
            <svg viewBox="-300 -300 600 600" aria-hidden="true">
              <circle className="dial-orbit" r={230} />
              {Array.from({ length: 72 }, (_, i) => (
                <line
                  key={i}
                  className={i % 3 === 0 ? "dial-tick is-major" : "dial-tick"}
                  y1={-246}
                  y2={i % 3 === 0 ? -260 : -253}
                  transform={`rotate(${i * 5})`}
                />
              ))}
            </svg>
            {channels.map((channel, i) => {
              const Icon = channelIcons[channel.key];
              const a = (i * STEP * Math.PI) / 180;
              return (
                <button
                  key={channel.key}
                  type="button"
                  className={`dial-node${i === active ? " is-active" : ""}`}
                  style={{
                    left: `${(50 + NODE_R * Math.sin(a)).toFixed(3)}%`,
                    top: `${(50 - NODE_R * Math.cos(a)).toFixed(3)}%`,
                  }}
                  onClick={() => goTo(i)}
                  aria-pressed={i === active}
                  aria-label={channel.title}
                >
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="dial-center">
            <span className="dial-deg" aria-hidden="true">
              <span ref={degRef}>000</span>°
            </span>
            <div aria-live="polite">
              <strong>{current.title}</strong>
              <span>{current.text}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="lab-hint">Arrastra el anillo o toca un canal.</p>
    </section>
  );
}
