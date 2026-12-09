"use client";

import { CheckCircle2, PauseCircle } from "lucide-react";
import { toast } from "sonner";

import type { Table } from "@/entities/table";
import { useUpdateTableStatusMutation } from "@/entities/table";
import { useAuthAccessToken } from "@/features/auth/session";
import { isApiError } from "@/shared/api";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

interface TableActionsMenuProps {
  table: Table;
}

export function TableActionsMenu({ table }: TableActionsMenuProps) {
  const accessToken = useAuthAccessToken();
  const updateStatusMutation = useUpdateTableStatusMutation(accessToken);
  const isMaintenance = table.status === "maintenance";
  const nextStatus = isMaintenance ? "available" : "maintenance";

  const handleToggleMaintenance = () => {
    updateStatusMutation.mutate(
      {
        status: nextStatus,
        tableId: table.id,
      },
      {
        onError: (error) => {
          toast.error(
            isApiError(error)
              ? error.message
              : "Не вдалося оновити статус столу."
          );
        },
        onSuccess: () => {
          toast.success(
            nextStatus === "maintenance"
              ? `Стіл «${table.name}» тимчасово закрито`
              : `Стіл «${table.name}» знову відкрито для гостей`
          );
        },
      }
    );
  };

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      disabled={updateStatusMutation.isPending}
      onClick={handleToggleMaintenance}
      className={cn(
        "h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium",
        isMaintenance
          ? "border-success/30 bg-success/10 text-success hover:bg-success/20 hover:text-success"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {isMaintenance ? (
        <>
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Відкрити</span>
        </>
      ) : (
        <>
          <PauseCircle className="h-3.5 w-3.5" />
          <span>Закрити</span>
        </>
      )}
    </Button>
  );
}
