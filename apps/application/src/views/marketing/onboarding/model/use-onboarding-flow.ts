"use client";

import * as React from "react";
import { toast } from "sonner";

import {
  applyRestaurantDraftPatch,
  createRestaurantDraft,
  getRestaurantSaveErrorMessage,
  normalizeRestaurantUpsertPayload,
  toRestaurantUpsertPayload,
  useMyRestaurantQuery,
  useUpsertMyRestaurantMutation,
  validateFullRestaurantDraft,
  validateRestaurantDraftSection,
} from "@/entities/restaurant";
import type {
  RestaurantFieldErrors,
  RestaurantValidationSection,
} from "@/entities/restaurant";

import { INITIAL_ONBOARDING_DRAFT, ONBOARDING_STEPS } from "./types";
import type { OnboardingRestaurantDraft } from "./types";

function mapStepToValidationSection(
  step: number
): RestaurantValidationSection | null {
  if (step === 1) {
    return "identity";
  }

  if (step === 2) {
    return "content";
  }

  if (step === 3) {
    return "operations";
  }

  return null;
}

function mapValidationSectionToStep(
  section: RestaurantValidationSection
): number {
  if (section === "identity") {
    return 1;
  }

  if (section === "content") {
    return 2;
  }

  return 3;
}

function filterVisibleErrors(
  allErrors: RestaurantFieldErrors,
  touchedFields: ReadonlySet<string>,
  isStepSubmitted: boolean
): RestaurantFieldErrors {
  if (isStepSubmitted) {
    return allErrors;
  }

  const visibleErrors: RestaurantFieldErrors = {};

  for (const [key, message] of Object.entries(allErrors)) {
    if (touchedFields.has(key)) {
      visibleErrors[key] = message;
    }
  }

  return visibleErrors;
}

function useOnboardingDraftState(accessToken: string | null) {
  const [draftOverride, setDraftOverride] =
    React.useState<OnboardingRestaurantDraft | null>(null);
  const [savedDomainOverride, setSavedDomainOverride] = React.useState<
    string | null
  >(null);
  const { data: existingRestaurant, isLoading } = useMyRestaurantQuery(
    accessToken,
    Boolean(accessToken)
  );
  const isReady = !isLoading;
  const baseDraft = React.useMemo(
    () =>
      existingRestaurant
        ? toRestaurantUpsertPayload(existingRestaurant)
        : createRestaurantDraft(),
    [existingRestaurant]
  );
  const draft =
    draftOverride ?? (isReady ? baseDraft : INITIAL_ONBOARDING_DRAFT);
  const savedRestaurantDomain =
    savedDomainOverride ?? existingRestaurant?.domain ?? "";

  const replaceDraft = React.useCallback(
    (nextDraft: OnboardingRestaurantDraft) => {
      setDraftOverride(nextDraft);
    },
    []
  );

  const patchDraft = React.useCallback(
    (patch: Partial<OnboardingRestaurantDraft>) => {
      setDraftOverride((currentDraft: OnboardingRestaurantDraft | null) =>
        applyRestaurantDraftPatch(currentDraft ?? baseDraft, patch)
      );
    },
    [baseDraft]
  );

  const setSavedRestaurantDomain = React.useCallback((domain: string) => {
    setSavedDomainOverride(domain);
  }, []);

  return {
    draft,
    isReady,
    patchDraft,
    replaceDraft,
    savedRestaurantDomain,
    setSavedRestaurantDomain,
  };
}

function getNextActionLabel(currentStep: number, isSaving: boolean): string {
  if (isSaving) {
    return "Зберігаємо...";
  }

  if (currentStep === ONBOARDING_STEPS.length - 2) {
    return "Завершити";
  }

  return "Далі";
}

function findFirstInvalidSection(draft: OnboardingRestaurantDraft): {
  firstMessage?: string;
  section: RestaurantValidationSection;
} | null {
  const validation = validateFullRestaurantDraft(draft);
  const orderedSections: readonly RestaurantValidationSection[] = [
    "identity",
    "content",
    "operations",
  ];

  for (const section of orderedSections) {
    const sectionResult = validation.bySection[section];

    if (!sectionResult.isValid) {
      return {
        firstMessage: sectionResult.firstMessage,
        section,
      };
    }
  }

  return null;
}

