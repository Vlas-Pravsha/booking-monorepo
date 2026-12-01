"use client";

import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Sparkles,
  Utensils,
} from "lucide-react";

import { cn } from "@/shared/lib/utils";

import { ONBOARDING_STEPS } from "../model/types";

const ONBOARDING_PROGRESS_ITEMS = [
  { ...ONBOARDING_STEPS[0], icon: Sparkles },
  { ...ONBOARDING_STEPS[1], icon: Utensils },
  { ...ONBOARDING_STEPS[2], icon: Sparkles },
  { ...ONBOARDING_STEPS[3], icon: Clock },
  { ...ONBOARDING_STEPS[4], icon: CheckCircle2 },
] as const;

function getProgressWidth(currentStep: number) {
  return `${(currentStep / (ONBOARDING_STEPS.length - 1)) * 100}%`;
}

function StepStatusIcon({
  hasErrors,
  icon: Icon,
  isCompleted,
}: {
  hasErrors: boolean;
  icon: LucideIcon;
  isCompleted: boolean;
}) {
  if (hasErrors) {
    return <AlertCircle className="h-5 w-5" />;
  }

  if (isCompleted) {
    return <Check className="h-5 w-5" />;
  }

  return <Icon className="h-5 w-5" />;
}

interface OnboardingProgressProps {
  currentStep: number;
  onSelectStep?: (step: number) => void;
  stepIssueCounts?: Record<number, number>;
}

export function OnboardingProgress({
  currentStep,
  onSelectStep,
  stepIssueCounts,
}: OnboardingProgressProps) {
  return (
    <div className="mb-12">
      <div className="mb-4 flex items-center justify-between">
        {ONBOARDING_PROGRESS_ITEMS.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const issueCount = stepIssueCounts?.[index] ?? 0;
          const hasErrors = issueCount > 0;
          const isSelectable =
            Boolean(onSelectStep) && index < ONBOARDING_STEPS.length - 1;

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isSelectable}
              onClick={() => onSelectStep?.(index)}
              className={cn(
                "group relative flex flex-col items-center focus-visible:outline-none",
                isSelectable ? "cursor-pointer" : "cursor-default"
              )}
            >
              <div
                className={cn(
                  "relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300",
                  hasErrors && "border-danger bg-danger/10 text-danger",
                  !hasErrors &&
                    isCompleted &&
                    "border-primary bg-primary text-primary-foreground",
                  !hasErrors &&
                    isActive &&
                    "border-primary bg-primary/10 text-primary",
                  !hasErrors &&
                    !isActive &&
                    !isCompleted &&
                    "border-muted bg-muted text-muted-foreground group-hover:border-primary/40"
                )}
              >
                <StepStatusIcon
                  hasErrors={hasErrors}
                  icon={step.icon}
                  isCompleted={isCompleted}
                />

                {hasErrors ? (
                  <span className="bg-danger text-danger-foreground absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold">
                    {issueCount}
                  </span>
                ) : null}
              </div>
              <span
                className={cn(
                  "mt-2 hidden text-xs font-medium sm:block",
                  hasErrors && "text-danger",
                  !hasErrors &&
                    (isActive ? "text-primary" : "text-muted-foreground")
                )}
              >
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-muted relative h-1.5 overflow-hidden rounded-full">
        <div
          className="bg-primary absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{ width: getProgressWidth(currentStep) }}
        />
      </div>
    </div>
  );
}
