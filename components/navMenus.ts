import {
  BellRing,
  Gavel,
  Handshake,
  Layers,
  MapPinned,
  PhoneCall,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { collectionStages, direction, pillars, services, type CollectionStage } from "@/lib/content";
import { directionIcons, pillarIcons } from "./icons";
import { serviceIcons } from "./serviceIcons";

export type MenuItem = {
  title: string;
  text?: string;
  href: string;
  icon: LucideIcon;
};

export type MenuConfig = {
  id: string;
  label: string;
  /* Sección del inicio a la que lleva el texto de la opción. */
  href: string;
  /* Página completa. */
  page: string;
  feature: { title: string; text?: string; action: string; icons: LucideIcon[] };
  groups: { label: string; items: MenuItem[] }[];
};

export const stageIcons: Record<CollectionStage["icon"], LucideIcon> = {
  bell: BellRing,
  phone: PhoneCall,
  handshake: Handshake,
  map: MapPinned,
  scale: Scale,
  gavel: Gavel,
};

export const navMenus: MenuConfig[] = [
  {
    id: "nosotros",
    label: "Nosotros",
    href: "/#nosotros",
    page: "/nosotros",
    feature: {
      title: "Quiénes somos",
      text: "Propósito, misión, visión y la forma en que trabajamos con cada cliente.",
      action: "Conoce 360°Connect",
      icons: direction.map((item) => directionIcons[item.key]),
    },
    groups: [
      {
        label: "Direccionamiento",
        items: direction.map((item) => ({
          title: item.label,
          href: `/nosotros#${item.key}`,
          icon: directionIcons[item.key],
        })),
      },
      {
        label: "Pilares",
        items: pillars.map((pillar) => ({
          title: pillar.title,
          href: `/nosotros#pilar-${pillar.key}`,
          icon: pillarIcons[pillar.key],
        })),
      },
    ],
  },
  {
    id: "servicios",
    label: "Servicios",
    href: "/#servicios",
    page: "/servicios",
    feature: {
      title: "Contact center y cobranza",
      text: "Cuatro servicios que comparten canales, datos y equipo.",
      action: "Ver todos los servicios",
      icons: services.map((service) => serviceIcons[service.icon]),
    },
    groups: [
      {
        label: "Servicios",
        items: services.map((service) => ({
          title: service.title,
          text: service.tagline,
          href: `/servicios#${service.slug}`,
          icon: serviceIcons[service.icon],
        })),
      },
    ],
  },
  {
    id: "cobranza",
    label: "Cobranza 360°",
    href: "/#cobranza",
    page: "/cobranza",
    feature: {
      title: "El ciclo completo de la cobranza",
      text: "De la prevención al proceso judicial, con un solo equipo.",
      action: "Ver el ciclo de cobranza",
      icons: [Layers, ...collectionStages.slice(0, 4).map((stage) => stageIcons[stage.icon])],
    },
    groups: [
      {
        label: "Administrativa",
        items: collectionStages
          .filter((stage) => stage.group === "Administrativa")
          .map((stage) => ({
            title: `Cobranza ${stage.title.toLowerCase()}`,
            href: `/cobranza#etapa-${stage.slug}`,
            icon: stageIcons[stage.icon],
          })),
      },
      {
        label: "Legal",
        items: collectionStages
          .filter((stage) => stage.group === "Legal")
          .map((stage) => ({
            title: `Cobranza ${stage.title.toLowerCase()}`,
            href: `/cobranza#etapa-${stage.slug}`,
            icon: stageIcons[stage.icon],
          })),
      },
    ],
  },
];
