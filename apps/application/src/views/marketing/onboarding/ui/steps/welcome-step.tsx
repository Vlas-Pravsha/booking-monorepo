"use client";

import { PartyPopper } from "lucide-react";
import * as React from "react";

import { Card, CardContent } from "@/shared/ui/card";

export function WelcomeStep() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-12 text-center">
        <div className="bg-primary/20 mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full">
          <PartyPopper className="text-primary h-12 w-12" />
        </div>
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
          Ласкаво просимо!
        </h1>
        <p className="text-muted-foreground mx-auto max-w-xl text-xl">
          Дякуємо, що обрали TableReserve. Разом ми створимо найкращу систему
          бронювання для вашого ресторану.
        </p>
      </div>

      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
        {[
          { description: "Швидке налаштування", title: "5 хвилин" },
          { description: "14 днів пробного періоду", title: "Безкоштовно" },
          { description: "Безліч столиків та гостей", title: "Без обмежень" },
        ].map((item) => (
          <Card
            key={item.title}
            className="bg-muted/30 hover:bg-primary/5 border-none transition-colors"
          >
            <CardContent className="pt-6 text-center">
              <h3 className="mb-1 font-semibold">{item.title}</h3>
              <p className="text-muted-foreground text-sm">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
