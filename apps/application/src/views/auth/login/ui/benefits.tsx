"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/shared/ui/button";

const LOGIN_BENEFITS = [
  {
    description: "Гості бронюють столи 24/7 через вашу сторінку",
    title: "Онлайн-бронювання",
  },
  {
    description: "SMS та Email повідомлення зменшують no-shows на 70%",
    title: "Автоматичні нагадування",
  },
  {
    description: "Бачите завантаженість, прибуток та поведінку гостей",
    title: "Аналітика",
  },
];

export function Benefits() {
  return (
    <div className="w-full max-w-lg">
      <div className="mb-8 text-center">
        <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
          Все для вашого бізнесу
        </h2>
        <p className="text-muted-foreground">
          Ефективне керування бронюваннями в одному місці
        </p>
      </div>

      <div className="grid gap-4">
        {LOGIN_BENEFITS.map((benefit, i) => (
          <div
            key={benefit.title}
            className="bg-card/60 border-border/50 hover:shadow-primary/5 rounded-2xl border p-6 backdrop-blur-sm transition-all hover:shadow-lg"
          >
            <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-2xl">
              <span className="text-primary text-2xl font-bold">{i + 1}</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
            <p className="text-muted-foreground text-sm">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>

      <div className="from-primary to-primary/80 text-primary-foreground mt-8 rounded-2xl bg-gradient-to-br p-6">
        <div className="mb-4 flex items-center gap-3">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold">
            Тариф &quot;Старт&quot; безкоштовно
          </span>
        </div>
        <p className="mb-4 text-sm opacity-90">
          Отримайте повний функціонал для малого бізнесу без жодних витрат
        </p>
        <Button variant="secondary" className="w-full" asChild>
          <Link href="/register">Спробувати безкоштовно</Link>
        </Button>
      </div>
    </div>
  );
}
