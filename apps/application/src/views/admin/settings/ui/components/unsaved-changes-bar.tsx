import { RotateCcw, Save } from "lucide-react";

import { Button } from "@/shared/ui/button";

interface UnsavedChangesBarProps {
  isSaving: boolean;
  onDiscard: () => void;
  onSave: () => void;
  visible: boolean;
}

export function UnsavedChangesBar({
  isSaving,
  onDiscard,
  onSave,
  visible,
}: UnsavedChangesBarProps) {
  if (!visible) {
    return null;
  }

  return (
    <div className="sticky bottom-4 z-30 mt-6">
      <div className="border-border bg-card/95 flex flex-col gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="bg-warning h-2.5 w-2.5 shrink-0 rounded-full"
          />
          <p className="text-foreground text-sm font-medium">
            У вас є незбережені зміни
          </p>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isSaving}
            onClick={onDiscard}
            className="h-9 gap-1.5 rounded-xl px-3 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Скасувати
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={isSaving}
            onClick={onSave}
            className="h-9 gap-1.5 rounded-xl px-4 text-xs font-medium"
          >
            <Save className="h-3.5 w-3.5" />
            {isSaving ? "Зберігаємо..." : "Зберегти зміни"}
          </Button>
        </div>
      </div>
    </div>
  );
}
