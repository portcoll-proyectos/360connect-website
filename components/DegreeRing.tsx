/*
 * Anillo graduado de 0° a 360° que rodea el globo del hero: marca cada 5°,
 * trazo largo cada 30° y rótulo en los cuatro cuadrantes. Gira muy despacio.
 */
const SIZE = 1000;
const C = SIZE / 2;
const R = 470;

const ticks = Array.from({ length: 72 }, (_, index) => index * 5);
const labels = [0, 90, 180, 270];

const round = (value: number) => Math.round(value * 100) / 100;

function polar(angle: number, radius: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: round(C + radius * Math.cos(rad)), y: round(C + radius * Math.sin(rad)) };
}

export default function DegreeRing({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" focusable="false">
      <circle cx={C} cy={C} r={R} className="ring-base" />
      <g className="ring-rotor">
        {ticks.map((angle) => {
          const major = angle % 30 === 0;
          const a = polar(angle, R);
          const b = polar(angle, R - (major ? 22 : 10));
          return (
            <line
              key={angle}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={major ? "ring-tick is-major" : "ring-tick"}
            />
          );
        })}
        {labels.map((angle) => {
          const at = polar(angle, R + 26);
          return (
            <text key={angle} x={at.x} y={at.y} className="ring-label" textAnchor="middle" dominantBaseline="middle">
              {angle}°
            </text>
          );
        })}
        {/* Arco aguamarina: el tramo del ciclo que se está atendiendo. */}
        <path
          d={`M ${polar(-28, R).x} ${polar(-28, R).y} A ${R} ${R} 0 0 1 ${polar(62, R).x} ${polar(62, R).y}`}
          className="ring-arc"
        />
        <circle cx={polar(62, R).x} cy={polar(62, R).y} r="7" className="ring-node" />
      </g>
    </svg>
  );
}
