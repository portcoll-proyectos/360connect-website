import { Briefcase, HeartHandshake, Scale, TrendingUp, type LucideIcon } from "lucide-react";
import type { ServiceIcon } from "@/lib/content";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  cx: HeartHandshake,
  sales: TrendingUp,
  backoffice: Briefcase,
  collection: Scale,
};
