/* Dirección pública del sitio. Orden: la variable NEXT_PUBLIC_SITE_URL si existe;
   si no, el dominio de producción que Vercel entrega en el build
   (360connect.vercel.app); y en local, localhost. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
