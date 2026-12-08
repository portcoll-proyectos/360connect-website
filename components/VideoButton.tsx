"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { getLenis } from "@/lib/lenis";

/*
 * Botón que abre un video en una ventana emergente (<dialog> nativo: Escape
 * la cierra y el foco vuelve al botón). El video solo se descarga al abrirla.
 */
export type VideoInfo = { src: string; poster: string; title: string };

export default function VideoButton({
  video,
  label = "Ver el video",
  className = "video-btn",
}: {
  video: VideoInfo;
  label?: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      getLenis()?.stop();
      videoRef.current?.play().catch(() => undefined);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const close = () => {
    videoRef.current?.pause();
    getLenis()?.start();
    setOpen(false);
  };

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <span className="video-btn-icon" aria-hidden="true">
          <Play size={14} strokeWidth={2.2} fill="currentColor" />
        </span>
        {label}
      </button>
      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-label={video.title}
        onClose={close}
        onClick={(event) => {
          /* Un clic fuera del video (en el fondo) cierra la ventana. */
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="video-dialog-inner">
          <div className="video-dialog-bar">
            <p>{video.title}</p>
            <button type="button" className="video-dialog-close" onClick={close} aria-label="Cerrar el video">
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          {open ? (
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              autoPlay
              preload="auto"
            />
          ) : null}
        </div>
      </dialog>
    </>
  );
}
