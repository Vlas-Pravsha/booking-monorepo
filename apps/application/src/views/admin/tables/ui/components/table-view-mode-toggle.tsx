import { LayoutGrid, List } from "lucide-react";

import { cn } from "@/shared/lib/utils";

import type { ViewMode } from "../../model/types";

interface TableViewModeToggleProps {
  onSetGrid: () => void;
  onSetList: () => void;
  viewMode: ViewMode;
}

export function TableViewModeToggle({
  onSetGrid,
  onSetList,
  viewMode,
}: TableViewModeToggleProps) {
  return (
    <fieldset
      aria-label="Вигляд списку столів"
      className="bg-muted/60 inline-flex shrink-0 items-center rounded-xl border-0 p-1"
    >
      <button
        type="button"
        aria-pressed={viewMode === "grid"}
        onClick={onSetGrid}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
          viewMode === "grid"
            ? "bg-card text-foreground shadow-2xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span>Картки</span>
      </button>

      <button
        type="button"
        aria-pressed={viewMode === "list"}
        onClick={onSetList}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
          viewMode === "list"
            ? "bg-card text-foreground shadow-2xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <List className="h-3.5 w-3.5" />
        <span>Список</span>
      </button>
    </fieldset>
  );
}
