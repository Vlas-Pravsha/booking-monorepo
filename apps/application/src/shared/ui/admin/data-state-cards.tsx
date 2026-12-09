"use client";

import { Info, Store, X } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";

export function SampleDataNotice() {
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="border-warning/30 bg-warning/8 flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-sm">
      <div className="flex items-start gap-3">
        <div className="bg-warning/15 text-warning mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
          <Info className="h-4 w-4" />
        </div>
        <div className="space-y-0.5">
          <p className="text-foreground font-medium">
            У списку є приклади для ознайомлення
          </p>
          <p className="text-muted-foreground text-xs leading-relaxed">
            Вони позначені міткою «Приклад», щоб ви могли протестувати роботу
            панелі. Коли з&apos;являться реальні гості, їхні записи
            відображатимуться поруч.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Сховати підказку"
        className="text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg p-1 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function MissingRestaurantState() {
  return (
    <Card className="border-border/70 bg-card mx-auto max-w-lg rounded-2xl shadow-xs">
      <CardContent className="flex flex-col items-center px-6 py-12 text-center">
        <div className="bg-primary/10 text-primary mb-4 flex h-14 w-14 items-center justify-center rounded-2xl">
          <Store className="h-7 w-7" />
        </div>
        <h2 className="text-foreground text-lg font-semibold">
          Спочатку додайте свій заклад
        </h2>
        <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
          Розкажіть про ресторан, вкажіть графік роботи та столи — це займе
          кілька хвилин, після чого панель запрацює на повну.
        </p>
        <Button asChild className="mt-6 rounded-xl">
          <Link href="/onboarding">Налаштувати заклад</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
