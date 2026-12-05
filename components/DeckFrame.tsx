"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, Minimize2 } from "lucide-react";

/* Muestra una presentación HTML autocontenida (con su propia navegación,
   índice y gráficos) dentro del sitio, con pantalla completa y enlace aparte. */
export default function DeckFrame({ src, title }: { src: string; title: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frameRef.current?.requestFullscreen?.();
  };

  return (
    <div className="deck-frame">
      <div className="deck-frame-bar">
        <p>
          Usa las flechas del teclado, los botones o desliza en el celular. El índice está arriba a la
          derecha.
        </p>
        <div className="deck-frame-actions">
          <button type="button" className="btn btn-secondary" onClick={toggleFullscreen}>
            {fullscreen ? (
              <Minimize2 size={16} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Maximize2 size={16} strokeWidth={2} aria-hidden="true" />
            )}
            {fullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
          </button>
          <a className="btn btn-secondary" href={src} target="_blank" rel="noopener">
            Abrir en otra pestaña
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="deck-frame-stage" ref={frameRef}>
        <iframe src={src} title={title} loading="lazy" allow="fullscreen" />
      </div>
    </div>
  );
}
