"use client";

import { Check, Copy, Store } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { buildTenantSiteUrl } from "@/shared/lib/tenant";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

import type { RestaurantDraftSectionProps } from "../../model/types";
import { invalidControlClassName } from "../validation-feedback";
import {
  FieldMessageOrHint,
  IdentityEditorCard,
  IdentityInputField,
  IdentityTextareaField,
} from "./field-primitives";

const PRICE_RANGE_OPTIONS = [
  { description: "Доступно", value: "₴" },
  { description: "Середній чек", value: "₴₴" },
  { description: "Вище середнього", value: "₴₴₴" },
  { description: "Преміум", value: "₴₴₴₴" },
] as const;

export function BrandIdentityCard({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyDomain = async () => {
    if (!draft.domain) {
      return;
    }

    try {
      await navigator.clipboard.writeText(buildTenantSiteUrl(draft.domain));
      setCopied(true);
      toast.success("Посилання на сайт скопійовано");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Не вдалося скопіювати посилання");
    }
  };

  const domainError = errors?.domain;
  const priceError = errors?.priceRange;

  return (
    <IdentityEditorCard
      icon={Store}
      title="Візитівка закладу"
      description="Назва, унікальна адреса сайту, кухня та опис, які зустрічають гостей."
    >
      <div className="grid gap-4 sm:grid-cols-2">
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

        <div className="grid gap-1.5">
          <Label htmlFor="restaurant-domain" className="text-sm font-medium">
            Адреса сайту<span className="text-danger ml-1">*</span>
          </Label>
          <div className="flex items-stretch gap-1.5">
            <div
              className={cn(
                "border-input bg-background focus-within:ring-ring/40 flex h-11 flex-1 items-center overflow-hidden rounded-xl border transition-colors focus-within:ring-2",
                domainError && invalidControlClassName
              )}
            >
              <Input
                id="restaurant-domain"
                required
                aria-invalid={Boolean(domainError)}
                aria-describedby={
                  domainError ? "restaurant-domain-error" : undefined
                }
                className="h-full border-0 bg-transparent px-3.5 text-sm shadow-none focus-visible:ring-0"
                value={draft.domain}
                onBlur={() => onFieldTouch?.("domain")}
                onChange={(event) => onPatch({ domain: event.target.value })}
                placeholder="district-kitchen"
              />
              <span className="bg-muted/60 text-muted-foreground border-border/60 hidden h-full shrink-0 items-center border-l px-3 text-xs sm:inline-flex">
                .table-reserve.com
              </span>
            </div>

            {draft.domain ? (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleCopyDomain}
                aria-label="Скопіювати посилання на сайт"
                title="Скопіювати посилання"
                className="h-11 w-11 shrink-0 rounded-xl"
              >
                {copied ? (
                  <Check className="text-success h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            ) : null}
          </div>
          <FieldMessageOrHint
            error={domainError}
            errorId="restaurant-domain-error"
            hint="Малі латинські літери (a–z), цифри та дефіс."
          />
        </div>
      </div>

      <IdentityInputField
        id="restaurant-cuisine"
        label="Кухня"
        required
        error={errors?.cuisine}
        value={draft.cuisine}
        onBlur={() => onFieldTouch?.("cuisine")}
        onChange={(cuisine) => onPatch({ cuisine })}
        placeholder="Середземноморська, бістро, стейкхаус"
      />

      <div className="grid gap-1.5">
        <p className="text-foreground text-sm font-medium">
          Середній чек<span className="text-danger ml-1">*</span>
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PRICE_RANGE_OPTIONS.map((option) => {
            const isSelected = draft.priceRange === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onFieldTouch?.("priceRange");
                  onPatch({ priceRange: option.value });
                }}
                className={cn(
                  "flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-all",
                  isSelected
                    ? "border-primary bg-primary/8 text-foreground ring-primary/20 ring-1"
                    : "border-border/70 bg-background hover:bg-muted/50 text-muted-foreground"
                )}
              >
                <span className="text-foreground text-sm font-semibold tracking-wider">
                  {option.value}
                </span>
                <span className="text-muted-foreground mt-0.5 text-[0.7rem]">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
        <FieldMessageOrHint
          error={priceError}
          errorId="restaurant-price-error"
        />
      </div>

      <IdentityInputField
        id="restaurant-short-description"
        label="Короткий слоган"
        required
        error={errors?.shortDescription}
        hint="Одна коротка фраза під назвою на головному екрані."
        value={draft.shortDescription}
        onBlur={() => onFieldTouch?.("shortDescription")}
        onChange={(shortDescription) => onPatch({ shortDescription })}
        placeholder="Смачні сніданки, затишні вечері та авторські напої в центрі міста"
      />

      <IdentityTextareaField
        id="restaurant-description"
        label="Історія та опис закладу"
        required
        rows={4}
        error={errors?.description}
        value={draft.description}
        onBlur={() => onFieldTouch?.("description")}
        onChange={(description) => onPatch({ description })}
        placeholder="Розкажіть гостям про кухню, атмосферу та особливості вашого закладу."
      />
    </IdentityEditorCard>
  );
}
