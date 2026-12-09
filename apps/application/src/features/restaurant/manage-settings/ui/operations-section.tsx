"use client";

import type { RestaurantDraftSectionProps } from "../model/types";
import { ScheduleSettingsCard, TablesBuilderCard } from "./operations";
import { SectionValidationAlert } from "./validation-feedback";

export function RestaurantOperationsSection({
  draft,
  errors,
  onFieldTouch,
  onPatch,
  showValidationSummary = false,
}: RestaurantDraftSectionProps) {
  return (
    <div className="space-y-5">
      <SectionValidationAlert
        errors={errors}
        show={showValidationSummary}
        title="Перевірте графік роботи та список столів:"
      />

      <ScheduleSettingsCard
        draft={draft}
        errors={errors}
        onFieldTouch={onFieldTouch}
        onPatch={onPatch}
      />

      <TablesBuilderCard
        draft={draft}
        errors={errors}
        onFieldTouch={onFieldTouch}
        onPatch={onPatch}
      />
    </div>
  );
}
