import { Users } from "lucide-react";

import type { Table } from "@/entities/table";
import {
  getTableShapeLabel,
  getTableStatusBadgeClass,
  getTableStatusLabel,
} from "@/entities/table";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";

import { getTableCardClass } from "../../lib/get-table-card-class";
import { TableActionsMenu } from "./table-actions-menu";

interface TableGridItemProps {
  table: Table;
}

export function TableGridItem({ table }: TableGridItemProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 rounded-2xl border p-5 transition-colors",
        getTableCardClass(table.status)
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-foreground truncate text-xl font-semibold">
            {table.name}
          </p>
          <p className="text-muted-foreground mt-1 text-sm">
            {getTableShapeLabel(table.shape)}
          </p>
        </div>

        <Badge
          variant="secondary"
          className={cn(
            "shrink-0 rounded-full px-3 py-1 text-xs font-medium",
            getTableStatusBadgeClass(table.status)
          )}
        >
          {getTableStatusLabel(table.status)}
        </Badge>
      </div>

      <div className="border-border/50 flex items-center justify-between gap-3 border-t pt-4">
        <div className="text-muted-foreground inline-flex items-center gap-2 text-sm font-medium">
          <Users className="h-4 w-4" />
          <span className="tabular-nums">{table.seats} місць</span>
        </div>

        <TableActionsMenu table={table} />
      </div>
    </div>
  );
}
