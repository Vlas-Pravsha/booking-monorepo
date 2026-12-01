interface AdminPageLoadingStateProps {
  message: string;
}

export function AdminPageLoadingState({ message }: AdminPageLoadingStateProps) {
  return (
    <div className="border-border/60 bg-card/80 text-muted-foreground rounded-3xl border px-6 py-10 text-sm shadow-xl">
      {message}
    </div>
  );
}

interface AdminInlineEmptyStateProps {
  message: string;
}

export function AdminInlineEmptyState({ message }: AdminInlineEmptyStateProps) {
  return (
    <div className="border-border/70 bg-background/65 text-muted-foreground rounded-xl border border-dashed px-6 py-12 text-center text-sm">
      {message}
    </div>
  );
}

interface AdminTableEmptyStateProps {
  colSpan: number;
  message: string;
}

export function AdminTableEmptyState({
  colSpan,
  message,
}: AdminTableEmptyStateProps) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="border-border/70 bg-background/65 text-muted-foreground rounded-xl border border-dashed px-6 py-12 text-center text-sm"
      >
        {message}
      </td>
    </tr>
  );
}