export function useOnboardingFlowController(accessToken: string | null) {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [touchedFields, setTouchedFields] = React.useState<Set<string>>(
    () => new Set()
  );
  const [submittedSteps, setSubmittedSteps] = React.useState<Set<number>>(
    () => new Set()
  );

  const onboardingDraftState = useOnboardingDraftState(accessToken);
  const saveDraftMutation = useUpsertMyRestaurantMutation(accessToken);
  const isCompletionStep = currentStep === ONBOARDING_STEPS.length - 1;

  const fullValidation = React.useMemo(
    () => validateFullRestaurantDraft(onboardingDraftState.draft),
    [onboardingDraftState.draft]
  );

  const stepIssueCounts = React.useMemo(
    () => ({
      0: 0,
      1: submittedSteps.has(1)
        ? fullValidation.bySection.identity.issueCount
        : 0,
      2: submittedSteps.has(2)
        ? fullValidation.bySection.content.issueCount
        : 0,
      3: submittedSteps.has(3)
        ? fullValidation.bySection.operations.issueCount
        : 0,
      4: 0,
    }),
    [fullValidation.bySection, submittedSteps]
  );

  const activeSection = mapStepToValidationSection(currentStep);
  const isCurrentStepSubmitted = submittedSteps.has(currentStep);

  const visibleStepErrors = React.useMemo(() => {
    if (!activeSection) {
      return {};
    }

    return filterVisibleErrors(
      fullValidation.bySection[activeSection].errors,
      touchedFields,
      isCurrentStepSubmitted
    );
  }, [
    activeSection,
    fullValidation.bySection,
    isCurrentStepSubmitted,
    touchedFields,
  ]);

  const markFieldTouched = React.useCallback((fieldKey: string) => {
    setTouchedFields((previous) => {
      if (previous.has(fieldKey)) {
        return previous;
      }

      return new Set([...previous, fieldKey]);
    });
  }, []);

  const markStepSubmitted = React.useCallback((step: number) => {
    setSubmittedSteps((previous) => {
      if (previous.has(step)) {
        return previous;
      }

      return new Set([...previous, step]);
    });
  }, []);

  const goToPreviousStep = React.useCallback(() => {
    setCurrentStep((step) => Math.max(0, step - 1));
  }, []);

  const goToStep = React.useCallback(
    (targetStep: number) => {
      if (targetStep < 0 || targetStep >= ONBOARDING_STEPS.length - 1) {
        return;
      }

      if (targetStep <= currentStep) {
        setCurrentStep(targetStep);
        return;
      }

      for (let step = 1; step < targetStep; step += 1) {
        const section = mapStepToValidationSection(step);

        if (section) {
          const result = validateRestaurantDraftSection(
            section,
            onboardingDraftState.draft
          );

          if (!result.isValid) {
            markStepSubmitted(step);
            setCurrentStep(step);
            toast.error(
              result.firstMessage ??
                "Заповніть обов'язкові поля поточного кроку"
            );
            return;
          }
        }
      }

      setCurrentStep(targetStep);
    },
    [currentStep, markStepSubmitted, onboardingDraftState.draft]
  );

  const goToNextStep = React.useCallback(async () => {
    if (currentStep >= ONBOARDING_STEPS.length - 1) {
      return;
    }

    const section = mapStepToValidationSection(currentStep);

    if (section) {
      const stepValidation = validateRestaurantDraftSection(
        section,
        onboardingDraftState.draft
      );

      if (!stepValidation.isValid) {
        markStepSubmitted(currentStep);
        toast.error(
          stepValidation.firstMessage ??
            "Виправте помилки у формі перед переходом далі"
        );
        return;
      }
    }

    if (currentStep !== ONBOARDING_STEPS.length - 2) {
      setCurrentStep((step) => step + 1);
      return;
    }

    const normalizedDraft = normalizeRestaurantUpsertPayload(
      onboardingDraftState.draft
    );
    const invalidSection = findFirstInvalidSection(normalizedDraft);

    if (invalidSection) {
      const targetStep = mapValidationSectionToStep(invalidSection.section);
      setSubmittedSteps(new Set([1, 2, 3]));
      setCurrentStep(targetStep);
      toast.error(
        invalidSection.firstMessage ??
          "Перевірте правильність заповнення всіх кроків онбордингу"
      );
      return;
    }

    try {
      onboardingDraftState.replaceDraft(normalizedDraft);

      const savedRestaurant =
        await saveDraftMutation.mutateAsync(normalizedDraft);
      onboardingDraftState.setSavedRestaurantDomain(savedRestaurant.domain);
      toast.success("Онбординг успішно збережено!");
      setCurrentStep((step) => step + 1);
    } catch (error) {
      toast.error(
        getRestaurantSaveErrorMessage(
          error,
          "Не вдалося зберегти ресторан. Спробуйте ще раз."
        )
      );
    }
  }, [currentStep, markStepSubmitted, onboardingDraftState, saveDraftMutation]);

  return {
    currentStep,
    draft: onboardingDraftState.draft,
    errors: visibleStepErrors,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    isCompletionStep,
    isReady: onboardingDraftState.isReady,
    isSaving: saveDraftMutation.isPending,
    onFieldTouch: markFieldTouched,
    patchDraft: onboardingDraftState.patchDraft,
    primaryActionLabel: getNextActionLabel(
      currentStep,
      saveDraftMutation.isPending
    ),
    savedRestaurantDomain: onboardingDraftState.savedRestaurantDomain,
    showValidationSummary: isCurrentStepSubmitted,
    stepIssueCounts,
  };
}
