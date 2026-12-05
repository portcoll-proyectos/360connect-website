import {
  Bot,
  BrainCircuit,
  Compass,
  CreditCard,
  Eye,
  Globe2,
  Mail,
  MessageCircle,
  Network,
  PhoneCall,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { FileLock2, Scale, ServerCog, ShieldCheck } from "lucide-react";
import type { channels, compliance, direction, pillars } from "@/lib/content";

export const complianceIcons: Record<(typeof compliance)[number]["key"], LucideIcon> = {
  datos: FileLock2,
  consumidor: ShieldCheck,
  cobranzas: Scale,
  continuidad: ServerCog,
};

export const channelIcons: Record<(typeof channels)[number]["key"], LucideIcon> = {
  voz: PhoneCall,
  mensajeria: MessageCircle,
  correo: Mail,
  bots: Bot,
  pagos: CreditCard,
};

export const pillarIcons: Record<(typeof pillars)[number]["key"], LucideIcon> = {
  omnicanalidad: Network,
  inteligencia: BrainCircuit,
  global: Globe2,
};

export const directionIcons: Record<(typeof direction)[number]["key"], LucideIcon> = {
  proposito: Sparkles,
  mision: Target,
  vision: Eye,
  enfoque: Compass,
};
