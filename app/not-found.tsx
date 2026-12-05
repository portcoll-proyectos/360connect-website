import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Brand";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-grid" aria-hidden="true" />
      <div className="container not-found-inner">
        <Link href="/" aria-label="360°Connect, inicio" className="not-found-logo">
          <Logo tone="dark" />
        </Link>

        <p className="not-found-code">404</p>
        <h1>Esta página no está conectada.</h1>
        <p>
          Puede que el enlace haya cambiado o que la dirección no exista. Desde el inicio
          llegas a todo el sitio.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="btn btn-primary btn-lg">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            Volver al inicio
          </Link>
          <Link href="/#contacto" className="btn btn-ghost btn-lg">
            Contáctanos
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
