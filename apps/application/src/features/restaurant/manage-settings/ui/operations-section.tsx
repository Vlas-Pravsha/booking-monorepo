"use client";

import { Plus, Trash2 } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

import type { RestaurantDraftSectionProps } from "../model/types";
import { useRestaurantTablesController } from "../model/use-restaurant-tables";
import { SettingsSectionCard } from "./settings-section-card";
import {
  FieldValidationError,
  invalidControlClassName,
  SectionValidationAlert,
} from "./validation-feedback";

export function RestaurantOperationsSection({
  draft,
  errors,
  onFieldTouch,
  onPatch,
  showValidationSummary = false,
}: RestaurantDraftSectionProps) {
  const { addTable, patchTable, removeTable } = useRestaurantTablesController(
    draft.tables,
    (tables) => onPatch({ tables })
  );

  const openingTimeError = errors?.openingTime;
  const closingTimeError = errors?.closingTime;
  const durationError = errors?.averageDuration;
  const tablesListError = errors?.tables;

  return (
    <SettingsSectionCard
      title="Графік і бронювання"
      description="Робочі години, середня тривалість візиту та базова конфігурація столів."
    >
      <SectionValidationAlert
        errors={errors}
        show={showValidationSummary}
        title="Перевірте параметри графіка та конфігурації столів:"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="restaurant-opening-time">
            Відкриття<span className="text-danger ml-1">*</span>
          </Label>
          <Input
            id="restaurant-opening-time"
            type="time"
            aria-invalid={Boolean(openingTimeError)}
            className={cn(openingTimeError && invalidControlClassName)}
            value={draft.openingTime}
            onBlur={() => onFieldTouch?.("openingTime")}
            onChange={(event) => onPatch({ openingTime: event.target.value })}
          />
          <FieldValidationError message={openingTimeError} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="restaurant-closing-time">
            Закриття<span className="text-danger ml-1">*</span>
          </Label>
          <Input
            id="restaurant-closing-time"
            type="time"
            aria-invalid={Boolean(closingTimeError)}
            className={cn(closingTimeError && invalidControlClassName)}
            value={draft.closingTime}
            onBlur={() => onFieldTouch?.("closingTime")}
            onChange={(event) => onPatch({ closingTime: event.target.value })}
          />
          <FieldValidationError message={closingTimeError} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="restaurant-average-duration">
            Середня тривалість, хв<span className="text-danger ml-1">*</span>
          </Label>
          <Input
            id="restaurant-average-duration"
            type="number"
            min={30}
            max={360}
            aria-invalid={Boolean(durationError)}
            className={cn(durationError && invalidControlClassName)}
            value={
              Number.isNaN(draft.averageDuration)
                ? ""
                : String(draft.averageDuration)
            }
            onBlur={() => onFieldTouch?.("averageDuration")}
            onChange={(event) =>
              onPatch({
                averageDuration:
                  event.target.value === "" ? 0 : Number(event.target.value),
              })
            }
          />
          {durationError ? (
            <FieldValidationError message={durationError} />
          ) : (
            <p className="text-muted-foreground text-xs">
              Від 30 до 360 хвилин.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-medium">
              Столи<span className="text-danger ml-1">*</span>
            </p>
            <p className="text-muted-foreground text-sm">
              Додайте столи із назвою та місткістю від 1 до 20 гостей.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onFieldTouch?.("tables");
              addTable();
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Додати стіл
          </Button>
        </div>

        <FieldValidationError message={tablesListError} />

        <div className="space-y-3">
          {draft.tables.map((table, index) => {
            const nameKey = `tables.${String(index)}.name`;
            const seatsKey = `tables.${String(index)}.seats`;
            const nameError = errors?.[nameKey];
            const seatsError = errors?.[seatsKey];

            return (
              <div
                key={`${table.id ?? "draft-table"}-${String(index)}`}
                className="border-border/60 grid gap-3 rounded-2xl border p-3 md:grid-cols-[1fr_180px_44px] md:items-start"
              >
                <div className="space-y-1.5">
                  <Input
                    aria-label={`Назва столу ${String(index + 1)}`}
                    aria-invalid={Boolean(nameError)}
                    className={cn(nameError && invalidControlClassName)}
                    value={table.name}
                    onBlur={() => onFieldTouch?.(nameKey)}
                    onChange={(event) =>
                      patchTable(index, { name: event.target.value })
                    }
                    placeholder="Назва столу *"
                  />
                  <FieldValidationError message={nameError} />
                </div>
                <div className="space-y-1.5">
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    aria-label={`Кількість місць столу ${String(index + 1)}`}
                    aria-invalid={Boolean(seatsError)}
                    className={cn(seatsError && invalidControlClassName)}
                    value={Number.isNaN(table.seats) ? "" : String(table.seats)}
                    onBlur={() => onFieldTouch?.(seatsKey)}
                    onChange={(event) =>
                      patchTable(index, {
                        seats:
                          event.target.value === ""
                            ? 0
                            : Number(event.target.value),
                      })
                    }
                    placeholder="К-сть місць *"
                  />
                  <FieldValidationError message={seatsError} />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={`Видалити стіл ${String(index + 1)}`}
                  onClick={() => {
                    onFieldTouch?.("tables");
                    removeTable(index);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </SettingsSectionCard>
  );
}
