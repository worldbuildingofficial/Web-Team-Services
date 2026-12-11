import React from "react";
import {
  Layers,
  Smartphone,
  Globe,
  TrendingUp,
  Search,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/lib/services";

export function ServiceIcon({
  iconKey,
  className = "w-6 h-6",
}: {
  iconKey: ServiceItem["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "trending":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "search":
      return <Search className={className} aria-hidden="true" />;
    case "sparkles":
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
