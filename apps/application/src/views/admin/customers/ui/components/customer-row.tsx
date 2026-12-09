import { Mail, Phone } from "lucide-react";

import type { Customer } from "@/entities/customer";
import { formatCurrency, getInitials } from "@/shared/lib/formatters";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";

import { CustomerActionsMenu } from "./customer-actions-menu";

interface CustomerRowProps {
  customer: Customer;
}

export function CustomerRow({ customer }: CustomerRowProps) {
  return (
    <div className="border-border/60 bg-background/60 hover:bg-muted/35 flex flex-col gap-4 rounded-xl border p-5 transition-colors lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        <Avatar className="h-12 w-12 shrink-0">
          <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
            {getInitials(customer.name)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-foreground truncate text-base font-semibold">
              {customer.name}
            </p>
            {customer.isSample ? (
              <Badge
                variant="secondary"
                className="border-warning/20 bg-warning/10 text-warning rounded-full px-2.5 py-0.5 text-xs font-medium"
              >
                Приклад
              </Badge>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {customer.phone ? (
              <a
                href={`tel:${customer.phone}`}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span>{customer.phone}</span>
              </a>
            ) : null}
            {customer.email ? (
              <a
                href={`mailto:${customer.email}`}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{customer.email}</span>
              </a>
            ) : null}
          </div>

          {customer.tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {customer.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-normal"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}

          {customer.notes ? (
            <p className="text-muted-foreground pt-1 text-sm italic">
              «{customer.notes}»
            </p>
          ) : null}
        </div>
      </div>

      <div className="border-border/50 flex items-center justify-between gap-5 border-t pt-3 lg:border-t-0 lg:pt-0">
        <div className="grid grid-cols-3 gap-5 text-left sm:gap-7 lg:text-right">
          <div>
            <p className="text-foreground text-base font-semibold tabular-nums">
              {customer.visits}
            </p>
            <p className="text-muted-foreground text-xs">Візитів</p>
          </div>
          <div>
            <p className="text-foreground text-base font-semibold tabular-nums">
              {formatCurrency(customer.totalSpent)}
            </p>
            <p className="text-muted-foreground text-xs">Витрачено</p>
          </div>
          <div>
            <p className="text-foreground text-base font-semibold">
              {customer.lastVisit}
            </p>
            <p className="text-muted-foreground text-xs">Останній</p>
          </div>
        </div>

        <CustomerActionsMenu customer={customer} />
      </div>
    </div>
  );
}
