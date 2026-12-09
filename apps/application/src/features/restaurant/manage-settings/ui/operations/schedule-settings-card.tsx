"use client";

import { Clock } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

import type { RestaurantDraftSectionProps } from "../../model/types";
import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";

const DURATION_PRESETS = [
  { label: "1 год", minutes: 60 },
  { label: "1,5 год", minutes: 90 },
  { label: "2 год", minutes: 120 },
  { label: "2,5 год", minutes: 150 },
  { label: "3 год", minutes: 180 },
] as const;

function getWorkdayDurationLabel(openingTime: string, closingTime: string) {
  const [openH, openM] = openingTime.split(":").map(Number);
  const [closeH, closeM] = closingTime.split(":").map(Number);

  if (
    openH === undefined ||
    openM === undefined ||
    closeH === undefined ||
    closeM === undefined ||
    !Number.isFinite(openH) ||
    !Number.isFinite(openM) ||
    !Number.isFinite(closeH) ||
    !Number.isFinite(closeM)
  ) {
    return null;
  }

  const diffMinutes = closeH * 60 + closeM - (openH * 60 + openM);

  if (diffMinutes <= 0) {
    return null;
  }

  const hours = Math.floor(diffMinutes / 60);
  const minutes = diffMinutes % 60;

  if (minutes === 0) {
    return `${hours} год роботи`;
  }

  return `${hours} год ${minutes} хв роботи`;
}

export function ScheduleSettingsCard({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  const openingTimeError = errors?.openingTime;
  const closingTimeError = errors?.closingTime;
  const durationError = errors?.averageDuration;
  const workdayLabel = getWorkdayDurationLabel(
    draft.openingTime,
    draft.closingTime
  );

  return (
    <Card className="border-border/70 bg-card rounded-2xl shadow-xs">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
              <Clock className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <CardTitle className="text-base font-semibold">
                Години прийому бронювань
              </CardTitle>
              <CardDescription className="text-xs">
                Визначають, на який час гості зможуть обрати столик на сайті.
              </CardDescription>
            </div>
          </div>

          {workdayLabel ? (
            <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-medium tabular-nums">
              {workdayLabel}
            </span>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label
              htmlFor="restaurant-opening-time"
              className="text-sm font-medium"
            >
              Відкриття<span className="text-danger ml-1">*</span>
            </Label>
            <Input
              id="restaurant-opening-time"
              type="time"
              aria-invalid={Boolean(openingTimeError)}
              className={cn(
                "h-10 rounded-xl",
                openingTimeError && invalidControlClassName
              )}
              value={draft.openingTime}
              onBlur={() => onFieldTouch?.("openingTime")}
              onChange={(event) => onPatch({ openingTime: event.target.value })}
            />
            <FieldValidationError message={openingTimeError} />
          </div>

          <div className="grid gap-1.5">
            <Label
              htmlFor="restaurant-closing-time"
              className="text-sm font-medium"
            >
              Закриття<span className="text-danger ml-1">*</span>
            </Label>
            <Input
              id="restaurant-closing-time"
              type="time"
              aria-invalid={Boolean(closingTimeError)}
              className={cn(
                "h-10 rounded-xl",
                closingTimeError && invalidControlClassName
              )}
              value={draft.closingTime}
              onBlur={() => onFieldTouch?.("closingTime")}
              onChange={(event) => onPatch({ closingTime: event.target.value })}
            />
            <FieldValidationError message={closingTimeError} />
          </div>
        </div>

        <div className="border-border/60 space-y-3 border-t pt-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <Label
              htmlFor="restaurant-average-duration"
              className="text-sm font-medium"
            >
              Середня тривалість візиту
              <span className="text-danger ml-1">*</span>
            </Label>
            <span className="text-muted-foreground text-xs">
              На скільки часу резервується столик для одного бронювання
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {DURATION_PRESETS.map((preset) => {
              const isSelected = draft.averageDuration === preset.minutes;

              return (
                <button
                  key={preset.minutes}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    onFieldTouch?.("averageDuration");
                    onPatch({ averageDuration: preset.minutes });
                  }}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-xs font-medium transition-all",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                      : "border-border/70 bg-background text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}

            <div className="flex items-center gap-1.5">
              <Input
                id="restaurant-average-duration"
                type="number"
                min={30}
                max={360}
                aria-invalid={Boolean(durationError)}
                className={cn(
                  "h-9 w-24 rounded-xl text-center tabular-nums",
                  durationError && invalidControlClassName
                )}
                value={
                  Number.isNaN(draft.averageDuration)
                    ? ""
                    : String(draft.averageDuration)
                }
                onBlur={() => onFieldTouch?.("averageDuration")}
                onChange={(event) =>
                  onPatch({
                    averageDuration:
                      event.target.value === ""
                        ? 0
                        : Number(event.target.value),
                  })
                }
              />
              <span className="text-muted-foreground text-xs">хв</span>
            </div>
          </div>

          <FieldValidationError message={durationError} />
        </div>
      </CardContent>
    </Card>
  );
}
