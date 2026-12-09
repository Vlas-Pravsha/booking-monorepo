"use client";

import { ImageIcon } from "lucide-react";

import type { RestaurantDraftSectionProps } from "../../model/types";
import { ImageDropzone } from "../media";
import { IdentityEditorCard } from "./field-primitives";

export function MediaIdentityCard({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  return (
    <IdentityEditorCard
      icon={ImageIcon}
      title="Обкладинка та логотип"
      description="Завантажте фото прямо з комп'ютера — вони миттєво з'являться на сторінці вашого закладу."
    >
      <div className="grid gap-5 sm:grid-cols-[1.35fr_0.65fr]">
        <ImageDropzone
          id="restaurant-hero"
          label="Головне фото закладу"
          emptyTitle="Завантажити обкладинку"
          hint="Найкраще підходить горизонтальне фото інтер'єру або страв."
          variant="cover"
          value={draft.heroImage ?? ""}
          error={errors?.heroImage}
          onBlur={() => onFieldTouch?.("heroImage")}
          onChange={(heroImage) => onPatch({ heroImage })}
        />

        <ImageDropzone
          id="restaurant-logo"
          label="Логотип"
          emptyTitle="Завантажити логотип"
          hint="Необов'язково. PNG з прозорим фоном виглядає найкраще."
          variant="logo"
          value={draft.logo ?? ""}
          error={errors?.logo}
          onBlur={() => onFieldTouch?.("logo")}
          onChange={(logo) => onPatch({ logo })}
        />
      </div>
    </IdentityEditorCard>
  );
}
