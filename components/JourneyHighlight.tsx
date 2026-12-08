"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Resalta un servicio a la vez según el scroll, bajando o subiendo.
 * - En escritorio los cuatro escalones están en una fila: el avance por la
 *   sección se reparte en cuatro tramos, uno por servicio.
 * - En tableta y móvil están apilados: se resalta el que pasa por el centro.
 * Al pasar el cursor sobre un escalón, ese queda resaltado. Fuera de la
 * sección no se resalta ninguno.
 */
export default function JourneyHighlight({ listId }: { listId: string }) {
  useEffect(() => {
    const list = document.getElementById(listId);
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>(".journey-step"));
    if (!steps.length) return;

    let current = -1;
    const activate = (index: number) => {
      if (index === current) return;
      current = index;
      list.classList.toggle("is-live", index >= 0);
      steps.forEach((step, i) => step.classList.toggle("is-active", i === index));
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 981px)", () => {
      ScrollTrigger.create({
        trigger: list,
        start: "top 78%",
        end: "bottom 30%",
        onUpdate: (self) => activate(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
        onLeave: () => activate(-1),
        onLeaveBack: () => activate(-1),
      });
    });
    mm.add("(max-width: 980px)", () => {
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 58%",
          end: "bottom 58%",
          onToggle: (self) => {
            if (self.isActive) activate(i);
            else if (current === i) activate(-1);
          },
        });
      });
    });

    const enter = (event: Event) => activate(steps.indexOf(event.currentTarget as HTMLElement));
    steps.forEach((step) => step.addEventListener("pointerenter", enter));

    return () => {
      mm.revert();
      steps.forEach((step) => step.removeEventListener("pointerenter", enter));
      activate(-1);
    };
  }, [listId]);

  return null;
}
