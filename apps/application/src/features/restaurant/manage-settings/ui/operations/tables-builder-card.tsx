"use client";

import { Armchair, Minus, Plus, Trash2, Users } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type { RestaurantDraftSectionProps } from "../../model/types";
import { useRestaurantTablesController } from "../../model/use-restaurant-tables";
import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";

const QUICK_TABLE_SIZES = [2, 4, 6] as const;
const MIN_SEATS = 1;
const MAX_SEATS = 20;

export function TablesBuilderCard({
  draft,
  errors,
  onFieldTouch,
  onPatch,
}: RestaurantDraftSectionProps) {
  const { addTable, patchTable, removeTable } = useRestaurantTablesController(
    draft.tables,
    (tables) => onPatch({ tables })
  );

  const tablesListError = errors?.tables;
  const totalSeats = draft.tables.reduce(
    (sum, table) => sum + (Number.isFinite(table.seats) ? table.seats : 0),
    0
  );

  const handleAddPresetTable = (seats?: number) => {
    onFieldTouch?.("tables");
    addTable(seats);
  };

  return (
    <Card className="border-border/70 bg-card rounded-2xl shadow-xs">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
              <Armchair className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <CardTitle className="text-base font-semibold">
                Столи в залі<span className="text-danger ml-1">*</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Зараз у залі{" "}
                <span className="text-foreground font-medium tabular-nums">
                  {draft.tables.length}
                </span>{" "}
                столів на{" "}
                <span className="text-foreground font-medium tabular-nums">
                  {totalSeats}
                </span>{" "}
                місць загалом.
              </CardDescription>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_TABLE_SIZES.map((seats) => (
              <Button
                key={seats}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAddPresetTable(seats)}
                className="h-8 gap-1 rounded-xl px-2.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>На {seats}</span>
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <FieldValidationError message={tablesListError} />

        {draft.tables.length === 0 ? (
          <div className="border-border/70 bg-muted/20 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-10 text-center">
            <Armchair className="text-muted-foreground mb-2 h-6 w-6 opacity-60" />
            <p className="text-foreground text-sm font-medium">
              Ще немає жодного столу
            </p>
            <p className="text-muted-foreground mt-1 text-xs">
              Додайте хоча б один столик, щоб гості могли оформлювати
              бронювання.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4 gap-1.5 rounded-xl"
              onClick={() => handleAddPresetTable(4)}
            >
              <Plus className="h-4 w-4" />
              Додати перший стіл
            </Button>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {draft.tables.map((table, index) => {
              const nameKey = `tables.${String(index)}.name`;
              const seatsKey = `tables.${String(index)}.seats`;
              const nameError = errors?.[nameKey];
              const seatsError = errors?.[seatsKey];
              const safeSeats = Number.isFinite(table.seats) ? table.seats : 0;

              return (
                <div
                  key={`${table.id ?? "draft-table"}-${String(index)}`}
                  className="border-border/70 bg-muted/20 space-y-2.5 rounded-2xl border p-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="bg-background text-muted-foreground border-border/60 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums">
                      #{index + 1}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <Input
                        aria-label={`Назва столу ${String(index + 1)}`}
                        aria-invalid={Boolean(nameError)}
                        className={cn(
                          "bg-background h-10 rounded-xl",
                          nameError && invalidControlClassName
                        )}
                        value={table.name}
                        onBlur={() => onFieldTouch?.(nameKey)}
                        onChange={(event) =>
                          patchTable(index, { name: event.target.value })
                        }
                        placeholder="Наприклад, Стіл біля вікна"
                      />
                      <FieldValidationError message={nameError} />
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:bg-danger/10 hover:text-danger h-10 w-10 shrink-0 rounded-xl"
                      aria-label={`Видалити стіл ${String(index + 1)}`}
                      onClick={() => {
                        onFieldTouch?.("tables");
                        removeTable(index);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="border-border/50 flex items-center justify-between gap-2 border-t pt-2.5">
                    <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                      <Users className="h-3.5 w-3.5" />
                      <span>Місткість</span>
                    </span>

                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={safeSeats <= MIN_SEATS}
                        aria-label={`Зменшити кількість місць для столу ${String(index + 1)}`}
                        onClick={() => {
                          onFieldTouch?.(seatsKey);
                          patchTable(index, {
                            seats: Math.max(MIN_SEATS, safeSeats - 1),
                          });
                        }}
                        className="bg-background h-8 w-8 rounded-lg"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>

                      <span className="text-foreground min-w-16 text-center text-sm font-semibold tabular-nums">
                        {safeSeats} місць
                      </span>

                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={safeSeats >= MAX_SEATS}
                        aria-label={`Збільшити кількість місць для столу ${String(index + 1)}`}
                        onClick={() => {
                          onFieldTouch?.(seatsKey);
                          patchTable(index, {
                            seats: Math.min(MAX_SEATS, safeSeats + 1),
                          });
                        }}
                        className="bg-background h-8 w-8 rounded-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <FieldValidationError message={seatsError} />
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
