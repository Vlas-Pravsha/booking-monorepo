"use client";

import { Star } from "lucide-react";
import { toast } from "sonner";

import type { Customer } from "@/entities/customer";
import { useUpdateCustomerVipMutation } from "@/entities/customer";
import { useAuthAccessToken } from "@/features/auth/session";
import { isApiError } from "@/shared/api";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

interface CustomerActionsMenuProps {
  customer: Customer;
}

export function CustomerActionsMenu({ customer }: CustomerActionsMenuProps) {
  const accessToken = useAuthAccessToken();
  const updateVipMutation = useUpdateCustomerVipMutation(accessToken);

  const handleToggleVip = () => {
    updateVipMutation.mutate(
      {
        customerId: customer.id,
        vip: !customer.vip,
      },
      {
        onError: (error) => {
          toast.error(
            isApiError(error)
              ? error.message
              : "Не вдалося оновити статус гостя."
          );
        },
        onSuccess: () => {
          toast.success(
            customer.vip
              ? `${customer.name} прибрано зі списку VIP`
              : `${customer.name} додано до VIP-гостей`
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
      disabled={updateVipMutation.isPending}
      onClick={handleToggleVip}
      aria-pressed={customer.vip}
      className={cn(
        "h-8 shrink-0 gap-1.5 rounded-lg px-2.5 text-xs font-medium",
        customer.vip
          ? "border-warning/35 bg-warning/10 text-warning hover:bg-warning/20 hover:text-warning"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Star className={cn("h-3.5 w-3.5", customer.vip && "fill-current")} />
      <span>{customer.vip ? "VIP" : "У VIP"}</span>
    </Button>
  );
}
