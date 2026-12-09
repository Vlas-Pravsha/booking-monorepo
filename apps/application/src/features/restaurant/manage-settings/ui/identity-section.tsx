"use client";

import type { RestaurantDraftSectionProps } from "../model/types";
import {
  BrandIdentityCard,
  ContactsIdentityCard,
  FeaturesSocialCard,
  MediaIdentityCard,
  RestaurantLivePreview,
} from "./identity";
import { SectionValidationAlert } from "./validation-feedback";

export function RestaurantIdentitySection({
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
        title="Перевірте обов'язкові поля:"
      />

      <div className="grid items-start gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <BrandIdentityCard
            draft={draft}
            errors={errors}
            onFieldTouch={onFieldTouch}
            onPatch={onPatch}
          />
          <ContactsIdentityCard
            draft={draft}
            errors={errors}
            onFieldTouch={onFieldTouch}
            onPatch={onPatch}
          />
          <MediaIdentityCard
            draft={draft}
            errors={errors}
            onFieldTouch={onFieldTouch}
            onPatch={onPatch}
          />
          <FeaturesSocialCard
            draft={draft}
            errors={errors}
            onFieldTouch={onFieldTouch}
            onPatch={onPatch}
          />
        </div>

        <RestaurantLivePreview draft={draft} />
      </div>
    </div>
  );
}
