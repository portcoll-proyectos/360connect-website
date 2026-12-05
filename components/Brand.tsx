import { useId } from "react";

/*
 * Isotipo provisional de 360°Connect: el "vórtice dinámico" del manual de
 * identidad (segmentos curvos en índigo, aguamarina y plata) con la chispa
 * central dorada. Se dibuja en SVG porque aún no existe el vector oficial;
 * cuando llegue, reemplaza este componente.
 */

type Blade = { start: number; span: number; r0: number; r1: number; width: number; tone: "aqua" | "indigo" | "silver" };

const blades: Blade[] = [
  { start: -30, span: 105, r0: 46, r1: 36, width: 10, tone: "aqua" },
  { start: 60, span: 105, r0: 46, r1: 36, width: 10, tone: "silver" },
  { start: 150, span: 105, r0: 46, r1: 36, width: 10, tone: "aqua" },
  { start: 240, span: 105, r0: 46, r1: 36, width: 10, tone: "indigo" },
  { start: 15, span: 95, r0: 32, r1: 22, width: 8, tone: "aqua" },
  { start: 135, span: 95, r0: 32, r1: 22, width: 8, tone: "silver" },
  { start: 255, span: 95, r0: 32, r1: 22, width: 8, tone: "indigo" },
];

function point(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return `${(radius * Math.sin(rad)).toFixed(2)} ${(-radius * Math.cos(rad)).toFixed(2)}`;
}

/* Cuchilla en espiral: se estrecha en ambos extremos y se curva hacia el centro. */
function bladePath({ start, span, r0, r1, width }: Blade) {
  const steps = 36;
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = start + span * t;
    const radius = r0 + (r1 - r0) * t * t;
    const half = (width / 2) * Math.pow(Math.sin(Math.PI * t), 0.7) * (1 - 0.35 * t);
    outer.push(point(angle, radius + half));
    inner.push(point(angle, radius - half));
  }
  return `M${outer.join(" L")} L${inner.reverse().join(" L")} Z`;
}

const paths = blades.map((blade) => ({ d: bladePath(blade), tone: blade.tone }));

export function BrandMark({
  className,
  tone = "light",
  animated = false,
  title,
}: {
  className?: string;
  /* light: sobre fondo claro. dark: el índigo pasa a blanco (regla de inversión). */
  tone?: "light" | "dark";
  animated?: boolean;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const colors = {
    aqua: "#00A88F",
    silver: "#A0A8B6",
    indigo: tone === "dark" ? "#FFFFFF" : "#0F2C59",
  };

  return (
    <svg
      className={`brand-mark${animated ? " is-animated" : ""}${className ? ` ${className}` : ""}`}
      viewBox="-52 -52 104 104"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <radialGradient id={`spark-${id}`}>
          <stop offset="0" stopColor="#FFAE00" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFAE00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="brand-mark-blades">
        {paths.map((path, index) => (
          <path key={index} d={path.d} fill={colors[path.tone]} />
        ))}
      </g>
      <circle className="brand-mark-glow" r="12" fill={`url(#spark-${id})`} />
      <circle className="brand-mark-spark" r="3.6" fill="#FFAE00" />
    </svg>
  );
}

export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className={`wordmark wordmark-${tone}`}>
      <span className="wordmark-360">
        360<span className="wordmark-deg">°</span>
      </span>
      <span className="wordmark-connect">Connect</span>
    </span>
  );
}

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <span className={`logo${className ? ` ${className}` : ""}`}>
      <BrandMark tone={tone} className="logo-mark" />
      <Wordmark tone={tone} />
    </span>
  );
}
