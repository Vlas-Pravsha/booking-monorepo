"use client";

import { Check, Sparkles } from "lucide-react";
import * as React from "react";

const REGISTER_STEPS = [
  {
    description: "Створіть обліковий запис за 2 хвилини",
    num: 1,
    title: "Реєстрація",
  },
  {
    description: "Додайте столи та налаштуйте графік роботи",
    num: 2,
    title: "Налаштування",
  },
  {
    description: "Отримайте посилання на вашу сторінку бронювання",
    num: 3,
    title: "Посилання",
  },
  {
    description: "Почніть приймати бронювання вже сьогодні",
    num: 4,
    title: "Прибуток",
  },
];

export function HowItWorks() {
  return (
    <div className="w-full max-w-lg">
      <div className="mb-8 text-center">
        <h2 className="mb-3 text-2xl font-bold sm:text-3xl">Всього 4 кроки</h2>
        <p className="text-muted-foreground">
          Почніть приймати бронювання за 15 хвилин
        </p>
      </div>

      <div className="grid gap-4">
        {REGISTER_STEPS.map((step) => (
          <div
            key={step.title}
            className="bg-card/60 border-border/50 hover:shadow-primary/5 rounded-2xl border p-5 backdrop-blur-sm transition-all hover:shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <span className="text-primary text-lg font-bold">
                  {step.num}
                </span>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">{step.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="from-primary/10 via-primary/5 to-primary/10 border-primary/20 mt-8 rounded-2xl border bg-gradient-to-br p-6">
        <div className="mb-3 flex items-center gap-3">
          <Sparkles className="text-primary h-5 w-5" />
          <span className="font-semibold">
            Безкоштовний тариф &quot;Старт&quot;
          </span>
        </div>
        <p className="text-muted-foreground mb-4 text-sm">
          Повний функціонал для малого бізнесу без жодних витрат
        </p>
        <ul className="space-y-2">
          {["До 50 бронювань/міс", "Базова аналітика", "Підтримка"].map(
            (item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <Check className="text-primary h-4 w-4" />
                {item}
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}
