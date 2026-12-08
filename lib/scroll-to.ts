import { getLenis } from "./lenis";

/*
 * Desplaza hasta un elemento dejando libre el espacio del header fijo. Si el
 * elemento ya define scroll-margin-top en el CSS, ese margen manda (Lenis y el
 * navegador lo respetan solos); si no, se usa el desplazamiento por defecto.
 */
export function scrollToElement(element: Element, offset = -96, immediate = false) {
  const margin = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  const extra = margin > 0 ? 0 : offset;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(element as HTMLElement, { offset: extra, duration: 1.1, force: true, immediate });
    return;
  }
  const top = element.getBoundingClientRect().top + window.scrollY - margin + extra;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduced || immediate ? "auto" : "smooth" });
}
