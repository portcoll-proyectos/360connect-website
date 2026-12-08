"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { serviceVideos, services } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import { serviceIcons } from "./serviceIcons";
import VideoButton from "./VideoButton";

gsap.registerPlugin(ScrollTrigger);

/* Del índigo al aguamarina, como el ciclo de vida del cliente. */
const tones = ["#124A82", "#0A6C8C", "#0A7C8C", "#00A88F"];

/*
 * Los cuatro servicios como paneles horizontales: la sección queda fija y, al
 * bajar (o subir), los paneles pasan de derecha a izquierda. Cada panel muestra
 * su video comercial en silencio; solo se carga y reproduce el del panel
 * activo. En pantallas angostas, o con movimiento reducido, los paneles se
 * apilan sin fijar la sección y se ve la portada del video.
 */
export default function ServicePanels() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const stopsRef = useRef<number[]>([]);
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const count = services.length;

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", () => {
      /* La clase va antes de medir: el ancho del recorrido depende de ella. */
      pin.classList.add("is-horizontal");
      setHorizontal(true);
      const header = () => document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 78;
      const panels = Array.from(track.querySelectorAll<HTMLElement>(".hp-panel"));
      const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);
      /* Desplazamiento que deja el panel i alineado con el margen del contenido. */
      const offset = (i: number) => Math.min(distance(), panels[i].offsetLeft - panels[0].offsetLeft);
      /* Cada panel se detiene un momento antes de dar paso al siguiente. */
      const HOLD = 0.6;
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: pin,
          start: () => `top ${header()}px`,
          end: () => `+=${Math.round(window.innerHeight * (count - 1) * 1.1)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
        },
        onUpdate: () => {
          const x = -Number(gsap.getProperty(track, "x"));
          let near = 0;
          panels.forEach((_, i) => {
            if (Math.abs(offset(i) - x) < Math.abs(offset(near) - x)) near = i;
          });
          setActive(near);
        },
      });
      tl.to({}, { duration: HOLD / 2 });
      for (let i = 1; i < count; i += 1) {
        tl.to(track, { x: () => -offset(i), duration: 1 }).to({}, { duration: i === count - 1 ? HOLD / 2 : HOLD });
      }
      triggerRef.current = tl.scrollTrigger ?? null;
      /* Punto del recorrido (0 a 1) en que el panel i está quieto: para la barra de avance. */
      stopsRef.current = panels.map((_, i) => {
        const reach = i === 0 ? 0 : HOLD / 2 + i + (i - 1) * HOLD;
        return (reach + HOLD / 4) / tl.duration();
      });
      return () => {
        triggerRef.current = null;
        pin.classList.remove("is-horizontal");
        setHorizontal(false);
      };
    });
    return () => mm.revert();
  }, [count]);

  /* Solo el video del panel activo se carga y se reproduce (en silencio). */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const videos = Array.from(track.querySelectorAll<HTMLVideoElement>("video[data-src]"));
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    videos.forEach((video, index) => {
      if (horizontal && !saveData && index === active) {
        if (!video.getAttribute("src")) video.src = video.dataset.src ?? "";
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [active, horizontal]);

  const goTo = (index: number) => {
    const st = triggerRef.current;
    if (!st) {
      document.getElementById(`panel-${services[index].slug}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const y = st.start + (st.end - st.start) * (stopsRef.current[index] ?? index / (count - 1));
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className={`hp${horizontal ? " is-horizontal" : ""}`} ref={pinRef}>
      <ol className="hp-track" ref={trackRef}>
        {services.map((service, index) => {
          const Icon = serviceIcons[service.icon];
          const video = serviceVideos[service.slug];
          return (
            <li
              key={service.slug}
              id={`panel-${service.slug}`}
              className={`hp-panel${index === active ? " is-active" : ""}`}
              style={{ "--tone": tones[index] } as CSSProperties}
            >
              {video ? (
                <video
                  className="hp-video"
                  data-src={video.src}
                  poster={video.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              ) : null}
              <div className="hp-copy">
                <p className="hp-count">
                  <span className="hp-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  {index + 1} / {count}
                </p>
                <h3>{service.title}</h3>
                <p className="hp-tagline">{service.tagline}</p>
                <p className="hp-summary">{service.summary}</p>
                <ul className="hp-offers" aria-label={`Qué incluye ${service.title}`}>
                  {service.offers.map((offer) => (
                    <li key={offer.title}>{offer.title}</li>
                  ))}
                </ul>
                <div className="hp-actions">
                  {video ? <VideoButton video={video} label="Ver el video" className="video-btn hp-video-btn" /> : null}
                  <Link href={`/servicios#${service.slug}`} className="hp-link">
                    Ver el servicio
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <nav className="hp-progress" aria-label="Ir a un servicio">
        {services.map((service, index) => (
          <button
            key={service.slug}
            type="button"
            className={index === active ? "is-active" : undefined}
            aria-current={index === active ? "true" : undefined}
            onClick={() => goTo(index)}
            style={{ "--tone": tones[index] } as CSSProperties}
          >
            <span className="hp-bar" aria-hidden="true" />
            {service.title}
          </button>
        ))}
      </nav>
    </div>
  );
}
