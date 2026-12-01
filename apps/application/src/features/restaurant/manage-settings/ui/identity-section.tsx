"use client";

import { cn } from "@/shared/lib/utils";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";

import type { RestaurantDraftSectionProps } from "../model/types";
import { SettingsSectionCard } from "./settings-section-card";
import {
  FieldValidationError,
  invalidControlClassName,
  SectionValidationAlert,
} from "./validation-feedback";

type Draft = RestaurantDraftSectionProps["draft"];
type SocialLinkKey = keyof Draft["socialLinks"];

function FieldMessageOrHint({
  error,
  errorId,
  hint,
}: {
  error?: string;
  errorId: string;
  hint?: string;
}) {
  if (error) {
    return <FieldValidationError id={errorId} message={error} />;
  }

  if (hint) {
    return <p className="text-muted-foreground text-xs">{hint}</p>;
  }

  return null;
}

interface IdentityInputFieldProps {
  error?: string;
  hint?: string;
  id: string;
  label: string;
  onBlur?: () => void;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: "email" | "text";
  value: string;
}

function IdentityInputField({
  error,
  hint,
  id,
  label,
  onBlur,
  onChange,
  placeholder,
  required = false,
  type = "text",
  value,
}: IdentityInputFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-danger ml-1">*</span> : null}
      </Label>
      <Input
        id={id}
        type={type}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(error && invalidControlClassName)}
        value={value}
        onBlur={onBlur}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <FieldMessageOrHint error={error} errorId={errorId} hint={hint} />
    </div>
  );
}

interface IdentityTextareaFieldProps {
  error?: string;
  hint?: string;
  id: string;
  label: string;
  onBlur?: () => void;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  value: string;
}

function IdentityTextareaField({
  error,
  hint,
  id,
  label,
  onBlur,
  onChange,
  placeholder,
  required = false,
  value,
}: IdentityTextareaFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-danger ml-1">*</span> : null}
      </Label>
      <Textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(error && invalidControlClassName)}
        value={value}
        onBlur={onBlur}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <FieldMessageOrHint error={error} errorId={errorId} hint={hint} />
    </div>
  );
}

