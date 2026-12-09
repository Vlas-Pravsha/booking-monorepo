"use client";

import { useSearchParams } from "next/navigation";
import * as React from "react";
import { toast } from "sonner";

import {
  applyRestaurantDraftPatch,
  createRestaurantDraft,
  getRestaurantSaveErrorMessage,
  normalizeRestaurantUpsertPayload,
  restaurantValidationSectionSchema,
  toRestaurantUpsertPayload,
  useMyRestaurantQuery,
  useUpsertMyRestaurantMutation,
  validateFullRestaurantDraft,
} from "@/entities/restaurant";
import type {
  RestaurantFieldErrors,
  RestaurantUpsertPayload,
  RestaurantValidationSection,
} from "@/entities/restaurant";
import { useAuthAccessToken } from "@/features/auth/session";
import {
  countEnabledSiteSections,
  countSiteContentItems,
} from "@/features/restaurant";

const ORDERED_SECTIONS: readonly RestaurantValidationSection[] = [
  "identity",
  "content",
  "operations",
];

function filterVisibleSectionErrors(
  sectionErrors: RestaurantFieldErrors,
  touchedFields: ReadonlySet<string>,
  hasAttemptedSave: boolean
): RestaurantFieldErrors {
  if (hasAttemptedSave) {
    return sectionErrors;
  }

  const visibleErrors: RestaurantFieldErrors = {};

  for (const [key, message] of Object.entries(sectionErrors)) {
    if (touchedFields.has(key)) {
      visibleErrors[key] = message;
    }
  }

  return visibleErrors;
}

function useRestaurantDraftState(accessToken: string | null) {
  const [draftOverride, setDraftOverride] =
    React.useState<RestaurantUpsertPayload | null>(null);
  const { data: restaurant, isLoading } = useMyRestaurantQuery(
    accessToken,
    Boolean(accessToken)
  );
  const isReady = !isLoading;
  const baseDraft = React.useMemo(
    () =>
      restaurant
        ? toRestaurantUpsertPayload(restaurant)
        : createRestaurantDraft(),
    [restaurant]
  );
  const draft = draftOverride ?? baseDraft;
  const hasUnsavedChanges = draftOverride !== null;

  const replaceDraft = React.useCallback(
    (nextDraft: RestaurantUpsertPayload | null) => {
      setDraftOverride(nextDraft);
    },
    []
  );

  const patchDraft = React.useCallback(
    (patch: Partial<RestaurantUpsertPayload>) => {
      setDraftOverride((currentDraft) =>
        applyRestaurantDraftPatch(currentDraft ?? baseDraft, patch)
      );
    },
    [baseDraft]
  );

  const resetDraft = React.useCallback(() => {
    setDraftOverride(null);
  }, []);

  return {
    draft,
    hasUnsavedChanges,
    isReady,
    patchDraft,
    replaceDraft,
    resetDraft,
  };
}

export function useAdminSettingsPage() {
  const accessToken = useAuthAccessToken();
  const searchParams = useSearchParams();
  const initialTabParsed = restaurantValidationSectionSchema.safeParse(
    searchParams.get("tab")
  );
  const [activeTab, setActiveTab] = React.useState<RestaurantValidationSection>(
    initialTabParsed.success ? initialTabParsed.data : "identity"
  );
  const [touchedFields, setTouchedFields] = React.useState<Set<string>>(
    () => new Set()
  );
  const [hasAttemptedSave, setHasAttemptedSave] = React.useState(false);

  const restaurantDraftState = useRestaurantDraftState(accessToken);
  const saveDraftMutation = useUpsertMyRestaurantMutation(accessToken);

  const fullValidation = React.useMemo(
    () => validateFullRestaurantDraft(restaurantDraftState.draft),
    [restaurantDraftState.draft]
  );

  const sectionIssueCounts = React.useMemo(
    () => ({
      content: hasAttemptedSave
        ? fullValidation.bySection.content.issueCount
        : 0,
      identity: hasAttemptedSave
        ? fullValidation.bySection.identity.issueCount
        : 0,
      operations: hasAttemptedSave
        ? fullValidation.bySection.operations.issueCount
        : 0,
    }),
    [fullValidation.bySection, hasAttemptedSave]
  );

  const visibleErrorsBySection = React.useMemo(
    () => ({
      content: filterVisibleSectionErrors(
        fullValidation.bySection.content.errors,
        touchedFields,
        hasAttemptedSave
      ),
      identity: filterVisibleSectionErrors(
        fullValidation.bySection.identity.errors,
        touchedFields,
        hasAttemptedSave
      ),
      operations: filterVisibleSectionErrors(
        fullValidation.bySection.operations.errors,
        touchedFields,
        hasAttemptedSave
      ),
    }),
    [fullValidation.bySection, hasAttemptedSave, touchedFields]
  );

  const markFieldTouched = React.useCallback((fieldKey: string) => {
    setTouchedFields((previous) => {
      if (previous.has(fieldKey)) {
        return previous;
      }

      return new Set([...previous, fieldKey]);
    });
  }, []);

  const enabledSiteSectionCount = countEnabledSiteSections(
    restaurantDraftState.draft
  );
  const siteContentItemCount = countSiteContentItems(
    restaurantDraftState.draft
  );

  const discardChanges = React.useCallback(() => {
    restaurantDraftState.resetDraft();
    setHasAttemptedSave(false);
    setTouchedFields(new Set());
    toast.info("Зміни скасовано");
  }, [restaurantDraftState]);

  const saveDraft = React.useCallback(() => {
    setHasAttemptedSave(true);

    const validationBeforeSave = validateFullRestaurantDraft(
      restaurantDraftState.draft
    );

    if (!validationBeforeSave.all.isValid) {
      const firstInvalidTab = ORDERED_SECTIONS.find(
        (section) => !validationBeforeSave.bySection[section].isValid
      );

      if (firstInvalidTab) {
        setActiveTab(firstInvalidTab);
      }

      toast.error(
        validationBeforeSave.all.firstMessage ??
          "Перевірте виділені поля перед збереженням."
      );
      return;
    }

    const normalizedPayload = normalizeRestaurantUpsertPayload(
      restaurantDraftState.draft
    );

    restaurantDraftState.replaceDraft(normalizedPayload);

    saveDraftMutation.mutate(normalizedPayload, {
      onError: (error) => {
        toast.error(
          getRestaurantSaveErrorMessage(
            error,
            "Не вдалося зберегти налаштування. Спробуйте ще раз."
          )
        );
      },
      onSuccess: () => {
        setHasAttemptedSave(false);
        setTouchedFields(new Set());
        restaurantDraftState.resetDraft();
        toast.success("Налаштування збережено");
      },
    });
  }, [restaurantDraftState, saveDraftMutation]);

  return {
    activeTab,
    discardChanges,
    draft: restaurantDraftState.draft,
    enabledSiteSectionCount,
    errorsBySection: visibleErrorsBySection,
    hasAttemptedSave,
    hasUnsavedChanges: restaurantDraftState.hasUnsavedChanges,
    isReady: restaurantDraftState.isReady,
    isSaving: saveDraftMutation.isPending,
    onFieldTouch: markFieldTouched,
    patchDraft: restaurantDraftState.patchDraft,
    saveDraft,
    sectionIssueCounts,
    setActiveTab,
    siteContentItemCount,
  };
}
