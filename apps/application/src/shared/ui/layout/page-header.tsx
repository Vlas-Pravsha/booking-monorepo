"use client";

import * as React from "react";

import type { SemanticTone } from "@/shared/config";
import { semanticToneStyles } from "@/shared/config";
import { cn } from "@/shared/lib/utils";

interface HeaderInsight {
  label: string;
  tone?: SemanticTone;
  value: string;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  eyebrow?: string;
  insights?: readonly HeaderInsight[];
  className?: string;
}

const EMPTY_INSIGHTS: readonly HeaderInsight[] = [];

export function PageHeader({
  title,
  subtitle,
  action,
  eyebrow,
  insights = EMPTY_INSIGHTS,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("space-y-5", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-2">
          {eyebrow ? (
            <p className="text-muted-foreground text-sm font-medium">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="text-muted-foreground max-w-3xl text-sm leading-relaxed sm:text-base">
              {subtitle}
            </p>
          ) : null}
        </div>

        {action ? (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {action}
          </div>
        ) : null}
      </div>

      {insights.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => (
            <div
              key={`${insight.label}-${insight.value}`}
              className={cn(
                "bg-card rounded-2xl border p-4 shadow-2xs",
                semanticToneStyles[insight.tone ?? "neutral"].card
              )}
            >
              <p className="text-muted-foreground text-xs font-medium">
                {insight.label}
              </p>
              <p className="text-foreground mt-1 text-xl font-semibold tracking-tight">
                {insight.value}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </header>
  );
}
