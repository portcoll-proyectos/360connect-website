"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BellRing,
  Gavel,
  Handshake,
  HeartHandshake,
  MapPin,
  Network,
  PhoneCall,
  Scale,
  ShieldCheck,
  WalletCards,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { collectionPillars, collectionStages } from "@/lib/content";
import { scrollToElement } from "@/lib/scroll-to";
import { getLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

/*
 * Ciclo de Cobranza 360°: el diagrama de ejes de Evoluth con seis etapas.
 * El color avanza con la mora: del aguamarina (administrativa) al índigo
 * (legal). `ink` cumple 4,5:1 con texto blanco.
 */
const icons = {
  bell: BellRing,
  phone: PhoneCall,
  handshake: Handshake,
  map: MapPin,
  scale: Scale,
  gavel: Gavel,
};

const palette = [
  { fill: "#00A88F", ink: "#007A68", soft: "#E0F5F1" },
  { fill: "#00927F", ink: "#007064", soft: "#E0F3F0" },
  { fill: "#0A7C7A", ink: "#0A6866", soft: "#E1F0F0" },
  { fill: "#1D5689", ink: "#1D5689", soft: "#E5EDF6" },
  { fill: "#163F73", ink: "#163F73", soft: "#E6EBF4" },
  { fill: "#0F2C59", ink: "#0F2C59", soft: "#E7ECF5" },
];

const pillarIcons = [Network, BarChart3, ShieldCheck, HeartHandshake];
/* En diagonal, en los huecos entre etapas: arriba y abajo hay nodos. */
const pillarSpots = [
  { angle: -60, radius: 122 },
  { angle: 60, radius: 122 },
  { angle: 120, radius: 122 },
  { angle: -120, radius: 122 },
];

const SIZE = 600;
const C = SIZE / 2;
const RING = 206;
const NODE = 64;
const CENTER = 72;
const GAP = 19;
const STEP = 360 / collectionStages.length;

const toRad = (deg: number) => (deg * Math.PI) / 180;
const nodeAngle = (index: number) => -90 + index * STEP;
const round = (value: number) => Math.round(value * 100) / 100;
const point = (angle: number, radius: number) => ({
  x: round(C + radius * Math.cos(toRad(angle))),
  y: round(C + radius * Math.sin(toRad(angle))),
});
const pct = (value: number) => `${round((value / SIZE) * 100)}%`;

function arcPath(from: number, to: number) {
  const start = point(from, RING);
  const end = point(to, RING);
  return `M ${start.x} ${start.y} A ${RING} ${RING} 0 0 1 ${end.x} ${end.y}`;
}

/* Etapas arriba y abajo: sus radios cruzarían los pilares. */
const hiddenSpokes = new Set<number>([]);

export default function CollectionCycle({ scrub = true }: { scrub?: boolean }) {
  const [active, setActive] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [scrubbed, setScrubbed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  /*
   * Entrada atada al scroll: el diagrama queda fijo mientras se arma.
   * Primero tu cartera, luego los pilares y al final las seis etapas en
   * orden, cada una con el arco hacia la siguiente.
   */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !scrub) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wheel = stage.querySelector<HTMLElement>(".domain-wheel");
    if (!wheel) return;

    const context = gsap.context(() => {
      const q = gsap.utils.selector(stage);
      const header = () => document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 78;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: () => {
            const free = window.innerHeight - header();
            return stage.offsetHeight > free ? `top ${header()}px` : `center ${header() + free / 2}px`;
          },
          end: () => `+=${Math.round(window.innerHeight * 1.7)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(q(".domain-orbit"), { opacity: 0 }, { opacity: 0.7, duration: 1 }, 0);
      tl.fromTo(
        q(".domain-core"),
        { autoAlpha: 0, scale: 0.4 },
        { autoAlpha: 1, scale: 1, duration: 1, ease: "back.out(1.8)" },
        0
      );

      q(".domain-pillar").forEach((element, index) => {
        const at = point(pillarSpots[index].angle, pillarSpots[index].radius);
        const pull = () => wheel.offsetWidth / SIZE;
        tl.fromTo(
          element,
          { autoAlpha: 0, scale: 0.4, rotate: -40, x: () => (C - at.x) * pull() * 0.75, y: () => (C - at.y) * pull() * 0.75 },
          { autoAlpha: 1, scale: 1, rotate: 0, x: 0, y: 0, duration: 0.8, ease: "back.out(2.2)" },
          1.2 + index * 0.7
        );
      });

      const slots = q(".domain-slot");
      const arcs = q(".domain-arc");
      const spokes = q(".domain-spoke-g");
      const nodeStart = (index: number) => 4.2 + index * 0.9;
      gsap.set(arcs, { strokeDasharray: 1, strokeDashoffset: 1, attr: { "marker-end": "none" } });
      slots.forEach((slot, index) => {
        const at = nodeStart(index);
        tl.fromTo(slot, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, at);
        const spoke = spokes.find((element) => element.dataset.index === String(index));
        if (spoke) tl.fromTo(spoke, { opacity: 0 }, { opacity: 1, duration: 0.6 }, at + 0.2);
        tl.to(arcs[index], { strokeDashoffset: 0, duration: 0.55 }, at + 0.55);
        tl.set(arcs[index], { attr: { "marker-end": `url(#stage-arrow-${index})` } }, at + 1.05);
      });

      tl.fromTo(q(".domain-hint-slot"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, nodeStart(collectionStages.length - 1) + 1.1);
      triggerRef.current = tl.scrollTrigger ?? null;
    }, stage);

    setVisible(true);
    setScrubbed(true);
    ScrollTrigger.refresh();

    return () => {
      triggerRef.current = null;
      context.revert();
    };
  }, [scrub]);

  /* Sin secuencia (movimiento reducido o página interna): fundido al entrar. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (scrub && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [scrub]);

  /* Enlaces #etapa-<slug> (menú y pie) abren la etapa. */
  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("etapa-")) return;
      const index = collectionStages.findIndex((item) => item.slug === hash.replace("etapa-", ""));
      if (index < 0) return;
      setVisible(true);
      setActive(index);
      const stage = stageRef.current;
      if (!stage) return;
      window.setTimeout(() => {
        if (!triggerRef.current) return scrollToElement(stage);
        void (document.fonts?.ready ?? Promise.resolve()).then(() => {
          const trigger = triggerRef.current;
          if (!trigger) return;
          ScrollTrigger.refresh();
          const lenis = getLenis();
          lenis?.resize();
          if (lenis) lenis.scrollTo(trigger.end, { duration: 1.1 });
          else window.scrollTo({ top: trigger.end, behavior: "smooth" });
        });
      }, 150);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const open = active >= 0;
  const stage = open ? collectionStages[active] : null;
  const color = open ? palette[active] : palette[0];
  const select = (index: number) => setActive((current) => (current === index ? -1 : index));

  /* Escritorio con ratón: el detalle se abre al pasar por una etapa. */
  const hoverable = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;
  const hoverTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const shiftedAt = useRef(0);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => {
      hoverable.current = query.matches;
    };
    update();
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      window.clearTimeout(hoverTimer.current);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  const hoverNode = (index: number) => {
    if (!hoverable.current) return;
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(hoverTimer.current);
    if (performance.now() - shiftedAt.current < 500) return;
    hoverTimer.current = window.setTimeout(() => {
      if (activeRef.current < 0) shiftedAt.current = performance.now();
      setActive(index);
    }, 90);
  };
  const leaveNode = () => window.clearTimeout(hoverTimer.current);
  const leaveStage = () => {
    if (!hoverable.current) return;
    window.clearTimeout(hoverTimer.current);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActive(-1), 350);
  };
  const enterStage = () => window.clearTimeout(closeTimer.current);
  const step = (delta: number) =>
    setActive((current) => (current + delta + collectionStages.length) % collectionStages.length);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    if (window.matchMedia("(max-width: 1023px)").matches) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [open, active]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) setActive(-1);
  };

  return (
    <div className="domain-cycle-host">
      <div
        ref={stageRef}
        className={`domain-cycle collection-cycle${visible ? " is-visible" : ""}${scrubbed ? " is-scrubbed" : ""}${open ? " is-open" : ""}`}
        onKeyDown={onKeyDown}
        onPointerEnter={enterStage}
        onPointerLeave={leaveStage}
        style={{ "--domain-fill": color.fill, "--domain-ink": color.ink, "--domain-soft": color.soft } as CSSProperties}
      >
        {collectionStages.map((item) => (
          <span key={item.slug} id={`etapa-${item.slug}`} className="domain-anchor" aria-hidden="true" />
        ))}

        <div className="domain-wheel-wrap">
          <div className="domain-wheel">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="domain-wheel-svg" aria-hidden="true">
              <defs>
                {palette.map((tone, index) => (
                  <marker
                    key={tone.fill}
                    id={`stage-arrow-${index}`}
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="2.4"
                    markerHeight="2.4"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L10 5 L0 10 z" fill={tone.fill} />
                  </marker>
                ))}
              </defs>

              <circle cx={C} cy={C} r={RING + 46} className="domain-orbit" />

              {collectionStages.map((item, index) => {
                const dimmed = open && active !== index;
                return (
                  <path
                    key={item.slug}
                    d={arcPath(nodeAngle(index) + GAP, nodeAngle(index + 1) - GAP)}
                    className={`domain-arc${dimmed ? " is-dimmed" : ""}`}
                    stroke={palette[index].fill}
                    markerEnd={`url(#stage-arrow-${index})`}
                    pathLength={1}
                    style={{ "--stagger": `var(--stagger-${index})` } as CSSProperties}
                  />
                );
              })}

              {collectionStages.map((item, index) => {
                if (hiddenSpokes.has(index)) return null;
                const angle = nodeAngle(index);
                const a = point(angle, CENTER + 8);
                const b = point(angle, RING - NODE - 6);
                return (
                  <g key={item.slug} className="domain-spoke-g" data-index={index}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={`domain-spoke${active === index ? " is-active" : ""}`}
                      stroke={palette[index].fill}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="domain-core">
              <WalletCards strokeWidth={1.4} aria-hidden="true" />
              <strong>Tu cartera</strong>
              <span className="domain-core-spark" aria-hidden="true" />
            </div>

            {collectionPillars.map((label, index) => {
              const Icon = pillarIcons[index];
              const at = point(pillarSpots[index].angle, pillarSpots[index].radius);
              return (
                <div key={label} className="domain-pillar" style={{ left: pct(at.x), top: pct(at.y) }}>
                  <Icon strokeWidth={1.6} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              );
            })}

            {collectionStages.map((item, index) => {
              const Icon = icons[item.icon];
              const at = point(nodeAngle(index), RING);
              const isActive = active === index;
              return (
                <div key={item.slug} className="domain-slot" style={{ left: pct(at.x), top: pct(at.y) }}>
                  <button
                    type="button"
                    className={`domain-node${isActive ? " is-active" : ""}${open && !isActive ? " is-dimmed" : ""}`}
                    style={
                      {
                        "--node-fill": palette[index].fill,
                        "--node-ink": palette[index].ink,
                        "--stagger": `var(--stagger-${index})`,
                      } as CSSProperties
                    }
                    aria-expanded={isActive}
                    aria-controls="stage-detail"
                    onPointerEnter={() => hoverNode(index)}
                    onPointerLeave={leaveNode}
                    onClick={() => (hoverable.current ? setActive(index) : select(index))}
                  >
                    <span className="domain-node-number">{index + 1}</span>
                    <span className="domain-node-title">{item.title}</span>
                    <Icon className="domain-node-icon" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="domain-hint-slot">
            <p className="domain-hint" aria-hidden={open}>
              <span className="domain-hint-touch">Pulsa una etapa para ver cómo la gestionamos</span>
              <span className="domain-hint-hover">Pasa el cursor por una etapa para ver cómo la gestionamos</span>
            </p>
          </div>
        </div>

        <div
          ref={panelRef}
          id="stage-detail"
          className="domain-detail"
          role="region"
          aria-live="polite"
          aria-label={stage ? `Cobranza ${stage.title.toLowerCase()}` : "Detalle de la etapa"}
          inert={!open}
        >
          {stage ? (
            <div className="domain-detail-card" key={stage.slug}>
              <div className="domain-detail-top">
                <span className="domain-detail-badge">{active + 1}</span>
                <span className="domain-detail-kicker">Cobranza {stage.group.toLowerCase()}</span>
                <button type="button" className="domain-detail-close" onClick={() => setActive(-1)} aria-label="Cerrar detalle">
                  <X size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <h3 className="domain-detail-title">Cobranza {stage.title.toLowerCase()}</h3>
              <p className="domain-detail-summary">{stage.summary}</p>

              <span className="domain-detail-label">Cómo la gestionamos</span>
              <ul className="domain-detail-list">
                {stage.actions.map((action, index) => (
                  <li key={action} style={{ "--i": index } as CSSProperties}>
                    <span aria-hidden="true" />
                    {action}
                  </li>
                ))}
              </ul>

              <div className="domain-detail-outcome">
                <span className="domain-detail-label">Qué buscamos</span>
                <p>{stage.outcome}</p>
              </div>

              <div className="domain-detail-foot">
                <Link className="text-link" href="/#contacto">
                  Hablemos de tu cartera
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
                <div className="domain-detail-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Etapa anterior">
                    <ArrowLeft size={18} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Etapa siguiente">
                    <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
