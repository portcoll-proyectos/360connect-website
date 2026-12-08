"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, setLenis } from "@/lib/lenis";
import { scrollToElement } from "@/lib/scroll-to";

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = -84;

/*
 * Los enlaces a una sección de la misma página (#contacto, /#contacto en el
 * inicio) se resuelven aquí, en fase de captura: así corremos antes que
 * next/link, que no hace nada cuando la URL ya tiene ese mismo hash. Por eso
 * el botón funciona todas las veces que se presione, no solo la primera.
 */
function onAnchorClick(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
  if (!anchor || anchor.target === "_blank") return;
  if (anchor.classList.contains("skip-link")) return;

  const href = anchor.getAttribute("href");
  if (!href) return;

  let hash: string | null = null;
  /* El logo y «Inicio» en el propio inicio: volver arriba, siempre. */
  if (href === "/" && window.location.pathname === "/") {
    hash = "#";
  } else if (href.startsWith("#")) {
    hash = href;
  } else if (href.startsWith("/#") && window.location.pathname === "/") {
    hash = href.slice(1);
  }
  if (!hash) return;

  let target: Element | null = null;
  if (hash !== "#" && hash !== "#top") {
    try {
      target = document.querySelector(hash);
    } catch {
      return;
    }
    if (!target) return;
  }

  event.preventDefault();
  if (hash === "#") window.history.replaceState(null, "", "/");
  else window.history.pushState(null, "", hash);

  /* Un cuadro después: si el clic vino del menú móvil, el menú ya se cerró y
     el desplazamiento suave vuelve a estar activo. */
  requestAnimationFrame(() => {
    if (target) {
      scrollToElement(target, HEADER_OFFSET);
    } else {
      const lenis = getLenis();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenis) lenis.scrollTo(0, { duration: 1.1, force: true });
      else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      return;
    }
    /* Después del desplazamiento: quien escuche el hash (las etapas de
       cobranza) puede llevar a su propio punto. */
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    document.addEventListener("click", onAnchorClick, { capture: true });
    return () => document.removeEventListener("click", onAnchorClick, { capture: true });
  }, []);

  /*
   * Al llegar con un hash (desde otra página o al recargar /#contacto), el
   * navegador salta antes de que las secciones animadas midan su alto y queda
   * lejos. Volvemos a colocar la sección cuando la página ya se armó, salvo que
   * la persona ya haya empezado a desplazarse por su cuenta.
   */
  useEffect(() => {
    const hash = window.location.hash;
    /* Las etapas de cobranza (#etapa-…) ya se colocan solas en su escena. */
    if (!hash || hash === "#top" || hash.startsWith("#etapa-")) return;
    let target: Element | null = null;
    try {
      target = document.querySelector(hash);
    } catch {
      return;
    }
    if (!target) return;
    const found = target;
    let touched = false;
    const stop = () => {
      touched = true;
    };
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    const place = () => {
      if (touched) return;
      ScrollTrigger.refresh();
      scrollToElement(found, HEADER_OFFSET, true);
    };
    const timers = [150, 700, 1500].map((ms) => window.setTimeout(place, ms));
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      setLenis(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    setLenis(lenis);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    const onLoad = () => refresh();

    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
