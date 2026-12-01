"use client";

import type { RestaurantFieldErrors } from "@/entities/restaurant";

import type { OnboardingRestaurantDraft } from "../model/types";
import { CompletionStep } from "./steps/completion-step";
import { RestaurantInfoStep } from "./steps/restaurant-info-step";
import { ScheduleStep } from "./steps/schedule-step";
import { SiteContentStep } from "./steps/site-content-step";
import { WelcomeStep } from "./steps/welcome-step";

interface OnboardingStepContentProps {
  currentStep: number;
  draft: OnboardingRestaurantDraft;
  errors: RestaurantFieldErrors;
  onFieldTouch: (fieldKey: string) => void;
  onPatch: (patch: Partial<OnboardingRestaurantDraft>) => void;
  savedRestaurantDomain: string;
  showValidationSummary: boolean;
}

export function OnboardingStepContent({
  currentStep,
  draft,
  errors,
  onFieldTouch,
  onPatch,
  savedRestaurantDomain,
  showValidationSummary,
}: OnboardingStepContentProps) {
  switch (currentStep) {
    case 0: {
      return <WelcomeStep />;
    }
    case 1: {
      return (
        <RestaurantInfoStep
          draft={draft}
          errors={errors}
          onFieldTouch={onFieldTouch}
          onPatch={onPatch}
          showValidationSummary={showValidationSummary}
        />
      );
    }
    case 2: {
      return (
        <SiteContentStep
          draft={draft}
          errors={errors}
          onFieldTouch={onFieldTouch}
          onPatch={onPatch}
          showValidationSummary={showValidationSummary}
        />
      );
    }
    case 3: {
      return (
        <ScheduleStep
          draft={draft}
          errors={errors}
          onFieldTouch={onFieldTouch}
          onPatch={onPatch}
          showValidationSummary={showValidationSummary}
        />
      );
    }
    case 4: {
      return <CompletionStep domain={savedRestaurantDomain || draft.domain} />;
    }
    default: {
      return null;
    }
  }
}
