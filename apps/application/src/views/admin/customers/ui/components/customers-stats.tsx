import { CalendarDays, Star, UserPlus, Users } from "lucide-react";

import type { SummaryStatItem } from "@/shared/ui/stats";
import { SummaryStatsGrid } from "@/shared/ui/stats";

import type { CustomerStats } from "../../model/types";

interface CustomersStatsProps {
  stats: CustomerStats;
}

export function CustomersStats({ stats }: CustomersStatsProps) {
  const items: readonly SummaryStatItem[] = [
    {
      icon: Users,
      label: "Усього гостей",
      tone: "primary",
      value: stats.total,
    },
    {
      icon: Star,
      label: "VIP-гості",
      tone: "warning",
      value: stats.vip,
    },
    {
      icon: CalendarDays,
      label: "Були цього місяця",
      tone: "success",
      value: stats.thisMonth,
    },
    {
      icon: UserPlus,
      label: "Нові за місяць",
      tone: "info",
      value: `+${stats.newThisMonth}`,
    },
  ];

  return <SummaryStatsGrid items={items} />;
}
