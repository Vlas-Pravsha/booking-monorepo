"use client";

import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { buildTenantSiteUrl } from "@/shared/lib/tenant";
import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";

interface CompletionStepProps {
  domain: string;
}

export function CompletionStep({ domain }: CompletionStepProps) {
  const domainUrl = buildTenantSiteUrl(domain);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 text-center">
        <div className="bg-primary/20 mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full">
          <CheckCircle2 className="text-primary h-14 w-14" />
        </div>
        <h1 className="mb-4 text-4xl font-bold">Все готово!</h1>
        <p className="text-muted-foreground mx-auto max-w-md text-xl">
          Ваш ресторан успішно налаштований. Тепер ви можете почати приймати
          бронювання.
        </p>
      </div>

      <div className="mx-auto max-w-md space-y-4">
        <Card className="bg-primary/10 border-primary/20 border border-none">
          <CardContent className="pt-6">
            <p className="text-muted-foreground mb-2 text-center text-sm">
              Ваша сторінка бронювання
            </p>
            <div className="flex items-center justify-center gap-2">
              <Link
                href={domainUrl}
                className="text-primary text-lg font-bold hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                {domainUrl.replace(/^https?:\/\//u, "")}
              </Link>
            </div>
            <p className="text-muted-foreground mt-3 text-center text-xs">
              Поділіться цим посиланням з вашими гостями
            </p>
          </CardContent>
        </Card>

        <Card className="bg-muted/30 border-none">
          <CardContent className="space-y-4 pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                <Check className="text-primary h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">AI-оптимізація</p>
                <p className="text-muted-foreground text-sm">
                  Система сама знайде найкращі слоти для бронювань
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                <Check className="text-primary h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Telegram-бот</p>
                <p className="text-muted-foreground text-sm">
                  Сповіщення про нові бронювання
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2">
          <Button size="lg" className="h-12 w-full" asChild>
            <Link href="/admin">
              Перейти до панелі керування
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" className="h-12 w-full" asChild>
            <Link href={domainUrl} target="_blank" rel="noopener noreferrer">
              Переглянути публічну сторінку
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
