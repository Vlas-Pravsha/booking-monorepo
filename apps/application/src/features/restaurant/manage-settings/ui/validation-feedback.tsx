"use client";

import { AlertCircle } from "lucide-react";

import type { RestaurantFieldErrors } from "@/entities/restaurant";
import { cn } from "@/shared/lib/utils";

interface FieldValidationErrorProps {
  id?: string;
  message?: string;
}

export function FieldValidationError({
  id,
  message,
}: FieldValidationErrorProps) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      role="alert"
      className="text-danger flex items-center gap-1.5 text-xs font-medium"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

interface SectionValidationAlertProps {
  className?: string;
  errors?: RestaurantFieldErrors;
  show?: boolean;
  title?: string;
}

export function SectionValidationAlert({
  className,
  errors,
  show = false,
  title = "Перевірте заповнення полів цього розділу:",
}: SectionValidationAlertProps) {
  if (!show || !errors) {
    return null;
  }

  const uniqueMessages = [...new Set(Object.values(errors))];

  if (uniqueMessages.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      className={cn(
        "border-danger/25 bg-danger/5 text-danger rounded-2xl border p-4 text-sm",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div className="space-y-1.5">
          <p className="font-semibold">{title}</p>
          <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed">
            {uniqueMessages.slice(0, 6).map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
          {uniqueMessages.length > 6 ? (
            <p className="text-xs opacity-80">
              Та ще {String(uniqueMessages.length - 6)} полів потребують уваги.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export const invalidControlClassName =
  "border-danger/70 focus-visible:ring-danger focus-visible:border-danger";
