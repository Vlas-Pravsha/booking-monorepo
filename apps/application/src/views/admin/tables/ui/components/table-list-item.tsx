import { Armchair, Users } from "lucide-react";

import type { Table } from "@/entities/table";
import {
  getTableShapeLabel,
  getTableStatusBadgeClass,
  getTableStatusLabel,
} from "@/entities/table";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";

import { TableActionsMenu } from "./table-actions-menu";

interface TableListItemProps {
  table: Table;
}

export function TableListItem({ table }: TableListItemProps) {
  return (
    <div className="border-border/60 bg-background/60 hover:bg-muted/35 flex flex-col gap-3 rounded-xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="bg-muted text-foreground flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
          <Armchair className="h-4 w-4" />
        </div>

        <div className="min-w-0">
          <p className="text-foreground truncate text-sm font-semibold">
            {table.name}
          </p>
          <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3" />
              {table.seats} місць
            </span>
            <span>·</span>
            <span>{getTableShapeLabel(table.shape)}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5">
        <Badge
          variant="secondary"
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            getTableStatusBadgeClass(table.status)
          )}
        >
          {getTableStatusLabel(table.status)}
        </Badge>
        <TableActionsMenu table={table} />
      </div>
    </div>
  );
}
