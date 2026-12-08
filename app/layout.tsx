import { siteUrl } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./sections.css";
import "./pages.css";
import "./connect.css";
import "./splash.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollAnimations from "@/components/ScrollAnimations";
import IntroLoader, { introBootScript } from "@/components/IntroLoader";
import { site } from "@/lib/content";

/* La palabra "Connect" del logotipo es Montserrat: la usamos en todo el sitio. */
const montserrat = localFont({
  src: [
    { path: "./fonts/Montserrat-Variable.woff2", weight: "300 800", style: "normal" },
    { path: "./fonts/Montserrat-Italic-Variable.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
  fallback: ["Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

const title = "360°Connect · Contact center y gestión de cobranza";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · 360°Connect" },
  description: site.description,
  keywords: [
    "contact center Ecuador",
    "gestión de cobranza",
    "cobranza preventiva",
    "cobranza judicial",
    "customer experience",
    "BPO",
    "back office",
    "omnicanalidad",
    "agentes virtuales",
  ],
  applicationName: "360°Connect",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "/",
    siteName: "360°Connect",
    title,
    description: site.description,
  },
  twitter: { card: "summary", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#081325",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-EC" className={montserrat.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <IntroLoader />
        <SmoothScroll />
        <ScrollAnimations />
        {children}
      </body>
    </html>
  );
}
