"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { useAuthCurrentUser } from "@/features/auth/session";
import { semanticToneStyles } from "@/shared/config";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

const floatingBadges = [
  {
    className: "top-16 left-[8%] animate-[float_6s_ease-in-out_infinite]",
    delay: 0,
    text: "🚀 Безкоштовний старт",
  },
  {
    className: "top-32 right-[10%] animate-[float_6s_ease-in-out_infinite]",
    delay: 300,
    text: "⚡ 15 хвилин налаштування",
  },
  {
    className: "bottom-40 left-[12%] animate-[float_6s_ease-in-out_infinite]",
    delay: 500,
    text: "💬 Підтримка 24/7",
  },
] as const;

const trustPoints = [
  "Жодної кредитної картки",
  "Відмова від підписки будь-коли",
] as const;

function AnimatedShapes() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-primary/10 absolute top-1/4 left-1/4 h-72 w-72 animate-pulse rounded-full blur-3xl" />
        <div className="bg-primary/8 absolute right-1/4 bottom-1/4 h-96 w-96 animate-pulse rounded-full blur-3xl delay-1000" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.02]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="dots"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>
      <div className="from-primary/0 via-primary/30 to-primary/0 absolute top-20 left-[5%] h-32 w-px animate-pulse bg-gradient-to-b" />
      <div className="from-primary/0 via-primary/20 to-primary/0 absolute right-[8%] bottom-32 h-48 w-px animate-pulse bg-gradient-to-b delay-500" />
      <div className="via-primary/20 absolute top-1/3 right-[20%] h-px w-24 bg-gradient-to-r from-transparent to-transparent" />
      <div className="via-primary/30 absolute bottom-1/4 left-[15%] h-px w-16 bg-gradient-to-r from-transparent to-transparent" />
    </>
  );
}

function FloatingBadge({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={cn("absolute hidden lg:block", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function LandingCTA() {
  const currentUser = useAuthCurrentUser();
  const primaryCta = currentUser
    ? { href: "/admin", label: "Відкрити кабінет" }
    : { href: "/register", label: "Спробувати безкоштовно" };

  return (
    <section className="relative overflow-hidden py-24 sm:py-36 lg:py-44">
      <AnimatedShapes />

      {floatingBadges.map((badge) => (
        <FloatingBadge
          key={badge.text}
          className={badge.className}
          delay={badge.delay}
        >
          <div className="border-primary/20 bg-card/80 rounded-full border px-4 py-2 text-sm font-medium shadow-lg backdrop-blur-md">
            {badge.text}
          </div>
        </FloatingBadge>
      ))}

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="border-primary/30 bg-primary/10 mb-6 inline-flex items-center gap-2 rounded-full border px-5 py-2 sm:mb-8">
            <Sparkles className="text-primary h-4 w-4 animate-pulse" />
            <span className="text-primary text-xs font-semibold tracking-wider uppercase sm:text-sm">
              Почніть зараз
            </span>
          </div>

          <h1 className="mb-6 text-4xl leading-[1.1] font-black tracking-tight sm:mb-8 sm:text-6xl lg:text-7xl">
            Готові перевести
            <br className="hidden sm:block" />
            <span className="from-primary via-primary/80 to-primary/60 bg-linear-to-r bg-clip-text text-transparent">
              {" "}
              свій ресторан{" "}
            </span>
            <br className="hidden sm:block" />
            на новий рівень?
          </h1>

          <p className="text-muted-foreground mx-auto mb-10 max-w-2xl text-lg sm:mb-12 sm:text-xl">
            Приєднуйтеся до сотень ресторанів, які вже автоматизували бронювання
            та заощаджують 10+ годин на тиждень.
          </p>

          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center sm:gap-5">
            <Button
              size="lg"
              className="group shadow-primary/25 hover:shadow-primary/40 h-14 px-10 text-lg font-bold shadow-2xl transition-all hover:scale-105"
              asChild
            >
              <Link href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-lg font-semibold"
              asChild
            >
              <Link href="#features">Як це працює</Link>
            </Button>
          </div>

          <div className="text-muted-foreground mt-12 flex flex-col items-center justify-center gap-4 text-sm sm:mt-16 sm:flex-row sm:gap-8">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-center gap-2">
                <div
                  className={cn(
                    "h-2 w-2 rounded-full",
                    semanticToneStyles.success.dot
                  )}
                />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
