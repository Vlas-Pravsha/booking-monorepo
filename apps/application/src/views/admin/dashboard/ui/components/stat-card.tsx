import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { semanticToneStyles } from "@/shared/config";
import { cn } from "@/shared/lib/utils";
import { CardContent } from "@/shared/ui/card";
import { SurfaceCard } from "@/shared/ui/surface-card";

import type { StatCardItem } from "../../model/types";

interface StatCardProps {
  className?: string;
  item: StatCardItem;
}

export function StatCard({ item, className }: StatCardProps) {
  const tone = semanticToneStyles[item.tone ?? "neutral"];

  const cardBody = (
    <SurfaceCard
      interactive={Boolean(item.href)}
      className={cn("h-full", className)}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <p className="text-muted-foreground text-sm font-medium">
              {item.title}
            </p>
            <p className="text-foreground text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
              {item.value}
            </p>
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

        <div className="mt-4 flex items-center justify-between gap-2">
          <p className="text-muted-foreground truncate text-sm">
            {item.description}
          </p>
          {item.href ? (
            <ArrowUpRight className="text-muted-foreground h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
          ) : null}
        </div>
      </CardContent>
    </SurfaceCard>
  );

  if (item.href) {
    return (
      <Link href={item.href} className="block h-full">
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}
