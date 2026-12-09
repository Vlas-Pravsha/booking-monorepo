import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

import { Skeleton } from "@/shared/ui/skeleton";

interface AdminPageLoadingStateProps {
  message: string;
}

export function AdminPageLoadingState({ message }: AdminPageLoadingStateProps) {
  return (
    <output aria-label={message} className="block space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 rounded-md" />
          <Skeleton className="h-9 w-56 rounded-xl" />
          <Skeleton className="h-4 w-80 max-w-full rounded-md" />
        </div>
        <Skeleton className="h-10 w-32 rounded-xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>

      <div className="border-border/70 bg-card space-y-4 rounded-2xl border p-6">
        <Skeleton className="h-6 w-48 rounded-lg" />
        <Skeleton className="h-16 w-full rounded-xl" />
        <Skeleton className="h-16 w-full rounded-xl" />
        <Skeleton className="h-16 w-full rounded-xl" />
      </div>

      <span className="sr-only">{message}</span>
    </output>
  );
}

interface AdminInlineEmptyStateProps {
  action?: ReactNode;
  description?: string;
  message: string;
}

export function AdminInlineEmptyState({
  action,
  description,
  message,
}: AdminInlineEmptyStateProps) {
  return (
    <div className="border-border/70 bg-muted/20 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center">
      <div className="bg-muted text-muted-foreground mb-3 flex h-11 w-11 items-center justify-center rounded-xl">
        <Inbox className="h-5 w-5" />
      </div>
      <p className="text-foreground text-sm font-medium">{message}</p>
      {description ? (
        <p className="text-muted-foreground mt-1 max-w-sm text-xs leading-relaxed">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

interface AdminTableEmptyStateProps {
  action?: ReactNode;
  colSpan: number;
  description?: string;
  message: string;
}

export function AdminTableEmptyState({
  action,
  colSpan,
  description,
  message,
}: AdminTableEmptyStateProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="p-2">
        <AdminInlineEmptyState
          message={message}
          description={description}
          action={action}
        />
      </td>
    </tr>
  );
}
