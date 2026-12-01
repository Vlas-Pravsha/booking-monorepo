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
    <div className={cn("mb-8 space-y-8", className)}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-4">
          {eyebrow && (
            <span className="bg-muted text-muted-foreground ring-border/20 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset">
              {eyebrow}
            </span>
          )}

          <div className="space-y-2">
            <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="text-muted-foreground/80 max-w-2xl text-base">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {action && <div className="flex shrink-0 lg:pb-1">{action}</div>}
      </div>

      {insights.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => (
            <div
              key={`${insight.label}-${insight.value}`}
              className={cn(
                "bg-card rounded-xl border p-5 shadow-sm",
                semanticToneStyles[insight.tone ?? "neutral"].card
              )}
            >
              <p className="text-muted-foreground text-xs font-medium">
                {insight.label}
              </p>
              <p className="text-foreground mt-2 text-2xl font-bold tracking-tight">
                {insight.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
