"use client";

import {
  Clock,
  Eye,
  Globe,
  MapPin,
  Phone,
  UtensilsCrossed,
} from "lucide-react";

import type { RestaurantUpsertPayload } from "@/entities/restaurant";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent } from "@/shared/ui/card";

interface RestaurantLivePreviewProps {
  draft: RestaurantUpsertPayload;
}

export function RestaurantLivePreview({ draft }: RestaurantLivePreviewProps) {
  const heroUrl = draft.heroImage?.trim() ?? "";
  const logoUrl = draft.logo?.trim() ?? "";

  return (
    <div className="space-y-3.5 xl:sticky xl:top-6">
      <div className="text-muted-foreground flex items-center gap-2 px-1 text-sm font-medium">
        <Eye className="h-4 w-4" />
        <span>Так ваш заклад бачать гості</span>
      </div>

      <Card className="border-border/70 bg-card overflow-hidden rounded-2xl shadow-sm">
        <div className="bg-muted relative h-52 w-full overflow-hidden">
          {heroUrl ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroUrl})` }}
            />
          ) : (
            <div className="from-primary/20 via-muted to-muted/80 absolute inset-0 bg-linear-to-br" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />

          <div className="relative flex h-full flex-col justify-between p-5">
            <div className="flex items-center justify-between gap-2">
              {draft.domain ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  <Globe className="h-3.5 w-3.5" />
                  <span className="max-w-52 truncate">
                    {draft.domain}.table-reserve.com
                  </span>
                </span>
              ) : (
                <span />
              )}

              {draft.priceRange ? (
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-900">
                  {draft.priceRange}
                </span>
              ) : null}
            </div>

            <div className="flex items-end gap-3.5">
              {logoUrl ? (
                <div
                  className="h-12 w-12 shrink-0 rounded-xl border border-white/25 bg-white bg-contain bg-center bg-no-repeat shadow-sm"
                  style={{ backgroundImage: `url(${logoUrl})` }}
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
              )}

              <div className="min-w-0">
                <p className="truncate text-xl leading-tight font-semibold text-white">
                  {draft.name || "Назва вашого закладу"}
                </p>
                <p className="mt-1 truncate text-sm text-white/85">
                  {draft.cuisine || "Тип кухні"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <CardContent className="space-y-4 p-5">
          <p className="text-foreground text-sm leading-relaxed">
            {draft.shortDescription ||
              "Тут з'явиться ваш короткий слоган, що передає атмосферу закладу."}
          </p>

          <div className="border-border/60 space-y-2.5 border-t pt-3.5 text-sm">
            <div className="text-muted-foreground flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{draft.address || "Вкажіть адресу закладу"}</span>
            </div>
            <div className="text-muted-foreground flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{draft.workHours || "Години роботи"}</span>
            </div>
            {draft.phone ? (
              <div className="text-muted-foreground flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{draft.phone}</span>
              </div>
            ) : null}
          </div>

          {draft.features.length > 0 ? (
            <div className="border-border/60 flex flex-wrap gap-2 border-t pt-3.5">
              {draft.features.slice(0, 6).map((feature) => (
                <Badge
                  key={feature}
                  variant="secondary"
                  className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-normal"
                >
                  {feature}
                </Badge>
              ))}
              {draft.features.length > 6 ? (
                <Badge
                  variant="secondary"
                  className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-normal"
                >
                  +{draft.features.length - 6}
                </Badge>
              ) : null}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
