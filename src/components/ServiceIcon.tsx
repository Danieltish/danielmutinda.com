import {
  Bot,
  Building2,
  Cloud,
  Compass,
  Database,
  Globe,
  GraduationCap,
  Lightbulb,
  Palette,
  Plug,
  Radio,
  Rocket,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  sparkles: Sparkles,
  bot: Bot,
  palette: Palette,
  rocket: Rocket,
  plug: Plug,
  database: Database,
  radio: Radio,
  cloud: Cloud,
  wrench: Wrench,
  lightbulb: Lightbulb,
  cart: ShoppingCart,
  building: Building2,
  graduation: GraduationCap,
  compass: Compass,
};

export default function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
