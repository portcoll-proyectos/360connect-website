"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { BrandMark, Wordmark } from "./Brand";

/*
 * Pantalla de entrada, adaptada del loader de Evoluth: a la izquierda el logo de
 * la Corporación Empresarial Eljuri; a la derecha la marca de 360°Connect dentro
 * de un anillo de grados y la palabra "360°Connect", sobre una red que sigue
 * al cursor. El avance se cuenta en grados, de 0° a 360°. Aparece en cada carga
 * completa (entrar o recargar); al navegar entre páginas del sitio no se repite.
 */
const MIN_TIME = 2600;
const MAX_WAIT = 6000;
const EXIT_TIME = 950;

type Phase = "loading" | "leaving" | "done";

/* Corre antes del primer pintado: marca que la entrada está activa. */
export const introBootScript = `document.documentElement.setAttribute("data-splash","on");`;

const TICKS = Array.from({ length: 72 }, (_, i) => i);

/* La E con el pentágono, fondo transparente: se usa como máscara para verse en
   blanco sobre el índigo, como en el loader de Evoluth. */
const ELJURI_MARK = "/brand/eljuri-mark.png";

export default function IntroLoader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<() => void>(() => undefined);

  /* Ciclo de carga: progreso real (load) con un tiempo mínimo de lucimiento. */
  useEffect(() => {
    const html = document.documentElement;
    if (html.getAttribute("data-splash") !== "on") {
      setPhase("done");
      return;
    }

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minTime = reduced ? 700 : MIN_TIME;
    const start = performance.now();
    let loaded = document.readyState === "complete";
    let shown = 0;
    let raf = 0;
    let leaving = false;
    const timers: number[] = [];

    html.classList.add("splash-active");
    const lockScroll = () => getLenis()?.stop();
    lockScroll();
    timers.push(window.setTimeout(lockScroll, 60));

    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoad);

    const leave = () => {
      if (leaving) return;
      leaving = true;
      cancelAnimationFrame(raf);
      setPhase("leaving");
      timers.push(
        window.setTimeout(() => {
          html.classList.remove("splash-active");
          getLenis()?.start();
        }, reduced ? 0 : 420)
      );
      timers.push(
        window.setTimeout(() => {
          html.removeAttribute("data-splash");
          setPhase("done");
        }, reduced ? 300 : EXIT_TIME)
      );
    };
    skipRef.current = leave;

    const tick = (now: number) => {
      const elapsed = now - start;
      const timeShare = Math.min(elapsed / minTime, 1);
      /* Sin el evento load, el avance se queda en 90 % hasta el tope. */
      const ceiling = loaded || elapsed > MAX_WAIT ? 100 : 90;
      const target = Math.min(ceiling, timeShare * 100);
      shown += (target - shown) * 0.12;
      if (target - shown < 0.4) shown = target;
      if (countRef.current) countRef.current.textContent = String(Math.round(shown * 3.6));
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown / 100})`;
      rootRef.current?.style.setProperty("--splash-p", (shown * 3.6).toFixed(1));
      if (shown >= 100) {
        timers.push(window.setTimeout(leave, reduced ? 0 : 260));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("keydown", onKey);
      html.classList.remove("splash-active");
      getLenis()?.start();
    };
  }, []);

  /* Red de fondo en canvas + seguimiento del cursor (inclinación y foco). */
  useEffect(() => {
    if (phase === "done") return;
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let raf = 0;

    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    let dots: Dot[] = [];

    const resize = () => {
      width = root.clientWidth;
      height = root.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, (width * height) / 14000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 1.6,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    /* Cursor: destino y posición suavizada. Sin ratón, deriva sola. */
    const pointer = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2, active: false };
    const onMove = (event: PointerEvent) => {
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    if (finePointer && !reduced) {
      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerleave", onLeave);
    }

    const LINK = 130;
    const REACH = 190;

    const draw = (time: number) => {
      if (!pointer.active) {
        pointer.tx = width / 2 + Math.cos(time / 2400) * width * 0.18;
        pointer.ty = height / 2 + Math.sin(time / 1900) * height * 0.16;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      const nx = pointer.x / width - 0.5;
      const ny = pointer.y / height - 0.5;
      root.style.setProperty("--splash-mx", `${(pointer.x / width) * 100}%`);
      root.style.setProperty("--splash-my", `${(pointer.y / height) * 100}%`);
      root.style.setProperty("--splash-rx", `${(-ny * 14).toFixed(2)}deg`);
      root.style.setProperty("--splash-ry", `${(nx * 18).toFixed(2)}deg`);

      ctx.clearRect(0, 0, width, height);

      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < -20) dot.x = width + 20;
        if (dot.x > width + 20) dot.x = -20;
        if (dot.y < -20) dot.y = height + 20;
        if (dot.y > height + 20) dot.y = -20;

        /* Los nodos cercanos al cursor se acercan un poco: "lo siguen". */
        const dx = pointer.x - dot.x;
        const dy = pointer.y - dot.y;
        const dist = Math.hypot(dx, dy);
        if (dist < REACH && dist > 1) {
          const pull = (1 - dist / REACH) * 0.6;
          dot.x += (dx / dist) * pull;
          dot.y += (dy / dist) * pull;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i += 1) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j += 1) {
          const b = dots[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK) continue;
          ctx.strokeStyle = `rgba(160, 168, 182, ${(1 - d / LINK) * 0.22})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        const dc = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dc < REACH) {
          ctx.strokeStyle = `rgba(0, 168, 143, ${(1 - dc / REACH) * 0.8})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        const glow = dc < REACH ? 1 - dc / REACH : 0;
        ctx.fillStyle = glow > 0 ? `rgba(0, 196, 168, ${0.5 + glow * 0.5})` : "rgba(255, 255, 255, 0.45)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r + glow * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [phase === "done"]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "done") return null;

  return (
    <div
      ref={rootRef}
      className={`splash${phase === "leaving" ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Cargando 360°Connect"
      suppressHydrationWarning
    >
      <canvas ref={canvasRef} className="splash-canvas" aria-hidden="true" />
      <div className="splash-spot" aria-hidden="true" />

      <div className="splash-stage">
        <div className="splash-logos">
          <div className="splash-logo splash-logo-eljuri">
            <span
              className="splash-eljuri-mark"
              role="img"
              aria-label="Corporación Empresarial Eljuri"
              style={{ WebkitMaskImage: `url(${ELJURI_MARK})`, maskImage: `url(${ELJURI_MARK})` }}
            />
          </div>
          <span className="splash-divider" aria-hidden="true">
            <span />
          </span>
          <div className="splash-logo splash-logo-360">
            <div className="splash-logo-mark">
              {/* Anillo de grados que avanza con la carga, como el dial del hero. */}
              <svg className="splash-ring" viewBox="-100 -100 200 200" aria-hidden="true">
                {TICKS.map((i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={i % 6 === 0 ? -84 : -90}
                    x2="0"
                    y2="-96"
                    transform={`rotate(${i * 5})`}
                    className={i % 6 === 0 ? "is-major" : undefined}
                  />
                ))}
                <circle className="splash-ring-track" r="96" />
                <circle className="splash-ring-arc" r="96" pathLength="360" />
              </svg>
              <BrandMark tone="dark" className="splash-mark" />
            </div>
            <span className="splash-word">
              <Wordmark tone="dark" />
            </span>
          </div>
        </div>

        <p className="splash-caption">Inteligencia y oportunidades en cada contacto.</p>

        <div className="splash-progress" aria-hidden="true">
          <span className="splash-bar">
            <span ref={barRef} />
          </span>
          <span className="splash-count">
            <span ref={countRef}>0</span>°
          </span>
        </div>
      </div>

      <div className="splash-tools">
        <button type="button" className="splash-tool splash-skip" onClick={() => skipRef.current()}>
          Saltar
        </button>
      </div>
    </div>
  );
}