function parseFeatureList(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function IdentityBrandFields({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <IdentityInputField
          id="restaurant-name"
          label="Назва закладу"
          required
          error={errors?.name}
          value={draft.name}
          onBlur={() => onFieldTouch?.("name")}
          onChange={(name) => onPatch({ name })}
          placeholder='Наприклад, "District Kitchen"'
        />
        <IdentityInputField
          id="restaurant-domain"
          label="Субдомен"
          required
          error={errors?.domain}
          hint="Використовуйте малі латинські літери (a-z), цифри та дефіс."
          value={draft.domain}
          onBlur={() => onFieldTouch?.("domain")}
          onChange={(domain) => onPatch({ domain })}
          placeholder="district-kitchen"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <IdentityInputField
          id="restaurant-cuisine"
          label="Тип кухні"
          required
          error={errors?.cuisine}
          value={draft.cuisine}
          onBlur={() => onFieldTouch?.("cuisine")}
          onChange={(cuisine) => onPatch({ cuisine })}
          placeholder="Середземноморська, бістро, стейкхаус"
        />
        <IdentityInputField
          id="restaurant-price"
          label="Цінова категорія"
          required
          error={errors?.priceRange}
          value={draft.priceRange}
          onBlur={() => onFieldTouch?.("priceRange")}
          onChange={(priceRange) => onPatch({ priceRange })}
          placeholder="₴₴"
        />
      </div>

      <IdentityInputField
        id="restaurant-short-description"
        label="Короткий опис для hero"
        required
        error={errors?.shortDescription}
        value={draft.shortDescription}
        onBlur={() => onFieldTouch?.("shortDescription")}
        onChange={(shortDescription) => onPatch({ shortDescription })}
        placeholder="Один сильний рядок, який пояснює атмосферу закладу"
      />

      <IdentityTextareaField
        id="restaurant-description"
        label="Повний опис"
        required
        error={errors?.description}
        value={draft.description}
        onBlur={() => onFieldTouch?.("description")}
        onChange={(description) => onPatch({ description })}
        placeholder="Розкажіть, чим заклад відрізняється, яку емоцію ви продаєте, заради чого гості повертаються."
      />
    </>
  );
}

function IdentityContactAndMediaFields({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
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
          label="Телефон"
          required
          error={errors?.phone}
          value={draft.phone}
          onBlur={() => onFieldTouch?.("phone")}
          onChange={(phone) => onPatch({ phone })}
          placeholder="+380 67 123 45 67"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <IdentityInputField
          id="restaurant-email"
          type="email"
          label="Email"
          error={errors?.email}
          value={draft.email ?? ""}
          onBlur={() => onFieldTouch?.("email")}
          onChange={(email) => onPatch({ email })}
          placeholder="hello@restaurant.ua"
        />
        <IdentityInputField
          id="restaurant-hero"
          label="URL hero-зображення"
          error={errors?.heroImage}
          value={draft.heroImage ?? ""}
          onBlur={() => onFieldTouch?.("heroImage")}
          onChange={(heroImage) => onPatch({ heroImage })}
          placeholder="https://..."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <IdentityInputField
          id="restaurant-logo"
          label="URL логотипа"
          error={errors?.logo}
          value={draft.logo ?? ""}
          onBlur={() => onFieldTouch?.("logo")}
          onChange={(logo) => onPatch({ logo })}
          placeholder="https://..."
        />
        <IdentityInputField
          id="restaurant-work-hours"
          label="Текст графіка"
          required
          error={errors?.workHours}
          value={draft.workHours}
          onBlur={() => onFieldTouch?.("workHours")}
          onChange={(workHours) => onPatch({ workHours })}
          placeholder="Щодня: 10:00 - 22:00"
        />
      </div>
    </>
  );
}

function IdentitySocialAndFeaturesFields({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  const updateSocialLink = (key: SocialLinkKey, value: string) => {
    onPatch({
      socialLinks: {
        ...draft.socialLinks,
        [key]: value,
      },
    });
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        <IdentityInputField
          id="restaurant-instagram"
          label="Instagram"
          error={errors?.["socialLinks.instagram"]}
          value={draft.socialLinks.instagram ?? ""}
          onBlur={() => onFieldTouch?.("socialLinks.instagram")}
          onChange={(value) => updateSocialLink("instagram", value)}
          placeholder="https://instagram.com/..."
        />
        <IdentityInputField
          id="restaurant-facebook"
          label="Facebook"
          error={errors?.["socialLinks.facebook"]}
          value={draft.socialLinks.facebook ?? ""}
          onBlur={() => onFieldTouch?.("socialLinks.facebook")}
          onChange={(value) => updateSocialLink("facebook", value)}
          placeholder="https://facebook.com/..."
        />
        <IdentityInputField
          id="restaurant-telegram"
          label="Telegram"
          error={errors?.["socialLinks.telegram"]}
          value={draft.socialLinks.telegram ?? ""}
          onBlur={() => onFieldTouch?.("socialLinks.telegram")}
          onChange={(value) => updateSocialLink("telegram", value)}
          placeholder="https://t.me/..."
        />
      </div>

      <IdentityTextareaField
        id="restaurant-features"
        label="Переваги закладу"
        error={errors?.features}
        hint="По одній перевазі на рядок (до 12 пунктів)."
        value={draft.features.join("\n")}
        onBlur={() => onFieldTouch?.("features")}
        onChange={(value) => onPatch({ features: parseFeatureList(value) })}
        placeholder={"Одна перевага на рядок\nТераса\nПарковка\nЖива музика"}
      />
    </>
  );
}

export function RestaurantIdentitySection({
  draft,
  errors,
  onFieldTouch,
  onPatch,
  showValidationSummary = false,
}: RestaurantDraftSectionProps) {
  return (
    <SettingsSectionCard
      title="Бренд і контакти"
      description="Це базовий каркас сторінки на домені та інформація для гостей."
    >
      <SectionValidationAlert
        errors={errors}
        show={showValidationSummary}
        title="Заповніть обов'язкові дані бренду та контактів:"
      />

      <IdentityBrandFields
        draft={draft}
        errors={errors}
        onFieldTouch={onFieldTouch}
        onPatch={onPatch}
      />

      <IdentityContactAndMediaFields
        draft={draft}
        errors={errors}
        onFieldTouch={onFieldTouch}
        onPatch={onPatch}
      />

      <IdentitySocialAndFeaturesFields
        draft={draft}
        errors={errors}
        onFieldTouch={onFieldTouch}
        onPatch={onPatch}
      />
    </SettingsSectionCard>
  );
}
