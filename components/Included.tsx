import { FileChartColumn, LayoutDashboard, type LucideIcon } from "lucide-react";
import { included } from "@/lib/content";

const icons: Record<(typeof included.items)[number]["key"], LucideIcon> = {
  reportes: FileChartColumn,
  dashboard: LayoutDashboard,
};

/* Lo que trae cada campaña: 72 horas de configuración, reportes diarios y dashboard.
   Sirve sobre la banda índigo ("dark") y sobre fondo claro ("light"). */
export default function Included({ tone = "dark" }: { tone?: "dark" | "light" }) {
  // Sobre la banda cuelga de un h2; dentro del proceso, de un h3.
  const Heading = tone === "light" ? "h4" : "h3";
  return (
    <ul className={`included included-${tone}`} data-reveal-group>
      <li className="included-figure" data-reveal-item>
        <strong>
          {included.setupHours}
          <span> h</span>
        </strong>
        <p>{included.setupText}</p>
      </li>
      {included.items.map((item) => {
        const Icon = icons[item.key];
        return (
          <li key={item.key} data-reveal-item>
            <Icon size={34} strokeWidth={1.3} aria-hidden="true" />
            <Heading>{item.title}</Heading>
            <p>{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
