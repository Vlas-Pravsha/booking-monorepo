"use client";

import { Plus, Sparkles, X } from "lucide-react";
import * as React from "react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import type { RestaurantDraftSectionProps } from "../../model/types";
import { FieldValidationError } from "../validation-feedback";
import { IdentityEditorCard, IdentityInputField } from "./field-primitives";

type SocialLinkKey = keyof RestaurantDraftSectionProps["draft"]["socialLinks"];

const MAX_FEATURES = 12;

const SUGGESTED_FEATURES = [
  "Літня тераса",
  "Власна парковка",
  "Wi-Fi",
  "Жива музика",
  "Пет-френдлі",
  "Дитяче меню",
  "Винна карта",
  "Сніданки",
  "Веганські страви",
  "Авторські коктейлі",
] as const;

export function FeaturesSocialCard({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  const [customFeature, setCustomFeature] = React.useState("");

  const toggleFeature = (feature: string) => {
    onFieldTouch?.("features");

    if (draft.features.includes(feature)) {
      onPatch({
        features: draft.features.filter((item) => item !== feature),
      });
      return;
    }

    if (draft.features.length >= MAX_FEATURES) {
      return;
    }

    onPatch({
      features: [...draft.features, feature],
    });
  };

  const handleAddCustomFeature = () => {
    const trimmed = customFeature.trim();

    if (
      !trimmed ||
      draft.features.includes(trimmed) ||
      draft.features.length >= MAX_FEATURES
    ) {
      setCustomFeature("");
      return;
    }

    onFieldTouch?.("features");
    onPatch({
      features: [...draft.features, trimmed],
    });
    setCustomFeature("");
  };

  const updateSocialLink = (key: SocialLinkKey, value: string) => {
    onPatch({
      socialLinks: {
        ...draft.socialLinks,
        [key]: value,
      },
    });
  };

  const customOnlyFeatures = draft.features.filter(
    (feature) => !(SUGGESTED_FEATURES as readonly string[]).includes(feature)
  );

  return (
    <IdentityEditorCard
      icon={Sparkles}
      title="Особливості та соцмережі"
      description="Позначте переваги закладу в один клік та додайте посилання на ваші сторінки."
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-foreground text-sm font-medium">
            Переваги закладу
          </p>
          <span className="text-muted-foreground text-xs tabular-nums">
            {draft.features.length} / {MAX_FEATURES}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {SUGGESTED_FEATURES.map((feature) => {
            const isSelected = draft.features.includes(feature);
            const isLimitReached =
              !isSelected && draft.features.length >= MAX_FEATURES;

            return (
              <button
                key={feature}
                type="button"
                disabled={isLimitReached}
                aria-pressed={isSelected}
                onClick={() => toggleFeature(feature)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all disabled:opacity-40",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                    : "border-border/70 bg-background text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <span>{feature}</span>
              </button>
            );
          })}

          {customOnlyFeatures.map((feature) => (
            <button
              key={feature}
              type="button"
              onClick={() => toggleFeature(feature)}
              className="border-primary bg-primary text-primary-foreground inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium shadow-2xs transition-opacity hover:opacity-90"
            >
              <span>{feature}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={customFeature}
            onChange={(event) => setCustomFeature(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleAddCustomFeature();
              }
            }}
            disabled={draft.features.length >= MAX_FEATURES}
            placeholder="Додати свою особливість (напр., Камінний зал)..."
            className="h-9 rounded-xl text-sm"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={
              !customFeature.trim() || draft.features.length >= MAX_FEATURES
            }
            onClick={handleAddCustomFeature}
            className="h-9 shrink-0 gap-1.5 rounded-xl px-3"
          >
            <Plus className="h-3.5 w-3.5" />
            Додати
          </Button>
        </div>

        <FieldValidationError message={errors?.features} />
      </div>

      <div className="border-border/60 space-y-3 border-t pt-4">
        <p className="text-foreground text-sm font-medium">Соціальні мережі</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <IdentityInputField
            id="restaurant-instagram"
            type="url"
            label="Instagram"
            error={errors?.["socialLinks.instagram"]}
            value={draft.socialLinks.instagram ?? ""}
            onBlur={() => onFieldTouch?.("socialLinks.instagram")}
            onChange={(value) => updateSocialLink("instagram", value)}
            placeholder="https://instagram.com/..."
          />
          <IdentityInputField
            id="restaurant-facebook"
            type="url"
            label="Facebook"
            error={errors?.["socialLinks.facebook"]}
            value={draft.socialLinks.facebook ?? ""}
            onBlur={() => onFieldTouch?.("socialLinks.facebook")}
            onChange={(value) => updateSocialLink("facebook", value)}
            placeholder="https://facebook.com/..."
          />
          <IdentityInputField
            id="restaurant-telegram"
            type="url"
            label="Telegram"
            error={errors?.["socialLinks.telegram"]}
            value={draft.socialLinks.telegram ?? ""}
            onBlur={() => onFieldTouch?.("socialLinks.telegram")}
            onChange={(value) => updateSocialLink("telegram", value)}
            placeholder="https://t.me/..."
          />
        </div>
      </div>
    </IdentityEditorCard>
  );
}
