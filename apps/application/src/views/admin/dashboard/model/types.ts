import type { ComponentType } from "react";

import type { SemanticTone } from "@/shared/config";

export interface StatCardItem {
  description: string;
  href?: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  tone?: SemanticTone;
  value: string;
}

export interface OccupancySlot {
  bookings: number;
  fill: number;
  time: string;
}
