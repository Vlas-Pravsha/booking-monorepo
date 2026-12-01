import { Mail, Phone, Star } from "lucide-react";

import type { Customer } from "@/entities/customer";
import { surfaceClassNames } from "@/shared/config";
import { formatCurrency, getInitials } from "@/shared/lib/formatters";
import { cn } from "@/shared/lib/utils";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";

import { CustomerActionsMenu } from "./customer-actions-menu";

interface CustomerRowProps {
  customer: Customer;
}

export function CustomerRow({ customer }: CustomerRowProps) {
  return (
    <div
      className={cn(
        surfaceClassNames.frostedRow,
        "flex items-center justify-between"
      )}
    >
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary">
            {getInitials(customer.name)}
          </AvatarFallback>
        </Avatar>

        <div>
          <div className="flex items-center gap-2">
            <p className="text-foreground font-semibold">{customer.name}</p>
            {customer.vip && (
              <Star className="fill-warning text-warning h-4 w-4" />
            )}
            {customer.isSample ? (
              <Badge
                variant="secondary"
                className="border-warning/20 bg-warning/10 text-warning text-xs"
              >
                Пробні дані
              </Badge>
            ) : null}
          </div>

          <div className="mt-1 flex items-center gap-3">
            <p className="text-muted-foreground flex items-center gap-1 text-xs">
              <Phone className="h-3 w-3" />
              {customer.phone}
            </p>
            <p className="text-muted-foreground flex items-center gap-1 text-xs">
              <Mail className="h-3 w-3" />
              {customer.email}
            </p>
          </div>

          {customer.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {customer.tags.map((tag: string) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="border-primary/10 bg-primary/5 text-primary text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          {customer.notes ? (
            <p className="text-muted-foreground mt-2 text-xs">
              {customer.notes}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden items-center gap-6 text-sm md:flex">
          <div className="text-center">
            <p className="font-semibold">{customer.visits}</p>
            <p className="text-muted-foreground text-xs">Візитів</p>
          </div>
          <div className="text-center">
            <p className="font-semibold">
              {formatCurrency(customer.totalSpent)}
            </p>
            <p className="text-muted-foreground text-xs">Витрачено</p>
          </div>
          <div className="text-center">
            <p className="font-semibold">{customer.lastVisit}</p>
            <p className="text-muted-foreground text-xs">Останній візит</p>
          </div>
        </div>
        <CustomerActionsMenu customer={customer} />
      </div>
    </div>
  );
}
