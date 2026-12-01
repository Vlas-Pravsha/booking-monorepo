"use client";

import { Trash2, UtensilsCrossed } from "lucide-react";

import type {
  RestaurantFieldErrors,
  RestaurantMenuDraft,
} from "@/entities/restaurant";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";

import { useMenuHighlightsController } from "../../model/use-site-content";
import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";
import { MenuHighlightPreviewCards } from "./previews";
import { SiteContentEditorPanel } from "./primitives";

interface MenuHighlightsEditorProps {
  errors?: RestaurantFieldErrors;
  isEnabled: boolean;
  menuHighlights: RestaurantMenuDraft[];
  onEnabledChange: (isEnabled: boolean) => void;
  onFieldTouch?: (fieldKey: string) => void;
  onMenuHighlightsChange: (menuHighlights: RestaurantMenuDraft[]) => void;
}

export function MenuHighlightsEditor({
  errors,
  isEnabled,
  menuHighlights,
  onEnabledChange,
  onFieldTouch,
  onMenuHighlightsChange,
}: MenuHighlightsEditorProps) {
  const { addMenuHighlight, patchMenuHighlight, removeMenuHighlight } =
    useMenuHighlightsController(menuHighlights, onMenuHighlightsChange);
  const listError = errors?.menuHighlights;

  return (
    <SiteContentEditorPanel
      title="Хіти меню"
      icon={UtensilsCrossed}
      isEnabled={isEnabled}
      itemCount={menuHighlights.length}
      countLabel="позицій"
      description="Замість перевантаженого каталогу тут краще залишити кілька сильних хітів: назва, короткий опис і ціна."
      emptyStateDescription="Секція меню прихована. Увімкніть її, коли будете готові показати найсильніші позиції."
      onEnabledChange={onEnabledChange}
    >
      <MenuHighlightPreviewCards menuHighlights={menuHighlights} />
      <FieldValidationError message={listError} />

      <div className="space-y-3">
        {menuHighlights.map((menuHighlight, index) => {
          const nameKey = `menuHighlights.${String(index)}.name`;
          const priceKey = `menuHighlights.${String(index)}.price`;
          const descriptionKey = `menuHighlights.${String(index)}.description`;
          const nameError = errors?.[nameKey];
          const priceError = errors?.[priceKey];
          const descriptionError = errors?.[descriptionKey];

          return (
            <div
              key={`${menuHighlight.name}-${String(index)}`}
              className="border-border/60 bg-background/80 rounded-[1.5rem] border p-4"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">
                    Позиція меню {index + 1}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Гість спершу бачить назву, суть страви і ціну.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={`Видалити позицію меню ${String(index + 1)}`}
                  onClick={() => removeMenuHighlight(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_11rem]">
                <div className="space-y-1.5">
                  <Input
                    aria-invalid={Boolean(nameError)}
                    className={cn(nameError && invalidControlClassName)}
                    value={menuHighlight.name}
                    onBlur={() => onFieldTouch?.(nameKey)}
                    onChange={(event) =>
                      patchMenuHighlight(index, { name: event.target.value })
                    }
                    placeholder="Назва страви *"
                  />
                  <FieldValidationError message={nameError} />
                </div>
                <div className="space-y-1.5">
                  <Input
                    type="number"
                    min={0}
                    max={100_000}
                    aria-invalid={Boolean(priceError)}
                    className={cn(priceError && invalidControlClassName)}
                    value={String(menuHighlight.price)}
                    onBlur={() => onFieldTouch?.(priceKey)}
                    onChange={(event) =>
                      patchMenuHighlight(index, {
                        price:
                          event.target.value === ""
                            ? 0
                            : Number(event.target.value),
                      })
                    }
                    placeholder="Ціна, ₴ *"
                  />
                  <FieldValidationError message={priceError} />
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                <Textarea
                  aria-invalid={Boolean(descriptionError)}
                  value={menuHighlight.description}
                  onBlur={() => onFieldTouch?.(descriptionKey)}
                  onChange={(event) =>
                    patchMenuHighlight(index, {
                      description: event.target.value,
                    })
                  }
                  placeholder="Коротко поясніть, чим ця страва запам'ятовується *"
                  className={cn(
                    "min-h-24",
                    descriptionError && invalidControlClassName
                  )}
                />
                <FieldValidationError message={descriptionError} />
              </div>
            </div>
          );
        })}

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={addMenuHighlight}
        >
          <UtensilsCrossed className="mr-2 h-4 w-4" />
          Додати позицію меню
        </Button>
      </div>
    </SiteContentEditorPanel>
  );
}
