import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function LabActions() {
  return (
    <div className="hero-actions">
      <Link href="/#contacto" className="btn btn-primary btn-lg">
        Conversemos
        <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
      </Link>
      <Link href="/#servicios" className="btn btn-ghost btn-lg">
        Ver servicios
        <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
      </Link>
    </div>
  );
}
