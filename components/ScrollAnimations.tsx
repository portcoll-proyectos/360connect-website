"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: group,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Títulos que entran palabra por palabra.
      gsap.utils.toArray<HTMLElement>("[data-reveal-words]").forEach((element) => {
        gsap.from(element.querySelectorAll(".rw > span"), {
          yPercent: 110,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.055,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      // Íconos en anillo que aparecen girando.
      gsap.utils.toArray<HTMLElement>("[data-reveal-pop]").forEach((group) => {
        gsap.from(group.querySelectorAll(".ring-icon"), {
          scale: 0.4,
          rotate: -90,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.8)",
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-line]").forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: line,
            start: "top 92%",
            once: true,
          },
        });
      });
    });

    return () => context.revert();
  }, []);

  return null;
}
