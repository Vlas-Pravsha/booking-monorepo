"use client";

import { MapPin } from "lucide-react";

import type { RestaurantDraftSectionProps } from "../../model/types";
import { IdentityEditorCard, IdentityInputField } from "./field-primitives";

const WORK_HOURS_PRESETS = [
  "Щодня: 10:00 – 22:00",
  "Щодня: 09:00 – 23:00",
  "Пн–Пт: 09:00 – 22:00, Сб–Нд: 10:00 – 23:00",
] as const;

export function ContactsIdentityCard({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  return (
    <IdentityEditorCard
      icon={MapPin}
      title="Контакти та графік"
      description="Де вас знайти, як зв'язатися та які години роботи показувати гостям."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <IdentityInputField
          id="restaurant-address"
          label="Адреса"
          required
          error={errors?.address}
          value={draft.address}
          onBlur={() => onFieldTouch?.("address")}
          onChange={(address) => onPatch({ address })}
          placeholder="вул. Хрещатик, 1, Київ"
        />
        <IdentityInputField
          id="restaurant-phone"
          type="tel"
          label="Телефон для гостей"
          required
          error={errors?.phone}
          value={draft.phone}
          onBlur={() => onFieldTouch?.("phone")}
          onChange={(phone) => onPatch({ phone })}
          placeholder="+380 67 123 45 67"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <IdentityInputField
          id="restaurant-email"
          type="email"
          label="Електронна пошта"
          error={errors?.email}
          value={draft.email ?? ""}
          onBlur={() => onFieldTouch?.("email")}
          onChange={(email) => onPatch({ email })}
          placeholder="hello@restaurant.ua"
        />
        <IdentityInputField
          id="restaurant-work-hours"
          label="Години роботи на сайті"
          required
          error={errors?.workHours}
          value={draft.workHours}
          onBlur={() => onFieldTouch?.("workHours")}
          onChange={(workHours) => onPatch({ workHours })}
          placeholder="Щодня: 10:00 – 22:00"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-muted-foreground mr-1 text-xs">
          Швидкий шаблон:
        </span>
        {WORK_HOURS_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              onFieldTouch?.("workHours");
              onPatch({ workHours: preset });
            }}
            className="bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg px-2.5 py-1 text-xs transition-colors"
          >
            {preset}
          </button>
        ))}
      </div>
    </IdentityEditorCard>
  );
}
