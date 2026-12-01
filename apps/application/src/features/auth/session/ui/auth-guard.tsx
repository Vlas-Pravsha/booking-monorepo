"use client";

import { ShieldCheck } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAppSelector } from "@/shared/lib/store";

import {
  selectIsAuthenticated,
  selectIsAuthHydrated,
} from "../model/selectors";

interface AuthGuardProps {
  children: React.ReactNode;
  mode: "guest" | "protected";
}

function AuthLoadingState() {
  return (
    <div className="bg-background flex min-h-screen items-center justify-center px-4">
      <div className="border-border/60 bg-card/90 w-full max-w-md rounded-3xl border p-8 text-center shadow-xl backdrop-blur-sm">
        <div className="bg-primary/10 mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl">
          <ShieldCheck className="text-primary h-7 w-7" />
        </div>
        <h2 className="mb-2 text-xl font-semibold">Перевіряємо сесію</h2>
        <p className="text-muted-foreground mb-6 text-sm">
          Підключаємо ваш обліковий запис і готуємо робочий простір.
        </p>
        <div className="bg-muted h-2 overflow-hidden rounded-full">
          <div className="bg-primary h-full w-1/2 animate-pulse rounded-full" />
        </div>
      </div>
    </div>
  );
}

const getAuthRedirectPath = (
  mode: AuthGuardProps["mode"],
  isAuthenticated: boolean,
  pathname: string | null
) => {
  if (mode === "protected" && !isAuthenticated) {
    const nextPath = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
    return `/login${nextPath}`;
  }

  if (mode === "guest" && isAuthenticated) {
    return "/onboarding";
  }

  return null;
};

const shouldShowLoadingState = (
  mode: AuthGuardProps["mode"],
  isAuthenticated: boolean,
  isHydrated: boolean
) => {
  if (!isHydrated) {
    return true;
  }

  if (mode === "protected") {
    return !isAuthenticated;
  }

  return isAuthenticated;
};

export function AuthGuard({ children, mode }: AuthGuardProps) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isHydrated = useAppSelector(selectIsAuthHydrated);
  const pathname = usePathname();
  const router = useRouter();
  const redirectPath = getAuthRedirectPath(mode, isAuthenticated, pathname);

  useEffect(() => {
    if (isHydrated && redirectPath) {
      router.replace(redirectPath);
    }
  }, [isHydrated, redirectPath, router]);

  if (shouldShowLoadingState(mode, isAuthenticated, isHydrated)) {
    return <AuthLoadingState />;
  }

  return children;
}
