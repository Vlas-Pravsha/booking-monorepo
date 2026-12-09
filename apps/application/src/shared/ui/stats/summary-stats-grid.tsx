import type { ComponentType, ReactNode } from "react";

import type { SemanticTone } from "@/shared/config";
import { semanticToneStyles } from "@/shared/config";
import { cn } from "@/shared/lib/utils";

import { CardContent } from "../card";
import { SurfaceCard } from "../surface-card";

export interface SummaryStatItem {
  hint?: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  tone?: SemanticTone;
  value: ReactNode;
}

interface SummaryStatsGridProps {
  items: readonly SummaryStatItem[];
  className?: string;
  columnsClassName?: string;
}

export function SummaryStatsGrid({
  items,
  className,
  columnsClassName = "sm:grid-cols-2 xl:grid-cols-4",
}: SummaryStatsGridProps) {
  return (
    <div className={cn("grid gap-5", columnsClassName, className)}>
      {items.map((item) => {
        const tone = semanticToneStyles[item.tone ?? "neutral"];

        return (
          <SurfaceCard key={item.label}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 space-y-1.5">
                  <p className="text-muted-foreground truncate text-sm font-medium">
                    {item.label}
                  </p>
                  <p className="text-foreground text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                    {item.value}
                  </p>
                  {item.hint ? (
                    <p className="text-muted-foreground pt-0.5 text-sm">
                      {item.hint}
                    </p>
                  ) : null}
                </div>

                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                    tone.icon
                  )}
                >
                  <item.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </SurfaceCard>
        );
      })}
    </div>
  );
}
