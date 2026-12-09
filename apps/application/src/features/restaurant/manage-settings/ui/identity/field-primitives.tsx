"use client";

import type { ComponentType, ReactNode } from "react";

import { cn } from "@/shared/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";

import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";

export function FieldMessageOrHint({
  error,
  errorId,
  hint,
}: {
  error?: string;
  errorId: string;
  hint?: string;
}) {
  if (error) {
    return <FieldValidationError id={errorId} message={error} />;
  }

  if (hint) {
    return <p className="text-muted-foreground text-xs">{hint}</p>;
  }

  return null;
}

export function IdentityEditorCard({
  children,
  description,
  icon: Icon,
  title,
}: {
  children: ReactNode;
  description: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
}) {
  return (
    <Card className="border-border/70 bg-card rounded-2xl shadow-xs">
      <CardHeader className="p-5 pb-4 sm:p-6 sm:pb-4">
        <div className="flex items-start gap-3.5">
          <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-lg font-semibold">{title}</CardTitle>
            <CardDescription className="text-sm leading-relaxed">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 p-5 pt-0 sm:p-6 sm:pt-0">
        {children}
      </CardContent>
    </Card>
  );
}

interface IdentityInputFieldProps {
  error?: string;
  hint?: string;
  id: string;
  label: string;
  onBlur?: () => void;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: "email" | "tel" | "text" | "url";
  value: string;
}

export function IdentityInputField({
  error,
  hint,
  id,
  label,
  onBlur,
  onChange,
  placeholder,
  required = false,
  type = "text",
  value,
}: IdentityInputFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? <span className="text-danger ml-1">*</span> : null}
      </Label>
      <Input
        id={id}
        type={type}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-11 rounded-xl px-3.5 text-sm",
          error && invalidControlClassName
        )}
        value={value}
        onBlur={onBlur}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <FieldMessageOrHint error={error} errorId={errorId} hint={hint} />
    </div>
  );
}

interface IdentityTextareaFieldProps {
  error?: string;
  hint?: string;
  id: string;
  label: string;
  onBlur?: () => void;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  rows?: number;
  value: string;
}

export function IdentityTextareaField({
  error,
  hint,
  id,
  label,
  onBlur,
  onChange,
  placeholder,
  required = false,
  rows = 3,
  value,
}: IdentityTextareaFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? <span className="text-danger ml-1">*</span> : null}
      </Label>
      <Textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn("rounded-xl", error && invalidControlClassName)}
        value={value}
        onBlur={onBlur}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <FieldMessageOrHint error={error} errorId={errorId} hint={hint} />
    </div>
  );
}
