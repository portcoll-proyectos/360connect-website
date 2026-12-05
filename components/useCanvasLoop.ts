"use client";

import { useEffect, useRef, type RefObject } from "react";

export type Pointer = { x: number; y: number; inside: boolean; speed: number };

export type LoopFrame = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  pointer: Pointer;
};

/* Ajusta el canvas a su sección, sigue el puntero y solo anima cuando la
   sección está en pantalla. Con movimiento reducido dibuja un único cuadro. */
export function useCanvasLoop(
  sectionRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  draw: (frame: LoopFrame) => void,
  options: { settleFrames?: number } = {},
) {
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });
  const settle = options.settleFrames ?? 1;

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer: Pointer = { x: -9999, y: -9999, inside: false, speed: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let time = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      pointer.speed *= 0.9;
      drawRef.current({ ctx, width, height, time, pointer });
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const box = section.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (pointer.inside) pointer.speed = Math.min(pointer.speed + Math.hypot(x - pointer.x, y - pointer.y), 400);
      pointer.x = x;
      pointer.y = y;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(section);

    let io: IntersectionObserver | null = null;
    if (reduce) {
      for (let i = 0; i < settle; i++) {
        time += 1 / 60;
        drawRef.current({ ctx, width, height, time, pointer });
      }
    } else {
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      });
      io.observe(section);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      io?.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [sectionRef, canvasRef, settle]);
}
