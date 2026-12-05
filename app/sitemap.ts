import type { MetadataRoute } from "next";

import { siteUrl as base } from "@/lib/site";
const updated = new Date("2026-12-03");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    /* Indicadores queda fuera: trae información financiera interna y no se indexa. */
    ...["nosotros", "servicios", "cobranza"].map((path) => ({
      url: `${base}/${path}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${base}/privacidad`, lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
  ];
}
