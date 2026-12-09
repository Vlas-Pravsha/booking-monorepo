import { RefreshCw } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

interface AdminRefreshButtonProps {
  disabled?: boolean;
  label?: string;
  onClick: () => unknown;
}

export function AdminRefreshButton({
  disabled = false,
  label = "Оновити",
  onClick,
}: AdminRefreshButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-11 gap-2 rounded-xl px-4 text-sm font-medium"
      onClick={onClick}
      disabled={disabled}
    >
      <RefreshCw className={cn("h-4 w-4", disabled && "animate-spin")} />
      <span>{label}</span>
    </Button>
  );
}
