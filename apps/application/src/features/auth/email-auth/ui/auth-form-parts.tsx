"use client";

import { Eye, EyeOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

interface AuthFormIntroProps {
  badgeLabel: string;
  description: string;
  icon: LucideIcon;
  title: string;
}

export function AuthFormIntro({
  badgeLabel,
  description,
  icon: Icon,
  title,
}: AuthFormIntroProps) {
  return (
    <div className="mb-8 text-center">
      <div className="border-primary/20 bg-primary/10 mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2">
        <Icon className="text-primary h-4 w-4 animate-pulse" />
        <span className="text-primary text-sm font-medium">{badgeLabel}</span>
      </div>
      <h1 className="mb-3 text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

interface AuthFormCardProps {
  children: React.ReactNode;
}

export function AuthFormCard({ children }: AuthFormCardProps) {
  return (
    <div className="border-border/60 bg-card/90 shadow-primary/10 rounded-3xl border p-8 shadow-2xl backdrop-blur-sm">
      {children}
    </div>
  );
}

interface AuthCardFooterProps {
  actionHref: string;
  actionLabel: string;
  prompt?: string;
  textAlign?: "left" | "center";
  variant?: "ghost" | "outline";
}

export function AuthCardFooter({
  actionHref,
  actionLabel,
  prompt,
  textAlign = "left",
  variant = "outline",
}: AuthCardFooterProps) {
  return (
    <div className="border-border/50 mt-8 border-t pt-6">
      {prompt ? (
        <p
          className={cn(
            "text-muted-foreground mb-4 text-sm",
            textAlign === "center" && "text-center"
          )}
        >
          {prompt}
        </p>
      ) : null}
      <Button variant={variant} className="w-full" asChild>
        <Link href={actionHref}>{actionLabel}</Link>
      </Button>
    </div>
  );
}

interface AuthFieldErrorProps {
  message?: string;
}

export function AuthFieldError({ message }: AuthFieldErrorProps) {
  if (!message) {
    return null;
  }

  return <p className="text-danger text-xs">{message}</p>;
}

interface AuthFormErrorProps {
  message?: string;
}

export function AuthFormError({ message }: AuthFormErrorProps) {
  if (!message) {
    return null;
  }

  return (
    <div className="border-danger/20 bg-danger/5 text-danger rounded-2xl border px-4 py-3 text-sm">
      {message}
    </div>
  );
}

interface AuthSuccessStateProps {
  actionHref: string;
  actionLabel: string;
  description: string;
  icon: LucideIcon;
  title: string;
}

export function AuthSuccessState({
  actionHref,
  actionLabel,
  description,
  icon: Icon,
  title,
}: AuthSuccessStateProps) {
  return (
    <div className="w-full max-w-md">
      <AuthFormCard>
        <div className="text-center">
          <div className="bg-primary/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
            <Icon className="text-primary h-8 w-8" />
          </div>
          <h2 className="mb-4 text-2xl font-bold">{title}</h2>
          <p className="text-muted-foreground mb-8">{description}</p>
          <Button className="w-full" asChild>
            <Link href={actionHref}>{actionLabel}</Link>
          </Button>
        </div>
      </AuthFormCard>
    </div>
  );
}

interface AuthTextFieldProps extends Omit<
  React.ComponentProps<typeof Input>,
  "id"
> {
  error?: string;
  id: string;
  label: string;
}

export function AuthTextField({
  error,
  id,
  label,
  ...inputProps
}: AuthTextFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...inputProps} />
      <AuthFieldError message={error} />
    </div>
  );
}

interface AuthPasswordFieldProps extends Omit<
  React.ComponentProps<typeof Input>,
  "id" | "type"
> {
  error?: string;
  helperHref?: string;
  helperLabel?: string;
  id: string;
  label: string;
}

export function AuthPasswordField({
  error,
  helperHref,
  helperLabel,
  id,
  label,
  ...inputProps
}: AuthPasswordFieldProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {helperHref && helperLabel ? (
          <Link
            href={helperHref}
            className="text-primary text-xs hover:underline"
          >
            {helperLabel}
          </Link>
        ) : null}
      </div>
      <div className="relative">
        <Input
          id={id}
          type={isVisible ? "text" : "password"}
          className="pr-10"
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setIsVisible((value) => !value)}
          aria-label={isVisible ? "Приховати пароль" : "Показати пароль"}
          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
        >
          {isVisible ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>
      <AuthFieldError message={error} />
    </div>
  );
}
