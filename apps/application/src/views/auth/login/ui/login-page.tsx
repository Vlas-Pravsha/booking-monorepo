"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { LoginForm } from "@/features/auth/email-auth";
import { setSession } from "@/features/auth/session";
import { useAppDispatch } from "@/shared/lib/store";
import {
  AnimatedBackground,
  DefaultFloatingElements,
} from "@/shared/ui/animated-background";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

import { Benefits } from "./benefits";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const handleAuthenticated = React.useCallback(
    (session: Parameters<typeof setSession>[0]) => {
      dispatch(setSession(session));
    },
    [dispatch]
  );

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight">
              TableReserve
              <span className="text-primary">.com</span>
            </span>
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              На головну
            </Link>
          </Button>
        </div>
      </header>

      <main className="from-background via-muted/20 to-background relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-b py-20">
        <AnimatedBackground />

        <DefaultFloatingElements />

        <Container className="relative">
          <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-20">
            <React.Suspense fallback={<div className="w-full max-w-md" />}>
              <LoginForm onAuthenticated={handleAuthenticated} />
            </React.Suspense>
            <Benefits />
          </div>
        </Container>
      </main>
    </div>
  );
}
