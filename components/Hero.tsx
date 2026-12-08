"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { channels, overviewVideo } from "@/lib/content";
import { channelIcons } from "./icons";
import { useCanvasLoop } from "./useCanvasLoop";
import VideoButton from "./VideoButton";

/* Hero: un dial de 360° con los cinco canales y, detrás, la voz del cliente:
   ondas que conversan solas, suben con cada cambio de canal y vibran con el
   cursor. El canal que queda arriba del dial se explica al centro. */

const COUNT = channels.length;
const STEP = 360 / COUNT;
const NODE_R = 38.4; // radio de los canales, en % del dial
const ARC_R = 272;
const ARC_LEN = 2 * Math.PI * ARC_R;
const AUTO_EVERY = 1800; // ms entre canal y canal cuando nadie toca el dial
const AUTO_RESUME = 3500; // ms de espera tras la última interacción
const CHANNEL_COLORS = ["#FFAE00", "#2EE0C1", "#8DB4F0", "#FFFFFF", "#FFD27A"];
const VOICE_LINES = 26;

const wrap180 = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
const indexFor = (rot: number) => ((Math.round(-rot / STEP) % COUNT) + COUNT) % COUNT;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const degRef = useRef<HTMLSpanElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const motion = useRef({ rot: 0, target: 0, dragging: false, lastAngle: 0, velocity: 0, lastInput: 0, active: 0 });
  const voice = useRef({ focusX: 0, energy: 0.4, kick: 0, lastActive: 0 });
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  /* ---------- Dial ---------- */

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = motion.current;
    let frame = 0;

    const render = () => {
      if (!m.dragging) m.rot += (m.target - m.rot) * (reduce ? 1 : 0.1);
      rotorRef.current?.style.setProperty("--rot", `${m.rot}deg`);
      const deg = Math.round(((-m.rot % 360) + 360) % 360) % 360;
      if (degRef.current) degRef.current.textContent = String(deg).padStart(3, "0");
      arcRef.current?.setAttribute("stroke-dashoffset", String(ARC_LEN * (1 - deg / 360)));
      const index = indexFor(m.rot);
      if (index !== m.active) {
        m.active = index;
        setActive(index);
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    const auto = reduce
      ? 0
      : window.setInterval(() => {
          if (!m.dragging && performance.now() - m.lastInput > AUTO_RESUME) m.target -= STEP;
        }, AUTO_EVERY);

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
    // Inercia: el impulso del gesto decide en qué canal se detiene.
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

  /* ---------- Ondas de voz detrás del dial ---------- */

  useCanvasLoop(
    sectionRef,
    canvasRef,
    ({ ctx, width, height, time, pointer }) => {
      const section = sectionRef.current;
      const dial = dialRef.current;
      if (!section || !dial) return;
      const sb = section.getBoundingClientRect();
      const db = dial.getBoundingClientRect();
      const cx = db.left - sb.left + db.width / 2;
      const y0 = db.top - sb.top + db.height / 2;
      const wide = width > 900;
      const s = voice.current;
      const m = motion.current;

      // Cada cambio de canal es una "frase": la onda sube la voz.
      if (m.active !== s.lastActive) {
        s.lastActive = m.active;
        s.kick = Math.max(s.kick, 0.9);
      }

      // Sin cursor, la onda conversa en ráfagas alrededor del dial.
      const talk = 0.3 + 0.45 * Math.max(0, Math.sin(time * 2.3) * Math.sin(time * 0.61 + 1));
      const targetX = pointer.inside ? pointer.x : cx + Math.sin(time * 0.35) * db.width * 0.35;
      const targetEnergy = pointer.inside ? 0.3 + Math.min(pointer.speed / 160, 1.3) : talk;
      s.focusX += (targetX - s.focusX) * 0.08;
      s.energy += (targetEnergy - s.energy) * 0.07;
      s.kick *= 0.95;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const spread = width * (wide ? 0.2 : 0.32);
      const amp = (wide ? 95 : 50) * (s.energy + s.kick);
      const fadeFrom = wide ? width * 0.42 : 0;

      for (let i = 0; i < VOICE_LINES; i++) {
        const t = i / (VOICE_LINES - 1);
        const offset = (t - 0.5) * (wide ? 120 : 64);
        const freq = 0.006 + t * 0.006;
        const phase = i * 0.42;
        const speed = 1.2 + t * 1.6;
        const center = i === Math.floor(VOICE_LINES / 2);

        // Se desvanece a la izquierda para no competir con el texto.
        const fade = ctx.createLinearGradient(fadeFrom, 0, width, 0);
        const color = center ? "255,174,0" : t < 0.5 ? "127,170,235" : "46,214,186";
        fade.addColorStop(0, `rgba(${color},0)`);
        fade.addColorStop(wide ? 0.22 : 0.15, `rgba(${color},${center ? 0.95 : 0.55})`);
        fade.addColorStop(1, `rgba(${color},${center ? 0.7 : 0.35})`);
        ctx.strokeStyle = fade;
        ctx.lineWidth = center ? 2 : 1.1;

        ctx.beginPath();
        for (let x = fadeFrom; x <= width + 8; x += 6) {
          const env = Math.exp(-((x - s.focusX) ** 2) / (2 * spread * spread));
          const wave =
            Math.sin(x * freq + time * speed + phase) * 0.65 +
            Math.sin(x * freq * 2.7 - time * speed * 1.3 + phase * 1.7) * 0.35;
          const y = y0 + offset * (0.35 + env * 0.9) + wave * amp * (0.12 + env);
          if (x === fadeFrom) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Dentro del dial la onda se apaga para que el canal activo se lea limpio.
      const inner = db.width * 0.3;
      const hole = ctx.createRadialGradient(cx, y0, inner * 0.55, cx, y0, inner);
      hole.addColorStop(0, "rgba(0,0,0,0.92)");
      hole.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = hole;
      ctx.beginPath();
      ctx.arc(cx, y0, inner, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    },
    { settleFrames: 1 },
  );

  const onSectionClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a, button, .dial")) return;
    voice.current.kick = 1.4;
  };

  const current = channels[active];

  return (
    <section className="hero hero-orbit" id="inicio" ref={sectionRef} onClick={onSectionClick}>
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div className="container hero-stage">
        <div className="hero-copy">
          <p className="hero-kicker">Contact center y gestión de cobranza</p>
          <h1 className="hero-title">
            <span className="hero-line">
              <span>Cada contacto</span>
            </span>
            <span className="hero-line">
              <span>llega al</span>
            </span>
            <span className="hero-line">
              <span className="hero-accent">mismo lugar.</span>
            </span>
          </h1>
          <p className="hero-lead">
            Vendemos, atendemos, operamos y cobramos por ti en todos los canales, con datos e
            inteligencia artificial que convierten cada contacto en ingresos.
          </p>
          <div className="hero-actions">
            <Link href="#contacto" className="btn btn-primary btn-lg">
              Conversemos
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link href="#servicios" className="btn btn-ghost btn-lg">
              Ver servicios
              <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
            <VideoButton video={overviewVideo} label="Mira el video" className="hero-video" />
          </div>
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
                  style={
                    {
                      left: `${(50 + NODE_R * Math.sin(a)).toFixed(3)}%`,
                      top: `${(50 - NODE_R * Math.cos(a)).toFixed(3)}%`,
                      "--dot": CHANNEL_COLORS[i],
                    } as React.CSSProperties
                  }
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

      <p className="hero-hint">Gira el anillo, toca un canal o pasa el cursor sobre la onda.</p>

      <div className="hero-cut" aria-hidden="true" />
    </section>
  );
}
